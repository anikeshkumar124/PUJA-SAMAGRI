
"use client";

import { useState } from 'react';
import YouTube from 'react-youtube';
import { cartoonEpisodes } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';

export default function VideoGallery() {
  const featuredVideo = cartoonEpisodes[0];

  if (!featuredVideo) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No video available at the moment.</p>
      </div>
    );
  }

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
      rel: 0,
      modestbranding: 1,
    },
  };

  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold text-center font-headline">
        {featuredVideo.title}
      </h2>
      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-2">
          <div className="aspect-video relative">
            <YouTube
              videoId={featuredVideo.videoId}
              opts={opts}
              className="absolute top-0 left-0 w-full h-full rounded-lg overflow-hidden"
            />
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
