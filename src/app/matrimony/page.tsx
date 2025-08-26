
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, HeartHandshake, Search, SlidersHorizontal, UserPlus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { matrimonyProfiles } from '@/lib/data';
import type { MatrimonyProfile } from '@/lib/types';
import MatrimonyCard from '@/components/matrimony/matrimony-card';
import MatrimonyProfileSetup from '@/components/matrimony/matrimony-profile-setup';
import { Input } from '@/components/ui/input';

export default function MatrimonyPage() {
    const [hasProfile, setHasProfile] = useState(false);
    const [showOnboarding, setShowOnboarding] = useState(false);

    const handleProfileCreated = () => {
        setHasProfile(true);
        setShowOnboarding(false);
    };

    if (showOnboarding) {
        return <MatrimonyProfileSetup onProfileCreated={handleProfileCreated} />;
    }

    if (!hasProfile) {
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
                            <HeartHandshake className="h-8 w-8 text-primary" />
                            <h1 className="text-2xl font-headline font-bold text-foreground">
                                Spiritual Matrimony
                            </h1>
                        </div>
                    </div>
                </header>
                <main className="flex-1 flex items-center justify-center p-4">
                     <Card className="text-center max-w-lg">
                        <CardHeader>
                            <UserPlus className="h-16 w-16 mx-auto text-primary" />
                            <CardTitle className="text-3xl font-headline mt-4">Find Your Spiritual Life Partner</CardTitle>
                            <CardDescription>
                                Join a community of like-minded devotees to find a blessed and compatible union. Create your profile to begin.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Button size="lg" onClick={() => setShowOnboarding(true)}>
                                Create Your Profile
                            </Button>
                        </CardContent>
                    </Card>
                </main>
            </div>
        );
    }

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
            <HeartHandshake className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Discover Matches
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 space-y-6">
            {/* Filters */}
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search by city, profession..." className="pl-10" />
                </div>
                <Button variant="outline">
                    <SlidersHorizontal className="mr-2" /> Filters
                </Button>
            </div>
            
            {/* Discovery Feed */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {matrimonyProfiles.map(profile => (
                    <MatrimonyCard key={profile.uid} profile={profile} />
                ))}
            </div>
        </div>
      </main>
    </div>
  );
}
