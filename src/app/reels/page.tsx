
"use client";

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { reelCategories, reels } from '@/lib/data';
import InstagramEmbed from '@/components/reels/instagram-embed';
import { Skeleton } from '@/components/ui/skeleton';

const ReelSkeleton = () => (
    <div className="w-full aspect-[9/16] bg-muted rounded-lg flex flex-col items-center justify-center">
        <Skeleton className="h-12 w-12 rounded-full" />
        <Skeleton className="h-4 w-32 mt-4" />
        <Skeleton className="h-4 w-24 mt-2" />
    </div>
);

export default function ReelsPage() {
    const [activeCategory, setActiveCategory] = useState<'All' | string>('All');

    const filteredReels = activeCategory === 'All'
        ? reels
        : reels.filter(reel => reel.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to Home</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Video className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Reels & Videos
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-2 sm:p-4">
        <div className="container py-6 space-y-6">
            {/* Category Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
                <Button 
                    variant={activeCategory === 'All' ? 'default' : 'outline'}
                    onClick={() => setActiveCategory('All')}
                    className="shrink-0 rounded-full"
                >
                    All
                </Button>
                {reelCategories.map(category => (
                     <Button 
                        key={category} 
                        variant={activeCategory === category ? 'default' : 'outline'}
                        onClick={() => setActiveCategory(category)}
                        className="shrink-0 rounded-full"
                    >
                        {category}
                    </Button>
                ))}
            </div>

            {/* Reels Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4">
                {filteredReels.map(reel => (
                    <Suspense key={reel.id} fallback={<ReelSkeleton />}>
                        <InstagramEmbed permalink={reel.permalink} />
                    </Suspense>
                ))}
            </div>
        </div>
      </main>
    </div>
  );
}
