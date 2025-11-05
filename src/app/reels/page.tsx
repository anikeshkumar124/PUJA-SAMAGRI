
"use client";

import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { Loader2 } from "lucide-react";
import { useInView } from "react-intersection-observer";
import Image from 'next/image';

/** Types */
interface Short {
  id: string;
  title: string;
  thumbnail: string;
}

/** Inline YouTubeShort component with enhanced Hindu devotee UI */
function YouTubeShort({
  short,
  isActive,
  soundEnabled,
}: {
  short: Short;
  isActive: boolean;
  soundEnabled: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Build iframe URL: hide all UI, autoplay if active, mute based on soundEnabled.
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

  return (
    <div
      ref={containerRef}
      className="relative h-svh w-full flex items-center justify-center bg-gradient-to-br from-orange-950 via-amber-900 to-red-950"
      aria-label="Sacred Reel"
    >
      {/* 9:16 frame with sacred border design */}
      <div className="relative w-[min(100vw,460px)] h-[calc(min(100vw,460px)*16/9)] md:w-[420px] md:h-[746px] rounded-3xl overflow-hidden shadow-2xl border-4 border-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 p-1">
        <div className="w-full h-full rounded-2xl overflow-hidden bg-black">
          {/* Video or Thumbnail */}
          {isActive ? (
             <iframe
              key={src} // cleanly flip mute on/off
              src={src}
              className="absolute inset-0 h-full w-full rounded-2xl"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen={false}
              frameBorder="0"
              referrerPolicy="no-referrer-when-downgrade"
              title={short.title || "Sacred Video"}
            />
          ) : (
            <Image
                src={short.thumbnail}
                alt={short.title}
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
          )}

          {/* Sacred Saffron Pattern Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-15 rounded-2xl"
            style={{
              backgroundImage:
                `url("data:image/svg+xml;utf8,` +
                encodeURIComponent(
                  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'>
                    <defs>
                      <pattern id='saffronPattern' x='0' y='0' width='0.08' height='0.08'>
                        <circle cx='20' cy='20' r='3' fill='#FF9933' opacity='0.4'/>
                        <path d='M15,15 Q20,10 25,15 Q20,20 15,15' fill='#FFD700' opacity='0.3'/>
                        <rect x='17' y='17' width='6' height='6' fill='#FF6600' opacity='0.2' rx='1'/>
                      </pattern>
                    </defs>
                    <rect width='100%' height='100%' fill='url(#saffronPattern)'/>
                  </svg>`
                ) +
                `")`,
              backgroundSize: "100px 100px",
              backgroundRepeat: "repeat",
            }}
          />

          {/* Sacred Om Symbol in top corner */}
          <div className="pointer-events-none absolute top-6 right-6 text-orange-300/70 text-2xl drop-shadow-lg">
            🕉️
          </div>

          {/* Top Sacred Mantra Bar */}
          <div className="pointer-events-none absolute top-0 left-0 right-0 bg-gradient-to-b from-orange-600/80 via-amber-500/60 to-transparent pt-8 pb-12 px-6 rounded-t-2xl">
            <div className="text-center">
              <div className="text-white text-lg font-bold tracking-widest drop-shadow-lg mb-1">
                🙏 राधे राधे 🙏
              </div>
              <div className="text-orange-200/80 text-xs tracking-wider font-light">
                हरे कृष्ण हरे राम
              </div>
            </div>
          </div>

          {/* Floating Sacred Elements */}
          <div className="pointer-events-none absolute inset-4 flex flex-col justify-between">
            {/* Left side sacred symbols */}
            <div className="flex flex-col space-y-8 items-center">
              <div className="text-2xl text-orange-300/60 animate-pulse">🪷</div>
              <div className="text-xl text-amber-300/50 animate-bounce">🔱</div>
              <div className="text-2xl text-orange-300/60 animate-pulse delay-300">🌺</div>
              <div className="text-xl text-red-300/50 animate-bounce delay-500">🕉️</div>
            </div>
          </div>

          {/* Bottom Sacred Text Overlay */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-orange-900/90 via-amber-800/60 to-transparent pt-12 pb-6 px-6 rounded-b-2xl">
            <div className="text-center space-y-3">
              {/* Main devotional text */}
              <div className="bg-black/40 backdrop-blur-sm rounded-full px-4 py-2 border border-orange-500/30">
                <div className="text-orange-200 text-sm font-medium tracking-wider">
                  🕉️ जय श्री कृष्ण 🕉️
                </div>
              </div>
              
              {/* Secondary mantra */}
              <div className="bg-black/20 backdrop-blur-sm rounded-full px-3 py-1 border border-amber-500/20">
                <div className="text-amber-200/80 text-xs tracking-wide font-light">
                  सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः
                </div>
              </div>
              
              {/* Tertiary blessing */}
              <div className="text-orange-300/60 text-xs tracking-widest">
                राम राम जी • सीता राम • हनुमान जी की जय
              </div>
            </div>
          </div>

          {/* Subtle corner decorations */}
          <div className="pointer-events-none absolute top-4 left-4 text-amber-400/40 text-sm">
            ॐ
          </div>
          <div className="pointer-events-none absolute bottom-4 right-4 text-orange-400/40 text-sm">
            🪷
          </div>
        </div>
      </div>

      {/* Ambient sacred light effect */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-radial from-orange-500/5 via-transparent to-transparent animate-pulse" />
    </div>
  );
}

/** Inline ShortItem (tracks in-view) */
function ShortItem({
  short,
  onInView,
  isActive,
  soundEnabled,
}: {
  short: Short;
  onInView: (id: string) => void;
  isActive: boolean;
  soundEnabled: boolean;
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
      />
    </div>
  );
}

/** Page - Sacred Hindu Devotee Reels */
export default function SacredReelsPage() {
  const [shorts, setShorts] = useState<Short[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextPageToken, setNextPageToken] = useState<string | undefined>(undefined);
  const [activeShortId, setActiveShortId] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const fetchShorts = useCallback(
    async (token?: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const url = token ? `/api/youtube-shorts?pageToken=${token}` : "/api/youtube-shorts";
        const response = await fetch(url);
        if (!response.ok) {
          let message = "Failed to fetch sacred content";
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
        setError(err?.message || "Unknown error occurred");
      } finally {
        setIsLoading(false);
      }
    },
    [activeShortId]
  );

  useEffect(() => {
    fetchShorts();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Infinite scroll: load more when sentinel is fully visible
  const { ref: loadMoreRef, inView: loadMoreInView } = useInView({ threshold: 1 });

  useEffect(() => {
    if (loadMoreInView && !isLoading && nextPageToken) {
      fetchShorts(nextPageToken);
    }
  }, [loadMoreInView, isLoading, nextPageToken, fetchShorts]);

  return (
    <div className="flex flex-col h-svh bg-gradient-to-br from-orange-950 via-amber-900 to-red-950">
      {/* NO buttons/interactions - Pure Sacred Experience */}
      <main className="flex-1 snap-y snap-mandatory overflow-y-scroll scrollbar-hide">
        {shorts.map((short) => (
          <ShortItem
            key={short.id}
            short={short}
            onInView={setActiveShortId}
            isActive={activeShortId === short.id}
            soundEnabled={soundEnabled}
          />
        ))}

        {/* Sacred Loading State */}
        {isLoading && shorts.length === 0 && (
          <div className="h-svh w-full snap-center flex flex-col items-center justify-center text-white">
            <div className="relative bg-black/40 backdrop-blur-sm p-8 rounded-3xl border-2 border-orange-500/30">
              {/* Sacred loading animation */}
              <div className="relative mb-6">
                <div className="text-6xl text-orange-400 animate-pulse">🕉️</div>
                <Loader2 className="absolute inset-0 h-16 w-16 animate-spin text-amber-500/80 m-auto" />
              </div>
              
              <div className="text-center space-y-2">
                <p className="text-orange-200 text-xl font-bold tracking-wider">राधे राधे</p>
                <p className="text-amber-200/80 text-sm tracking-wide font-light">Loading Sacred Content...</p>
                <p className="text-orange-300/60 text-xs tracking-widest">कृपया प्रतीक्षा करें</p>
              </div>
            </div>
          </div>
        )}

        {/* Sacred Error State */}
        {error && (
          <div className="h-svh w-full snap-center flex flex-col items-center justify-center text-white p-6">
            <div className="bg-black/50 backdrop-blur-sm p-8 rounded-3xl border-2 border-red-500/30 max-w-sm text-center space-y-4">
              <div className="text-5xl">🙏</div>
              <div className="space-y-2">
                <p className="text-orange-200 text-lg font-bold tracking-wider">राधे राधे</p>
                <p className="text-amber-200/80 text-sm">Unable to load sacred content</p>
                <p className="text-red-300/60 text-xs font-mono bg-black/30 p-2 rounded">{error}</p>
              </div>
              <div className="text-orange-300/60 text-xs tracking-wide">
                कृपया पुनः प्रयास करें
              </div>
            </div>
          </div>
        )}

        {/* Sacred Load More Indicator */}
        {!isLoading && nextPageToken && (
          <div ref={loadMoreRef} className="h-32 w-full flex items-center justify-center text-white">
            <div className="flex items-center bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-orange-500/30 space-x-3">
              <div className="text-2xl animate-spin">🪷</div>
              <div className="text-center">
                <div className="text-orange-200 text-sm font-medium tracking-wider">राधे राधे</div>
                <div className="text-amber-200/70 text-xs tracking-wide">Loading more sacred content...</div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Sacred ambient gradients */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-orange-900/60 via-amber-800/30 to-transparent z-30" />
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-orange-900/40 via-amber-800/20 to-transparent z-30" />
      
      {/* Corner sacred symbols */}
      <div className="pointer-events-none absolute top-4 left-4 text-orange-400/30 text-xl animate-pulse">
        🕉️
      </div>
      <div className="pointer-events-none absolute top-4 right-4 text-amber-400/30 text-xl animate-pulse delay-1000">
        🪷
      </div>
      <div className="pointer-events-none absolute bottom-4 left-4 text-red-400/30 text-xl animate-pulse delay-500">
        🔱
      </div>
      <div className="pointer-events-none absolute bottom-4 right-4 text-orange-400/30 text-xl animate-pulse delay-1500">
        🌺
      </div>
    </div>
  );
}
