
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { cartoonEpisodes } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { X } from 'lucide-react';

export default function VideoGallery() {
  const featuredVideo = cartoonEpisodes[0];

  if (!featuredVideo) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No video available at the moment.</p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold text-center font-headline">
        {featuredVideo.title}
      </h2>
      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-2">
          <div className="aspect-video">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${featuredVideo.videoId}?autoplay=0&rel=0&modestbranding=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="rounded-lg"
            />
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
