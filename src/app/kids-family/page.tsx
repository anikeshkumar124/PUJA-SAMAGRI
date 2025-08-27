
"use client";

import Link from 'next/link';
import { ArrowLeft, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function KidsFamilyPage() {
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
            <Users className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Kids & Family
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-4xl mx-auto">
            <Card className="text-center">
                <CardHeader>
                <CardTitle className="text-3xl font-headline">Make Spirituality Fun for Children</CardTitle>
                <CardDescription>
                    Engaging games, stories, and mantra learning for the little ones.
                </CardDescription>
                </CardHeader>
            </Card>

            <section className="py-6">
                <h3 className="text-2xl font-bold mb-4 text-center font-headline">Spiritual Cartoons for Kids</h3>
                <div className="flex justify-center">
                    <iframe
                        width="100%"
                        height="450"
                        src="https://www.youtube.com/embed/videoseries?list=PLwO2Kfa63UMa1Nipd4tmRkFGQcbq3XAa8"
                        title="Spiritual Cartoon Playlist"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="rounded-xl shadow-lg max-w-3xl"
                    />
                </div>
            </section>
        </div>
      </main>
    </div>
  );
}
