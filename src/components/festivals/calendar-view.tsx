
"use client";

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { festivalGenerator } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

interface Festival {
    id: string;
    name: string;
    fullDate: string;
    description: string;
}

export default function CalendarView() {
    const [month, setMonth] = useState(new Date());
    const [festivals, setFestivals] = useState<Festival[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const { toast } = useToast();

    useEffect(() => {
        const fetchFestivals = async () => {
            setLoading(true);
            try {
                const year = month.getFullYear();
                const monthNum = month.getMonth() + 1;
                const response = await festivalGenerator({ year, month: monthNum });
                // @ts-ignore
                setFestivals(response.festivals);
            } catch (error) {
                console.error("Failed to fetch festivals:", error);
                toast({
                    variant: 'destructive',
                    title: 'Error',
                    description: 'Could not load festivals for this month.',
                });
            } finally {
                setLoading(false);
            }
        };

        fetchFestivals();
    }, [month, toast]);

    const festivalDates = festivals.map(f => new Date(f.fullDate));

    const handleDayClick = (day: Date) => {
        const festival = festivals.find(f => new Date(f.fullDate).toDateString() === day.toDateString());
        if (festival) {
            // Since we don't have a dynamic details page yet, we'll log for now.
            // In a real implementation, you'd navigate to `/festivals/${festival.id}`
             toast({
                title: festival.name,
                description: festival.description,
            });
        }
    };

    return (
        <Card>
            <CardHeader className="text-center">
                 <div className="flex items-center justify-center gap-4">
                    <CardTitle className="font-headline text-2xl">
                        {format(month, 'MMMM yyyy')}
                    </CardTitle>
                    {loading && <Loader2 className="h-6 w-6 animate-spin text-primary" />}
                </div>
                <CardDescription>Select a highlighted date to view festival details.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
                <Calendar
                    mode="single"
                    month={month}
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
