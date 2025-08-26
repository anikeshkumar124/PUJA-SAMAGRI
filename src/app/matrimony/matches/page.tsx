
"use client";

import Link from 'next/link';
import { ArrowLeft, HeartHandshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import withAuth from '@/components/with-auth';

function MyMatchesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/profile">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to Profile</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <HeartHandshake className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              My Matches
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-4xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-3xl font-headline">Your Matrimony Dashboard</CardTitle>
              <CardDescription>
                View your matches, likes, and messages here. This section is coming soon!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">We are finding compatible partners for you. Please check back later.</p>
               <Button className="mt-6" disabled>Coming Soon</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

export default withAuth(MyMatchesPage);
