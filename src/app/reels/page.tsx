"use client";

import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { Loader2 } from "lucide-react";
import { useInView } from "react-intersection-observer";

/** Types */
interface Short {
  id: string;
  title: string;
}

/** Inline YouTubeShort component (no external imports) */
function YouTubeShort({
  short,
  isActive,
  soundEnabled,
  onUserInteractOnce,
}: {
  short: Short;
  isActive: boolean;
  soundEnabled: boolean;
  onUserInteractOnce: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Build iframe URL: hide all UI, autoplay if active, mute until first interaction.
  const src = useMemo(() => {
    if (!isActive) return "";
    const base = `https://www.youtube.com/embed/${short.id}`;
    const params = new URLSearchParams({
      autoplay: "1",
      controls: "0",
      playsinline: "1",
      modestbranding: "1",
      rel: "0",
      enablejsapi: "1",
      fs: "0",
      iv_load_policy: "3",
      cc_load_policy: "0",
      mute: soundEnabled ? "0" : "1",
      playlist: short.id, // loop single video
      loop: "1",
    });
    return `${base}?${params.toString()}`;
  }, [short.id, isActive, soundEnabled]);

  // First tap anywhere counts as interaction to enable audio
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleTap = () => onUserInteractOnce();
    el.addEventListener("pointerdown", handleTap, { passive: true });
    return () => el.removeEventListener("pointerdown", handleTap);
  }, [onUserInteractOnce]);

  return (
    <div
      ref={containerRef}
      className="relative h-svh w-full flex items-center justify-center bg-black"
      aria-label="Reel Video"
    >
      {/* 9:16 frame with elegant border */}
      <div className="relative w-[min(100vw,460px)] h-[calc(min(100vw,460px)*16/9)] md:w-[420px] md:h-[746px] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
        {/* Video */}
        {src ? (
          <iframe
            key={src} // cleanly flip mute on/off
            src={src}
            className="absolute inset-0 h-full w-full"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen={false}
            frameBorder="0"
            referrerPolicy="no-referrer-when-downgrade"
            title={short.title || "YouTube Short"}
          />
        ) : (
          <div className="absolute inset-0 bg-black" />
        )}

        {/* Subtle gold foil pattern overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-10"
          style={{
            backgroundImage:
              `url("data:image/svg+xml;utf8,` +
              encodeURIComponent(
                `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'>
                  <defs>
                    <pattern id='goldPattern' x='0' y='0' width='0.05' height='0.05'>
                      <path fill='gold' d='M0,0 C15,5 25,15 30,30 C35,45 45,35 60,40 C75,45 65,55 70,70 C75,85 85,75 100,80 C115,85 105,95 110,110 C115,125 125,115 140,120 C155,125 145,135 150,150 C155,165 165,155 170,170 L200,200 L200,0 Z' opacity='0.3'/>
                    </pattern>
                  </defs>
                  <rect width='100%' height='100%' fill='url(#goldPattern)'/>
                </svg>`
              ) +
              `")`,
            backgroundSize: "200px 200px",
            backgroundRepeat: "repeat",
          }}
        />

        {/* Elegant top devotional label with subtle glow */}
        <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 text-white/80 text-sm tracking-widest font-light bg-black/30 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/10">
          राधे राधे
        </div>

        {/* Bottom devotional text with elegant typography */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-xs font-light tracking-wider bg-black/30 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/10">
          <span className="opacity-80">राधे राधे</span>
          <span className="mx-2 opacity-50">•</span>
          <span className="opacity-60">जय श्री राधे</span>
        </div>
      </div>
    </div>
  );
}

/** Inline ShortItem (tracks in-view) */
function ShortItem({
  short,
  onInView,
  isActive,
  soundEnabled,
  onUserInteractOnce,
}: {
  short: Short;
  onInView: (id: string) => void;
  isActive: boolean;
  soundEnabled: boolean;
  onUserInteractOnce: () => void;
}) {
  const { ref } = useInView({
    threshold: 0.7,
    onChange: (inView) => {
      if (inView) onInView(short.id);
    },
  });

  return (
    <div ref={ref} className="h-svh w-full snap-center flex items-center justify-center relative">
      <YouTubeShort
        short={short}
        isActive={isActive}
        soundEnabled={soundEnabled}
        onUserInteractOnce={onUserInteractOnce}
      />
    </div>
  );
}

