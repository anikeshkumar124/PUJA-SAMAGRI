
"use client";

import { useEffect, useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Video, Loader2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import YouTubeShort from '@/components/reels/youtube-short';
import { useInView } from 'react-intersection-observer';

interface Short {
  id: string;
  title: string;
}

interface ShortItemProps {
  short: Short;
  onInView: (id: string) => void;
  isActive: boolean;
  soundEnabled: boolean;
  onSoundToggle: () => void;
}

const ShortItem = ({ short, onInView, isActive, soundEnabled, onSoundToggle }: ShortItemProps) => {
  const { ref } = useInView({
    threshold: 0.7,
    onChange: (inView) => {
      if (inView) {
        onInView(short.id);
      }
    },
  });

  return (
    <div
      ref={ref}
      className="h-full w-full snap-center flex items-center justify-center relative"
    >
      <YouTubeShort 
        short={short}
        isActive={isActive}
        soundEnabled={soundEnabled}
        onSoundToggle={onSoundToggle}
      />
    </div>
  );
};


export default function ReelsPage() {
  const [shorts, setShorts] = useState<Short[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextPageToken, setNextPageToken] = useState<string | undefined>(undefined);
  const [activeShortId, setActiveShortId] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const hasInteracted = useRef(false);

  const fetchShorts = useCallback(async (token?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const url = token ? `/api/youtube-shorts?pageToken=${token}` : '/api/youtube-shorts';
      const response = await fetch(url);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch shorts');
      }
      const data = await response.json();
      
      setShorts(prev => {
        const existingIds = new Set(prev.map(s => s.id));
        const newShorts = data.shorts.filter((s: Short) => !existingIds.has(s.id));
        return [...prev, ...newShorts];
      });
      
      setNextPageToken(data.nextPageToken);

      if (!activeShortId && data.shorts.length > 0) {
        setActiveShortId(data.shorts[0].id);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [activeShortId]);

  useEffect(() => {
    fetchShorts();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Effect to enable sound on first user interaction
  useEffect(() => {
    const enableSound = () => {
      if (!hasInteracted.current) {
        setSoundEnabled(true);
        hasInteracted.current = true;
      }
      window.removeEventListener('click', enableSound);
      window.removeEventListener('touchstart', enableSound);
    };

    window.addEventListener('click', enableSound);
    window.addEventListener('touchstart', enableSound);

    return () => {
      window.removeEventListener('click', enableSound);
      window.removeEventListener('touchstart', enableSound);
    };
  }, []);


  const { ref: loadMoreRef, inView: loadMoreInView } = useInView({
    threshold: 1,
  });

  useEffect(() => {
    if (loadMoreInView && !isLoading && nextPageToken) {
      fetchShorts(nextPageToken);
    }
  }, [loadMoreInView, isLoading, nextPageToken, fetchShorts]);

  const handleSoundToggle = () => {
    setSoundEnabled(prev => !prev);
    hasInteracted.current = true;
  }

  return (
    <div className="flex flex-col h-svh bg-black">
      <header className="absolute top-0 z-40 w-full bg-gradient-to-b from-black/50 to-transparent">
        <div className="container flex h-16 items-center space-x-4 text-white">
          <Button variant="ghost" size="icon" asChild className="hover:bg-white/10">
            <Link href="/">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to Home</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Video className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold">
              Spiritual Shorts
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 snap-y snap-mandatory overflow-y-scroll scrollbar-hide">
        {shorts.map((short) => (
          <ShortItem
            key={short.id}
            short={short}
            onInView={setActiveShortId}
            isActive={activeShortId === short.id}
            soundEnabled={soundEnabled}
            onSoundToggle={handleSoundToggle}
          />
        ))}

        {isLoading && shorts.length === 0 && (
          <div className="h-full w-full snap-center flex flex-col items-center justify-center text-white">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="mt-2">Loading Shorts...</p>
          </div>
        )}

        {error && (
            <div className="h-full w-full snap-center flex flex-col items-center justify-center text-white p-4">
                <AlertTriangle className="h-8 w-8 text-destructive" />
                <p className="mt-2 text-center">Could not load shorts.</p>
                <p className="text-xs text-center text-muted-foreground">{error}</p>
                 <Button onClick={() => fetchShorts()} variant="outline" className="mt-4 bg-transparent text-white hover:bg-white/10 hover:text-white">Retry</Button>
            </div>
        )}
        
        {!isLoading && nextPageToken && (
           <div ref={loadMoreRef} className="h-24 w-full flex items-center justify-center text-white">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
           </div>
        )}
      </main>
    </div>
  );
}
