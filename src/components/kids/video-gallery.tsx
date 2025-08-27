
"use client";

import { useState, useEffect, useRef } from 'react';
import YouTube from 'react-youtube';
import { Card, CardContent } from '@/components/ui/card';
import type { YouTubeProps } from 'react-youtube';
import Image from 'next/image';
import { PlayCircle, Loader2, AlertTriangle } from 'lucide-react';

const PLAYLIST_ID = 'PLwO2Kfa63UMa1Nipd4tmRkFGQcbq3XAa8';

interface PlaylistItem {
  id: string;
  title: string;
  thumbnail: string;
  videoId: string;
}

export default function VideoGallery() {
  const [playlistItems, setPlaylistItems] = useState<PlaylistItem[]>([]);
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    const fetchPlaylist = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/playlist?playlistId=${PLAYLIST_ID}`);
        if (!response.ok) {
          throw new Error('Failed to fetch playlist');
        }
        const data = await response.json();
        setPlaylistItems(data.items);
        if (data.items.length > 0) {
          setCurrentVideoId(data.items[0].videoId);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaylist();
  }, []);

  const onPlayerReady: YouTubeProps['onReady'] = (event) => {
    playerRef.current = event.target;
  };

  const opts: YouTubeProps['opts'] = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      mute: 0,
      rel: 0,
      modestbranding: 1,
    },
  };

  const handleVideoSelect = (videoId: string) => {
    setCurrentVideoId(videoId);
    if (playerRef.current && playerRef.current.loadVideoById) {
        playerRef.current.loadVideoById(videoId);
    }
  };
  
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold text-center font-headline">
        Spiritual Stories for Kids
      </h2>
      <Card className="max-w-4xl mx-auto overflow-hidden">
        <CardContent className="p-0">
          <div className="aspect-video w-full bg-black">
            {currentVideoId && (
                <YouTube
                    key={currentVideoId}
                    videoId={currentVideoId}
                    opts={opts}
                    onReady={onPlayerReady}
                    className="w-full h-full"
                    iframeClassName="w-full h-full"
                />
            )}
            {!currentVideoId && !loading && (
                 <div className="w-full h-full flex items-center justify-center text-white bg-black">
                    <p>No video selected.</p>
                </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-headline font-bold mb-4">Up Next in Playlist</h3>
          {loading && (
            <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-2">Loading playlist...</p>
            </div>
          )}
          {error && (
             <div className="flex items-center justify-center p-8 text-destructive">
                <AlertTriangle className="h-8 w-8" />
                <p className="ml-2">Could not load playlist: {error}</p>
            </div>
          )}
          {!loading && !error && (
            <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                {playlistItems.map((item) => (
                    <div 
                        key={item.id} 
                        onClick={() => handleVideoSelect(item.videoId)}
                        className={`flex items-center gap-4 p-2 rounded-lg cursor-pointer transition-colors ${currentVideoId === item.videoId ? 'bg-primary/20' : 'hover:bg-muted'}`}
                    >
                        <div className="relative w-32 h-20 shrink-0">
                            <Image src={item.thumbnail} alt={item.title} layout="fill" className="object-cover rounded-md" data-ai-hint="cartoon story"/>
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity">
                                <PlayCircle className="h-8 w-8 text-white"/>
                            </div>
                        </div>
                        <p className="font-medium text-sm line-clamp-2">{item.title}</p>
                    </div>
                ))}
            </div>
          )}
      </div>
    </section>
  );
}
