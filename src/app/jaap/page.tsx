
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Minus, Plus, Repeat, History } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MainNav from '@/components/main-nav';
import { NAV_ITEMS } from '@/lib/nav';
import { useDailyMala } from '@/hooks/useDailyMala';
import { cn } from '@/lib/utils';

export default function JaapPage() {
    const { 
        todayCount, 
        increment, 
        canUndo, 
        undo,
        malasCompleted,
        beadsTowardsNextMala
    } = useDailyMala();

    const handleIncrement = () => {
        // Haptic feedback for a more tactile feel
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
        increment();
    };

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
                     <Button variant="ghost" size="icon" asChild className="ml-auto">
                        <Link href="/jaap/history">
                            <History className="h-5 w-5" />
                            <span className="sr-only">Jaap History</span>
                        </Link>
                    </Button>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-4 text-center pb-24">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="font-headline text-3xl">Digital Mala</CardTitle>
                        <CardDescription>Tap the bead to count your chants.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <motion.div 
                            whileTap={{ scale: 0.95 }}
                            onClick={handleIncrement}
                            className="relative w-48 h-48 mx-auto bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center cursor-pointer shadow-lg"
                        >
                             <div className="absolute inset-2 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full opacity-50 blur-md"></div>
                             <AnimatePresence mode="wait">
                                <motion.span 
                                    key={todayCount}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    transition={{ duration: 0.2 }}
                                    className="text-6xl font-bold text-white drop-shadow-md"
                                >
                                    {todayCount}
                                </motion.span>
                            </AnimatePresence>
                        </motion.div>
                        
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                                <p className="text-sm text-muted-foreground">Malas Completed</p>
                                <p className="text-2xl font-bold">{malasCompleted}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Next Mala</p>
                                <p className="text-2xl font-bold">{beadsTowardsNextMala} / 108</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-4">
                             <Button onClick={handleIncrement} size="lg" className="w-32">
                                <Plus className="mr-2 h-5 w-5" />
                                Jaap
                            </Button>
                             <Button 
                                onClick={undo} 
                                variant="outline"
                                size="lg"
                                className={cn("w-32", !canUndo && "opacity-50 cursor-not-allowed")}
                                disabled={!canUndo}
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
