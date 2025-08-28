
"use client";

import { festivals } from '@/lib/data';
import FestivalCard from './festival-card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function ListView() {
    // In a real app, this would use state for filtering
    const displayedFestivals = festivals;

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search for a festival..." className="pl-10"/>
                </div>
                 <Select defaultValue="2024">
                    <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Select Year" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                        <SelectItem value="2026">2026</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="grid gap-6">
                {displayedFestivals.map((festival) => (
                    <FestivalCard key={festival.id} festival={festival} />
                ))}
            </div>
        </div>
    );
}
