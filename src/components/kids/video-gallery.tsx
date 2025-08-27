
"use client";

import { Card, CardContent } from '@/components/ui/card';

const PLAYLIST_ID = 'PLwO2Kfa63UMa1Nipd4tmRkFGQcbq3XAa8';

export default function VideoGallery() {
  // Removed autoplay=1 and mute=1 to ensure sound is on when the user clicks play.
  const embedUrl = `https://www.youtube.com/embed/videoseries?list=${PLAYLIST_ID}`;

  return (
    <section className="space-y-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center font-headline">
        Spiritual Stories for Kids
      </h2>
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="aspect-video w-full bg-black relative">
            <iframe
              width="100%"
              height="100%"
              src={embedUrl}
              title="YouTube Playlist Player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            ></iframe>
          </div>
        </CardContent>
      </Card>
       <div className="text-center text-sm text-muted-foreground">
          <p>Click the play button to start the video with sound.</p>
      </div>
    </section>
  );
}
