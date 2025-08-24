
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Send, MoreVertical, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import type { Reel } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ReelCardProps {
  reel: Reel;
}

export default function ReelCard({ reel }: ReelCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div className="relative w-full h-full aspect-[9/16] max-h-screen">
      {/* Video/Image Background */}
      <Image
        src={reel.thumbnailUrl}
        alt={reel.title}
        fill
        className="object-cover"
        data-ai-hint="spiritual video"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

      {/* Play/Pause overlay */}
      <div className="absolute inset-0 flex items-center justify-center" onClick={() => setIsPlaying(!isPlaying)}>
        {!isPlaying && <Play className="h-20 w-20 text-white/70" />}
      </div>

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <div className="flex justify-between items-end">
          {/* Left Side: Info & CTA */}
          <div className="space-y-2">
            <Badge variant="secondary">{reel.category}</Badge>
            <h3 className="font-bold text-lg font-headline">{reel.title}</h3>
            {reel.cta && (
              <Button size="sm" className="bg-primary/80 text-primary-foreground hover:bg-primary">
                {reel.cta.label}
              </Button>
            )}
          </div>

          {/* Right Side: Actions */}
          <div className="flex flex-col items-center gap-4">
            <Button variant="ghost" size="icon" className="text-white h-auto flex-col gap-1" onClick={() => setIsLiked(!isLiked)}>
              <Heart className={`h-8 w-8 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
              <span className="text-xs">{reel.likes + (isLiked ? 1 : 0)}</span>
            </Button>
            <Button variant="ghost" size="icon" className="text-white h-auto flex-col gap-1">
              <MessageCircle className="h-8 w-8" />
              <span className="text-xs">{reel.comments}</span>
            </Button>
            <Button variant="ghost" size="icon" className="text-white h-auto flex-col gap-1">
              <Send className="h-8 w-8" />
              <span className="text-xs">{reel.shares}</span>
            </Button>
             <Button variant="ghost" size="icon" className="text-white h-auto">
                <MoreVertical className="h-8 w-8" />
            </Button>
          </div>
        </div>
      </div>
      
       {/* Mute/Unmute Button */}
      <div className="absolute top-20 right-4 z-10">
          <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted);}} className="bg-black/30 text-white hover:bg-black/50 hover:text-white">
              {isMuted ? <VolumeX /> : <Volume2 />}
          </Button>
      </div>
    </div>
  );
}
