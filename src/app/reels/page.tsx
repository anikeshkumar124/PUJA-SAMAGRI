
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

export default function ReelsPage() {
  const [shorts, setShorts] = useState<Short[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextPageToken, setNextPageToken] = useState<string | undefined>(undefined);
  const [activeShortId, setActiveShortId] = useState<string | null>(null);

  const observerRefs = useRef<Map<string, (node?: Element | null) => void>>(new Map());

  const getObserverRef = (shortId: string) => {
    if (!observerRefs.current.has(shortId)) {
        const [ref] = useInView({
            threshold: 0.7, // 70% of the video should be visible
            onChange: (inView) => {
                if (inView) {
                    setActiveShortId(shortId);
                }
            }
        });
        observerRefs.current.set(shortId, ref);
    }
    return observerRefs.current.get(shortId)!;
  };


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
      setShorts(prev => [...prev, ...data.shorts]);
      setNextPageToken(data.nextPageToken);
      if (shorts.length === 0 && data.shorts.length > 0) {
        setActiveShortId(data.shorts[0].id);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [shorts.length]);

  useEffect(() => {
    fetchShorts();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { ref: loadMoreRef, inView: loadMoreInView } = useInView({
    threshold: 1,
  });

  useEffect(() => {
    if (loadMoreInView && !isLoading && nextPageToken) {
      fetchShorts(nextPageToken);
    }
  }, [loadMoreInView, isLoading, nextPageToken, fetchShorts]);

  return (
    <div className="flex flex-col h-screen bg-black">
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
        {shorts.map((short, index) => (
          <div 
            key={short.id} 
            ref={getObserverRef(short.id)}
            className="h-full w-full snap-center flex items-center justify-center relative"
          >
            <YouTubeShort 
                short={short}
                isActive={activeShortId === short.id}
            />
          </div>
        ))}

        {isLoading && (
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
