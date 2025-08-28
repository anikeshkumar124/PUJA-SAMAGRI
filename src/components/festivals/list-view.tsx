
"use client";

import { useState, useEffect } from 'react';
import { festivalGenerator } from '@/app/actions';
import FestivalCard from './festival-card';
import { Input } from '@/components/ui/input';
import { Search, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';
import type { Festival } from '@/lib/types';

export default function ListView() {
    const [festivals, setFestivals] = useState<Festival[]>([]);
    const [loading, setLoading] = useState(true);
    const [month, setMonth] = useState(new Date().getMonth() + 1);
    const [year, setYear] = useState(new Date().getFullYear());
    const { toast } = useToast();

    useEffect(() => {
        const fetchFestivals = async () => {
            setLoading(true);
            try {
                const response = await festivalGenerator({ year, month });
                // @ts-ignore
                setFestivals(response.festivals);
            } catch (error) {
                console.error("Failed to fetch festivals:", error);
                toast({
                    variant: 'destructive',
                    title: 'Error',
                    description: 'Could not load festivals.',
                });
            } finally {
                setLoading(false);
            }
        };

        fetchFestivals();
    }, [year, month, toast]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search for a festival..." className="pl-10"/>
                </div>
                 <Select value={String(year)} onValueChange={(val) => setYear(Number(val))}>
                    <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Select Year" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                        <SelectItem value="2026">2026</SelectItem>
                    </SelectContent>
                </Select>
                 <Select value={String(month)} onValueChange={(val) => setMonth(Number(val))}>
                    <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Select Month" />
                    </SelectTrigger>
                    <SelectContent>
                        {Array.from({ length: 12 }, (_, i) => (
                            <SelectItem key={i + 1} value={String(i + 1)}>
                                {new Date(0, i).toLocaleString('default', { month: 'long' })}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : festivals.length > 0 ? (
                <div className="grid gap-6">
                    {festivals.map((festival) => (
                        <FestivalCard key={festival.id} festival={festival} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 text-muted-foreground">
                    No festivals found for the selected period.
                </div>
            )}
        </div>
    );
}
