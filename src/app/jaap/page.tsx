
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Minus, Plus, Repeat } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MainNav from '@/components/main-nav';
import { NAV_ITEMS } from '@/lib/nav';
import { useJaapCount } from '@/hooks/useJaapCount';
import { cn } from '@/lib/utils';

export default function JaapPage() {
    const { count, loading, inc } = useJaapCount();
    const [lastIncrementTime, setLastIncrementTime] = useState(0);

    const handleIncrement = () => {
        inc(1);
        setLastIncrementTime(Date.now());
    };
    
    const handleDecrement = () => {
        // Allow undo only within 5 seconds of the last increment
        if (Date.now() - lastIncrementTime < 5000) {
            inc(-1);
            setLastIncrementTime(0); // Prevent further decrements until next increment
        }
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
                        <Repeat className="h-8 w-8 text-primary" />
                        <h1 className="text-2xl font-headline font-bold text-foreground">
                            Naam Jaap
                        </h1>
                    </div>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-4 text-center pb-24">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="font-headline text-3xl">Digital Mala</CardTitle>
                        <CardDescription>Tap the bead to count your chants.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div 
                            onClick={handleIncrement}
                            className="relative w-48 h-48 mx-auto bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center cursor-pointer shadow-lg transition-transform transform hover:scale-105 active:scale-95"
                        >
                             <div className="absolute inset-2 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full opacity-50 blur-md"></div>
                            <span 
                                className="text-6xl font-bold text-white drop-shadow-md transition-all duration-200"
                                key={count} // Remounts on change to trigger animation
                            >
                                {loading ? '...' : count}
                            </span>
                        </div>

                        <div className="flex items-center justify-center gap-4">
                             <Button onClick={handleIncrement} size="lg" className="w-32">
                                <Plus className="mr-2 h-5 w-5" />
                                Jaap
                            </Button>
                             <Button 
                                onClick={handleDecrement} 
                                variant="outline"
                                size="lg"
                                className={cn("w-32", lastIncrementTime === 0 || Date.now() - lastIncrementTime >= 5000 ? "opacity-50 cursor-not-allowed" : "")}
                                disabled={lastIncrementTime === 0 || Date.now() - lastIncrementTime >= 5000}
                            >
                                <Minus className="mr-2 h-5 w-5" />
                                Undo
                            </Button>
                        </div>
                         <p className="text-xs text-muted-foreground">Undo is available for 5 seconds after each jaap.</p>
                    </CardContent>
                </Card>
            </main>

            <MainNav items={NAV_ITEMS} />
        </div>
    );
}
