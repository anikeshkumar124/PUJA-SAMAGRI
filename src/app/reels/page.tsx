
"use client";

import Link from 'next/link';
import { ArrowLeft, Camera, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { reels } from '@/lib/data';
import ReelCard from '@/components/reel-card';
import MainNav from '@/components/main-nav';
import { NAV_ITEMS } from '@/app/page';

export default function ReelsPage() {
  return (
    <div className="relative h-screen bg-black">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 text-white">
        <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild className="text-white hover:bg-white/20 hover:text-white">
                <Link href="/">
                    <ArrowLeft />
                </Link>
            </Button>
            <h1 className="text-xl font-bold font-headline">Reels</h1>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white">
                <Camera />
            </Button>
             <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white">
                <Send />
            </Button>
        </div>
      </header>

      {/* Reels Container */}
      <div className="relative h-full w-full overflow-y-auto snap-y snap-mandatory rounded-lg">
        {reels.map((reel) => (
          <div key={reel.reelId} className="h-full w-full snap-start flex items-center justify-center">
            <ReelCard reel={reel} />
          </div>
        ))}
      </div>
      
       <MainNav items={NAV_ITEMS} />
    </div>
  );
}
