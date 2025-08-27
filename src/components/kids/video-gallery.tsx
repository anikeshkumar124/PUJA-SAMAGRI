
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
        setError(null);
        const response = await fetch(`/api/playlist?playlistId=${PLAYLIST_ID}`);
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch playlist');
        }
        const data = await response.json();
        
        if (!data.items || data.items.length === 0) {
            throw new Error('No videos found in the playlist.');
        }

        setPlaylistItems(data.items);
        setCurrentVideoId(data.items[0].videoId);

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
    // Autoplay is handled by playerVars, but you could force play here if needed.
    // event.target.playVideo();
  };

  const opts: YouTubeProps['opts'] = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      mute: 1, // Autoplay requires mute in most browsers
      rel: 0,
      modestbranding: 1,
      listType: 'playlist',
      list: PLAYLIST_ID,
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
            {loading && (
                 <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground bg-black">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="mt-2">Loading Video...</p>
                </div>
            )}
            {error && !loading && (
                <div className="w-full h-full flex flex-col items-center justify-center text-destructive-foreground bg-destructive p-4">
                    <AlertTriangle className="h-8 w-8" />
                    <p className="mt-2 font-semibold">Could not load video player</p>
                    <p className="text-sm">{error}</p>
                </div>
            )}
            {!loading && !error && currentVideoId && (
                <YouTube
                    key={currentVideoId} // Re-mounts the component when videoId changes
                    videoId={currentVideoId}
                    opts={opts}
                    onReady={onPlayerReady}
                    className="w-full h-full"
                    iframeClassName="w-full h-full"
                />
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
          {error && !loading &&(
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
                        onClick={() => item.videoId && handleVideoSelect(item.videoId)}
                        className={`flex items-center gap-4 p-2 rounded-lg cursor-pointer transition-colors ${currentVideoId === item.videoId ? 'bg-primary/20' : 'hover:bg-muted'}`}
                    >
                        <div className="relative w-32 h-20 shrink-0">
                            {item.thumbnail ? (
                                <>
                                <Image src={item.thumbnail} alt={item.title || 'Video thumbnail'} layout="fill" className="object-cover rounded-md" data-ai-hint="cartoon story"/>
                                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity">
                                    <PlayCircle className="h-8 w-8 text-white"/>
                                </div>
                                </>
                            ) : (
                                <div className="w-full h-full bg-muted rounded-md flex items-center justify-center">
                                    <PlayCircle className="h-8 w-8 text-muted-foreground"/>
                                </div>
                            )}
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
