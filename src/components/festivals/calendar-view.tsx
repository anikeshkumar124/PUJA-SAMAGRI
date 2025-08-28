
"use client";

import { useState } from 'react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { festivals } from '@/lib/data';

export default function CalendarView() {
    const [month, setMonth] = useState(new Date());
    const router = useRouter();

    const festivalDates = festivals.map(f => new Date(f.fullDate));

    const handleDayClick = (day: Date) => {
        const festival = festivals.find(f => new Date(f.fullDate).toDateString() === day.toDateString());
        if (festival) {
            router.push(`/festivals/${festival.id}`);
        }
    };

    return (
        <Card>
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">
                    {format(month, 'MMMM yyyy')}
                </CardTitle>
                <CardDescription>Select a highlighted date to view festival details.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
                <Calendar
                    mode="single"
                    onMonthChange={setMonth}
                    onDayClick={handleDayClick}
                    modifiers={{ festivals: festivalDates }}
                    modifiersClassNames={{
                        festivals: 'bg-primary/20 text-primary-foreground rounded-full font-bold',
                    }}
                    className="p-0"
                />
            </CardContent>
        </Card>
    );
}
