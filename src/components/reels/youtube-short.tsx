
"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, VolumeX, Play, Pause, RefreshCw } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

interface Short {
  id: string;
  title: string;
}

interface YouTubeShortProps {
  short: Short;
  isActive: boolean;
}

export default function YouTubeShort({ short, isActive }: YouTubeShortProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState<'play' | 'pause' | 'mute' | 'unmute' | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const playerRef = useRef<any>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);


  const onPlayerReady = useCallback((event: any) => {
    playerRef.current = event.target;
    if (isActive) {
      playerRef.current.playVideo();
    } else {
      playerRef.current.pauseVideo();
    }
    setIsLoading(false);
  }, [isActive]);

  const onPlayerStateChange = useCallback((event: any) => {
    setIsPlaying(event.data === 1); // 1 is YT.PlayerState.PLAYING
    if (event.data === 1 || event.data === 2) { // Playing or Paused
        setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const createPlayer = () => {
        if (!playerContainerRef.current) return;
        playerContainerRef.current.innerHTML = '';
        if (playerRef.current && typeof playerRef.current.destroy === 'function') {
            playerRef.current.destroy();
        }
        
        const playerDiv = document.createElement('div');
        playerContainerRef.current?.appendChild(playerDiv);

        playerRef.current = new window.YT.Player(playerDiv, {
            videoId: short.id,
            playerVars: {
                autoplay: 1,
                controls: 0,
                rel: 0,
                loop: 1,
                playlist: short.id,
                playsinline: 1,
                mute: isMuted ? 1 : 0,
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
        window.onYouTubeIframeAPIReady = () => {
          createPlayer();
        };
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }
    }
    
    return () => {
        if (playerRef.current && typeof playerRef.current.destroy === 'function') {
            playerRef.current.destroy();
            playerRef.current = null;
        }
    };
  }, [short.id, isActive, isMuted, onPlayerReady, onPlayerStateChange]);

  useEffect(() => {
    if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
      if (isActive) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    }
  }, [isActive]);
  

  const displayControls = (type: 'play' | 'pause' | 'mute' | 'unmute') => {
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
  
  const toggleMute = () => {
    displayControls(isMuted ? 'unmute' : 'mute');
    setIsMuted(prev => !prev);
  }

  let lastTap = 0;
  const handleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) {
        return;
    }
    const now = new Date().getTime();
    const timeSinceLastTap = now - lastTap;
    if (timeSinceLastTap < 300 && timeSinceLastTap > 0) {
      toggleMute();
    } else {
      handleSingleTap();
    }
    lastTap = now;
  };

  return (
    <div className="relative w-full h-full bg-black shadow-lg overflow-hidden flex items-center justify-center">
      {isLoading && <Skeleton className="absolute inset-0" />}
      
      <div 
        ref={playerContainerRef} 
        className="w-full h-full aspect-[9/16] max-h-full max-w-[calc(100vh*9/16)] [&>iframe]:w-full [&>iframe]:h-full" 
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
            {showControls === 'mute' && <VolumeX size={48} />}
            {showControls === 'unmute' && <Volume2 size={48} />}
          </div>
        </div>
      </div>
      
      <div className="absolute top-4 right-4 z-10">
        <button onClick={toggleMute} className="bg-black/50 p-2 rounded-full text-white">
            {isMuted ? <VolumeX size={20}/> : <Volume2 size={20}/>}
        </button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent pointer-events-none">
        <p className="text-white text-sm font-semibold drop-shadow-lg">{short.title}</p>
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
