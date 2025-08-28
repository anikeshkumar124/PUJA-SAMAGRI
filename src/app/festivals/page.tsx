
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarDays, List, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import CalendarView from '@/components/festivals/calendar-view';
import ListView from '@/components/festivals/list-view';

export default function FestivalCalendarPage() {
    const [view, setView] = useState('list');

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
                <div className="container flex h-16 items-center space-x-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/category/festivals">
                            <ArrowLeft className="h-5 w-5" />
                            <span className="sr-only">Back</span>
                        </Link>
                    </Button>
                    <div className="flex items-center space-x-2">
                        <CalendarDays className="h-8 w-8 text-primary" />
                        <h1 className="text-2xl font-headline font-bold text-foreground">
                            Festival Calendar
                        </h1>
                    </div>
                    <div className="ml-auto">
                        <ToggleGroup type="single" value={view} onValueChange={(value) => { if (value) setView(value) }} aria-label="View mode">
                            <ToggleGroupItem value="list" aria-label="List view">
                                <List className="h-4 w-4" />
                            </ToggleGroupItem>
                            <ToggleGroupItem value="calendar" aria-label="Calendar view">
                                <LayoutGrid className="h-4 w-4" />
                            </ToggleGroupItem>
                        </ToggleGroup>
                    </div>
                </div>
            </header>
            <main className="flex-1 p-4">
                <div className="container py-6">
                    {view === 'list' ? <ListView /> : <CalendarView />}
                </div>
            </main>
        </div>
    );
}
