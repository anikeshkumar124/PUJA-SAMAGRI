
"use client";

import { useCallback, useEffect, useState } from "react";

// This hook is kept for potential future use with a global, synced counter.
// The new daily mala functionality is in useDailyMala.ts
// We are keeping this file to avoid breaking changes if it's imported elsewhere,
// but for the daily mala feature, use the new hook.

const LS_KEY = "jaapGlobalCount"; // Renamed to avoid conflict
const LS_QUEUE = "jaapGlobalDeltaQueue";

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

  // For this simplified daily counter, we'll just use local state.
  useEffect(() => {
    setCount(readNum(LS_KEY, 0));
    setLoading(false);
  }, []);

  const inc = useCallback((delta = 1) => {
    setCount((c) => {
      const next = Math.max(0, c + delta);
      writeNum(LS_KEY, next);
      return next;
    });
  }, []);

  return { count, loading, inc };
}
