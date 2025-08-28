
"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, VolumeX, Play, Pause, Heart, MessageCircle, Share2 } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';

interface Short {
  id: string;
  title: string;
}

interface YouTubeShortProps {
  short: Short;
  isActive: boolean;
  soundEnabled: boolean;
  onSoundToggle: () => void;
}

export default function YouTubeShort({ short, isActive, soundEnabled, onSoundToggle }: YouTubeShortProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState<'play' | 'pause' | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const playerRef = useRef<any>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  const onPlayerReady = useCallback((event: any) => {
    playerRef.current = event.target;
    setIsLoading(false);
    if (isActive) {
      if (soundEnabled) {
        playerRef.current.unMute();
      } else {
        playerRef.current.mute();
      }
      playerRef.current.playVideo();
    }
  }, [isActive, soundEnabled]);

  const onPlayerStateChange = useCallback((event: any) => {
    const playerState = event.data;
    setIsPlaying(playerState === 1); // 1 is YT.PlayerState.PLAYING
    if (playerState === 1 || playerState === 2) { // Playing or Paused
      setIsLoading(false);
    }
    // Loop the video
    if (playerState === 0) { // 0 is YT.PlayerState.ENDED
      playerRef.current?.seekTo(0);
      playerRef.current?.playVideo();
    }
  }, []);

  useEffect(() => {
    const createPlayer = () => {
      if (!playerContainerRef.current) return;
      
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        playerRef.current.destroy();
      }
      playerContainerRef.current.innerHTML = '';
      
      const playerDiv = document.createElement('div');
      playerContainerRef.current?.appendChild(playerDiv);

      playerRef.current = new window.YT.Player(playerDiv, {
        videoId: short.id,
        playerVars: {
          autoplay: 1,
          controls: 0,
          rel: 0,
          loop: 0, 
          playlist: short.id,
          playsinline: 1,
          mute: 1, 
        },
        events: {
          'onReady': onPlayerReady,
          'onStateChange': onPlayerStateChange
        },
      });
    }

    if (isActive) {
      setIsLoading(true);
      if (window.YT && window.YT.Player) {
        createPlayer();
      } else {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        window.onYouTubeIframeAPIReady = createPlayer;
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);
      }
    } else {
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        playerRef.current.destroy();
        playerRef.current = null;
        setIsPlaying(false);
      }
    }
    
    return () => {
      if (!isActive && playerRef.current && typeof playerRef.current.destroy === 'function') {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [short.id, isActive, onPlayerReady, onPlayerStateChange]);

  useEffect(() => {
    if (playerRef.current && typeof playerRef.current.unMute === 'function') {
      if (isActive) {
        if (soundEnabled) {
          playerRef.current.unMute();
        } else {
          playerRef.current.mute();
        }
      }
    }
  }, [soundEnabled, isActive]);

  const displayControls = (type: 'play' | 'pause') => {
    setShowControls(type);
    setTimeout(() => setShowControls(null), 800);
  };
  
  const handleSingleTap = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
      displayControls('pause');
    } else {
      playerRef.current.playVideo();
      displayControls('play');
    }
  };

  const handleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    handleSingleTap();
  };

  return (
    <div className="relative w-full h-full bg-black shadow-lg overflow-hidden flex items-center justify-center">
      {isLoading && <Skeleton className="absolute inset-0" />}
      
      <div 
        ref={playerContainerRef} 
        className="w-full h-full max-h-full max-w-full [&>iframe]:w-full [&>iframe]:h-full" 
      />
      
      <div 
        className="absolute inset-0"
        onClick={handleTap}
      />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className={`transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
          <div className="bg-black/50 p-4 rounded-full text-white">
            {showControls === 'play' && <Play size={48} />}
            {showControls === 'pause' && <Pause size={48} />}
          </div>
        </div>
      </div>
      
      <div className="absolute top-4 right-4 z-10">
        <button onClick={onSoundToggle} className="bg-black/50 p-2 rounded-full text-white">
            {!soundEnabled ? <VolumeX size={20}/> : <Volume2 size={20}/>}
        </button>
      </div>

      <div className="absolute bottom-4 left-4 right-4 text-white pointer-events-none">
        <div className="flex items-center gap-2 mb-2">
           <Avatar>
            <AvatarImage src="https://placehold.co/40x40.png" alt="Channel" data-ai-hint="channel logo"/>
            <AvatarFallback>PC</AvatarFallback>
          </Avatar>
          <p className="font-semibold text-sm">@PujaConnectChannel</p>
          <Button size="sm" className="ml-2 bg-white text-black hover:bg-gray-200 pointer-events-auto h-8">Follow</Button>
        </div>
        <p className="text-sm font-semibold drop-shadow-lg">{short.title}</p>
      </div>
      
       <div className="absolute right-2 bottom-1/4 flex flex-col items-center gap-4 text-white z-10">
        <Button variant="ghost" className="flex flex-col h-auto p-1 text-white hover:bg-white/10 hover:text-white">
            <Heart size={32} />
            <span className="text-xs">12.3k</span>
        </Button>
         <Button variant="ghost" className="flex flex-col h-auto p-1 text-white hover:bg-white/10 hover:text-white">
            <MessageCircle size={32} />
            <span className="text-xs">245</span>
        </Button>
         <Button variant="ghost" className="flex flex-col h-auto p-1 text-white hover:bg-white/10 hover:text-white">
            <Share2 size={32} />
            <span className="text-xs">Share</span>
        </Button>
      </div>
    </div>
  );
}

declare global {
    interface Window {
      onYouTubeIframeAPIReady: () => void;
      YT: any;
    }
}
