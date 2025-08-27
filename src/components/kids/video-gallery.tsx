
"use client";

import { Card, CardContent } from '@/components/ui/card';

const PLAYLIST_ID = 'PLwO2Kfa63UMa1Nipd4tmRkFGQcbq3XAa8';

export default function VideoGallery() {
  const embedUrl = `https://www.youtube.com/embed/videoseries?list=${PLAYLIST_ID}&autoplay=1&mute=1`;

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
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            ></iframe>
          </div>
        </CardContent>
      </Card>
      <div className="text-center text-sm text-muted-foreground">
          <p>This player will automatically play through the playlist.</p>
          <p>Sound is muted by default due to browser autoplay policies. Click the speaker icon on the player to unmute.</p>
      </div>
    </section>
  );
}
