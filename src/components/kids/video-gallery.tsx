
"use client";

import YouTube from 'react-youtube';
import { Card, CardContent } from '@/components/ui/card';
import type { YouTubeProps } from 'react-youtube';

const PLAYLIST_ID = 'PLwO2Kfa63UMa1Nipd4tmRkFGQcbq3XAa8';

export default function VideoGallery() {
  const onPlayerReady: YouTubeProps['onReady'] = (event) => {
    // The player will autoplay because of the playerVars, but we ensure it's playing.
    event.target.playVideo();
  }

  const opts: YouTubeProps['opts'] = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      mute: 1, // Mute is required for autoplay to work in most browsers
      listType: 'playlist',
      list: PLAYLIST_ID,
      rel: 0,
      modestbranding: 1,
    },
  };

  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold text-center font-headline">
        Spiritual Stories for Kids
      </h2>
      <Card className="max-w-4xl mx-auto overflow-hidden">
        <CardContent className="p-0">
          <div className="aspect-video w-full">
            <YouTube
              opts={opts}
              onReady={onPlayerReady}
              className="w-full h-full"
              iframeClassName="w-full h-full"
            />
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
