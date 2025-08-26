
"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const LS_KEY = "jaapCount";
const LS_QUEUE = "jaapDeltaQueue";

function readNum(key: string, fallback = 0): number {
  if (typeof window === 'undefined') return fallback;
  try { const v = Number(localStorage.getItem(key)); return Number.isFinite(v) && v >= 0 ? v : fallback; }
  catch { return fallback; }
}
function writeNum(key: string, v: number) { 
  if (typeof window === 'undefined') return;
  try { localStorage.setItem(key, String(v)); } catch {} 
}
function readQueue(): number[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(LS_QUEUE) || "[]") as number[]; } catch { return []; }
}
function writeQueue(q: number[]) { 
  if (typeof window === 'undefined') return;
  try { localStorage.setItem(LS_QUEUE, JSON.stringify(q)); } catch {} 
}

export function useJaapCount() {
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const syncingRef = useRef(false);

  const fetchServer = useCallback(async () => {
    try {
      const res = await fetch("/api/jaap", { cache: "no-store" });
      if (!res.ok) throw new Error("GET failed");
      const data = await res.json() as { count: number };
      return Math.max(0, Math.floor(data.count));
    } catch {
      return null;
    }
  }, []);

  const flushQueue = useCallback(async () => {
    if (syncingRef.current || typeof window === 'undefined' || !navigator.onLine) return;
    const queue = readQueue();
    if (!queue.length) return;

    syncingRef.current = true;
    try {
      const delta = queue.reduce((a, b) => a + b, 0);
      const res = await fetch("/api/jaap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ delta }),
      });
      if (res.ok) {
        const { count: serverCount } = await res.json() as { count: number };
        setCount(serverCount);
        writeNum(LS_KEY, serverCount);
        // Clear only the processed part of the queue
        const remainingQueue = readQueue().slice(queue.length);
        writeQueue(remainingQueue);
      }
    } finally {
      syncingRef.current = false;
    }
  }, []);

  useEffect(() => {
    // 1) local fast
    const local = readNum(LS_KEY, 0);
    setCount(local);

    // 2) server reconcile
    (async () => {
      const server = await fetchServer();
      if (server !== null) {
        const localQueue = readQueue();
        const localDelta = localQueue.reduce((a,b) => a+b, 0);
        const reconciled = Math.max(local, server) + localDelta;
        
        setCount(reconciled);
        writeNum(LS_KEY, reconciled);

        if (reconciled > server) {
            const delta = reconciled - server;
            writeQueue([delta]);
        } else {
            writeQueue([]);
        }
        flushQueue();
      }
      setLoading(false);
    })();

    // retry queued deltas occasionally
    const id = setInterval(flushQueue, 8000);
    // also try to flush when coming back online
    window.addEventListener('online', flushQueue);

    return () => {
        clearInterval(id);
        window.removeEventListener('online', flushQueue);
    };
  }, [fetchServer, flushQueue]);

  const inc = useCallback((delta = 1) => {
    setCount((c) => {
      const next = Math.max(0, c + delta);
      writeNum(LS_KEY, next);
      // optimistic queue + fire-and-forget
      const queue = readQueue();
      writeQueue([...queue, delta]);
      flushQueue();
      return next;
    });
  }, [flushQueue]);

  return { count, loading, inc };
}
