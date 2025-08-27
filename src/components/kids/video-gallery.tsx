
"use client";

import { useState, useEffect } from 'react';
import YouTube from 'react-youtube';
import { Card, CardContent } from '@/components/ui/card';
import type { YouTubeProps } from 'react-youtube';
import { AlertTriangle, Loader2 } from 'lucide-react';
import Image from 'next/image';

const PLAYLIST_ID = 'PLwO2Kfa63UMa1Nipd4tmRkFGQcbq3XAa8';

interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
}

export default function VideoGallery() {
  const [playlistVideos, setPlaylistVideos] = useState<VideoItem[]>([]);
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlaylist = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/playlist?playlistId=${PLAYLIST_ID}`);
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to fetch playlist');
        }
        const data = await response.json();
        if (data.videos && data.videos.length > 0) {
            setPlaylistVideos(data.videos);
            setCurrentVideoId(data.videos[0].id);
        } else {
            throw new Error('No videos found in the playlist.');
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPlaylist();
  }, []);


  const opts: YouTubeProps['opts'] = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
      mute: 0,
    },
  };

  return (
    <section className="space-y-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center font-headline">
        Spiritual Stories for Kids
      </h2>
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="aspect-video w-full bg-black relative">
            {isLoading && !error && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground bg-black">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="mt-2">Loading Video Player...</p>
                </div>
            )}
             {error && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-destructive-foreground bg-destructive p-4">
                    <AlertTriangle className="h-8 w-8" />
                    <p className="mt-2 font-semibold">Could not load video playlist.</p>
                    <p className="text-xs text-center">{error}</p>
                </div>
            )}
            {currentVideoId && (
                <YouTube
                    videoId={currentVideoId}
                    opts={opts}
                    className="w-full h-full"
                    iframeClassName="w-full h-full"
                />
            )}
          </div>
        </CardContent>
      </Card>
      
      <div className="space-y-4">
        <h3 className="text-xl font-headline font-bold">Up Next</h3>
        {playlistVideos.map(video => (
            <Card 
                key={video.id} 
                className="hover:bg-muted/50 transition-colors cursor-pointer"
                onClick={() => setCurrentVideoId(video.id)}
            >
                <CardContent className="p-3 flex items-start gap-4">
                    <div className="relative w-32 h-20 shrink-0">
                        <Image 
                            src={video.thumbnail} 
                            alt={video.title} 
                            fill
                            className="object-cover rounded-md"
                            data-ai-hint="cartoon thumbnail"
                        />
                    </div>
                    <div className="flex-1">
                        <p className="font-semibold leading-snug line-clamp-2">{video.title}</p>
                        <p className="text-sm text-muted-foreground mt-1">{video.channel}</p>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>
    </section>
  );
}
