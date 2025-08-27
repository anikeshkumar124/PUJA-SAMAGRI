
"use client";

import YouTube from 'react-youtube';
import { cartoonEpisodes } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import type { YouTubeProps } from 'react-youtube';

export default function VideoGallery() {
  const featuredVideo = cartoonEpisodes[0];

  if (!featuredVideo) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No video available at the moment.</p>
      </div>
    );
  }

  const onPlayerReady: YouTubeProps['onReady'] = (event) => {
    // access to player in all event handlers via event.target
    event.target.mute();
    event.target.playVideo();
  }

  const opts: YouTubeProps['opts'] = {
    height: '100%',
    width: '100%',
    playerVars: {
      // https://developers.google.com/youtube/player_parameters
      autoplay: 1,
      rel: 0,
      modestbranding: 1,
    },
  };

  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold text-center font-headline">
        {featuredVideo.title}
      </h2>
      <Card className="max-w-4xl mx-auto overflow-hidden">
        <CardContent className="p-0">
          <div className="aspect-video w-full">
            <YouTube
              videoId={featuredVideo.videoId}
              opts={opts}
              onReady={onPlayerReady}
              className="w-full h-full"
            />
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
