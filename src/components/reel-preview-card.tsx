
"use client";

import Image from 'next/image';
import { PlayCircle, Heart } from 'lucide-react';
import type { Reel } from '@/lib/types';

interface ReelPreviewCardProps {
  reel: Reel;
}

export default function ReelPreviewCard({ reel }: ReelPreviewCardProps) {
  return (
    <div className="relative w-full aspect-[9/16] rounded-lg overflow-hidden group">
      <Image
        src={reel.thumbnailUrl}
        alt={reel.title}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-110"
        data-ai-hint="spiritual video"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <PlayCircle className="h-12 w-12 text-white/80" />
      </div>

      <div className="absolute bottom-2 left-2 right-2 text-white">
        <p className="text-xs font-bold truncate">{reel.title}</p>
        <div className="flex items-center gap-1 text-xs text-white/80">
          <Heart className="h-3 w-3 fill-white" />
          <span>{reel.likes}</span>
        </div>
      </div>
    </div>
  );
}
