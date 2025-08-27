
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { cartoonEpisodes } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { X } from 'lucide-react';

export default function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <>
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center font-headline">
          Jay Jagannath Cartoon Episodes
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {cartoonEpisodes.map((episode) => (
            <Card
              key={episode.id}
              onClick={() => setSelectedVideo(episode.videoId)}
              className="overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl group"
            >
              <CardContent className="p-0">
                <div className="relative aspect-video">
                  <Image
                    src={`https://img.youtube.com/vi/${episode.videoId}/mqdefault.jpg`}
                    alt={episode.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm truncate">{episode.title}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in-0">
          <div className="bg-background rounded-lg shadow-2xl p-2 md:p-4 max-w-4xl w-[95%] relative">
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1&rel=0&modestbranding=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="rounded-lg"
              />
            </div>
            <Button
              variant="destructive"
              size="icon"
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-4 -right-4 h-9 w-9 rounded-full shadow-lg"
              aria-label="Close video player"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