/** Page (paste this entire file into app/reels/page.tsx) */
export default function ReelsPage() {
  const [shorts, setShorts] = useState<Short[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextPageToken, setNextPageToken] = useState<string | undefined>(undefined);
  const [activeShortId, setActiveShortId] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const hasInteracted = useRef(false);

  const fetchShorts = useCallback(
    async (token?: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const url = token ? `/api/youtube-shorts?pageToken=${token}` : "/api/youtube-shorts";
        const response = await fetch(url);
        if (!response.ok) {
          let message = "Failed to fetch shorts";
          try {
            const errorData = await response.json();
            message = errorData?.error || message;
          } catch {}
          throw new Error(message);
        }
        const data = await response.json();

        setShorts((prev) => {
          const existingIds = new Set(prev.map((s) => s.id));
          const newShorts = (data.shorts || []).filter((s: Short) => !existingIds.has(s.id));
          return [...prev, ...newShorts];
        });

        setNextPageToken(data.nextPageToken);
        if (!activeShortId && data.shorts?.length > 0) {
          setActiveShortId(data.shorts[0].id);
        }
      } catch (err: any) {
        setError(err?.message || "Unknown error");
      } finally {
        setIsLoading(false);
      }
    },
    [activeShortId]
  );

  useEffect(() => {
    fetchShorts();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Enable sound after FIRST user interaction (no visible button)
  useEffect(() => {
    const enableSound = () => {
      if (!hasInteracted.current) {
        setSoundEnabled(true);
        hasInteracted.current = true;
      }
      window.removeEventListener("click", enableSound);
      window.removeEventListener("touchstart", enableSound);
    };
    window.addEventListener("click", enableSound, { passive: true });
    window.addEventListener("touchstart", enableSound, { passive: true });
    return () => {
      window.removeEventListener("click", enableSound);
      window.removeEventListener("touchstart", enableSound);
    };
  }, []);

  const onUserInteractOnce = () => {
    if (!hasInteracted.current) {
      setSoundEnabled(true);
      hasInteracted.current = true;
    }
  };

  // Infinite scroll: load more when sentinel is fully visible
  const { ref: loadMoreRef, inView: loadMoreInView } = useInView({ threshold: 1 });

  useEffect(() => {
    if (loadMoreInView && !isLoading && nextPageToken) {
      fetchShorts(nextPageToken);
    }
  }, [loadMoreInView, isLoading, nextPageToken, fetchShorts]);

  return (
    <div className="flex flex-col h-svh bg-black">
      {/* PURE REELS: no header/back/like/share/follow/channel UI */}
      <main className="flex-1 snap-y snap-mandatory overflow-y-scroll scrollbar-hide">
        {shorts.map((short) => (
          <ShortItem
            key={short.id}
            short={short}
            onInView={setActiveShortId}
            isActive={activeShortId === short.id}
            soundEnabled={soundEnabled}
            onUserInteractOnce={onUserInteractOnce}
          />
        ))}

        {/* Loading state with elegant design */}
        {isLoading && shorts.length === 0 && (
          <div className="h-svh w-full snap-center flex flex-col items-center justify-center text-white">
            <div className="relative">
              <Loader2 className="h-12 w-12 animate-spin mb-4 text-gold-500/80" />
              <div className="absolute inset-0 rounded-full border-2 border-gold-500/30 animate-ping"></div>
            </div>
            <p className="text-white/70 tracking-wider font-light mt-2">राधे राधे • Loading…</p>
          </div>
        )}

        {/* Error state with elegant design */}
        {error && (
          <div className="h-svh w-full snap-center flex flex-col items-center justify-center text-white p-6">
            <div className="bg-black/40 backdrop-blur-sm p-6 rounded-2xl border border-white/10 max-w-sm text-center">
              <p className="text-lg font-light mb-1 tracking-wider">राधे राधे</p>
              <p className="text-white/60 mb-3">Unable to load content</p>
              <p className="text-xs text-white/40">{error}</p>
            </div>
          </div>
        )}

        {/* Sentinel for infinite load with elegant design */}
        {!isLoading && nextPageToken && (
          <div ref={loadMoreRef} className="h-24 w-full flex items-center justify-center text-white/60">
            <div className="flex items-center bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              <span className="text-xs tracking-wider">राधे राधे • Loading more…</span>
            </div>
          </div>
        )}
      </main>

      {/* Subtle bottom gradient (no interaction) */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/40 to-transparent z-30" />
      
      {/* Subtle top gradient for symmetry */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-black/20 to-transparent z-30" />
    </div>
  );
}