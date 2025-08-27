
"use client";

import { useState, useRef, useEffect } from 'react';
import YouTube from 'react-youtube';
import { Card, CardContent } from '@/components/ui/card';
import type { YouTubeProps } from 'react-youtube';
import { Loader2, AlertTriangle } from 'lucide-react';

const PLAYLIST_ID = 'PLwO2Kfa63UMa1Nipd4tmRkFGQcbq3XAa8';

export default function VideoGallery() {
  const [loading, setLoading] = useState(true);

  const onPlayerReady: YouTubeProps['onReady'] = (event) => {
    // access to player in all event handlers via event.target
    setLoading(false);
  };
  
  const onError: YouTubeProps['onError'] = (event) => {
    console.error("YouTube Player Error", event.data);
    setLoading(false);
  }

  const opts: YouTubeProps['opts'] = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      mute: 1, // Autoplay requires mute in most browsers
      listType: 'playlist',
      list: PLAYLIST_ID,
    },
  };

  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold text-center font-headline">
        Spiritual Stories for Kids
      </h2>
      <Card className="max-w-4xl mx-auto overflow-hidden">
        <CardContent className="p-0">
          <div className="aspect-video w-full bg-black relative">
            {loading && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground bg-black">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="mt-2">Loading Video Player...</p>
                </div>
            )}
            <YouTube
                opts={opts}
                onReady={onPlayerReady}
                onError={onError}
                className="w-full h-full"
                iframeClassName="w-full h-full"
            />
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
