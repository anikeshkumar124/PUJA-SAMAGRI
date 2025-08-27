
"use client";

import { Card, CardContent } from '@/components/ui/card';

const VIDEO_ID = '7lkhBYSu4wM';

export default function SingleVideoPlayer() {
  const embedUrl = `https://www.youtube.com/embed/${VIDEO_ID}`;

  return (
    <section className="space-y-6 max-w-4xl mx-auto">
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="aspect-video w-full bg-black relative">
            <iframe
              width="100%"
              height="100%"
              src={embedUrl}
              title="YouTube video player"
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
