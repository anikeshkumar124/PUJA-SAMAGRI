
"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { retreats } from "@/lib/data";
import Image from "next/image";
import { Calendar, IndianRupee, MapPin } from "lucide-react";
import { format } from 'date-fns';

const RetreatCard = ({ retreat }: { retreat: any }) => (
    <Card className="flex flex-col h-full overflow-hidden group hover:shadow-lg transition-shadow">
        <CardHeader className="p-0">
            <div className="relative aspect-video">
                <Image src={retreat.imageUrl} alt={retreat.title} fill className="object-cover" data-ai-hint="yoga retreat"/>
            </div>
        </CardHeader>
        <CardContent className="pt-4 flex-grow">
            <CardTitle className="font-headline text-lg">{retreat.title}</CardTitle>
            <CardDescription className="text-sm mt-1 flex items-center gap-1">
                <MapPin className="h-4 w-4"/> {retreat.location.name}, {retreat.location.city}
            </CardDescription>
             <p className="text-sm text-muted-foreground mt-2 flex items-center gap-1">
                <Calendar className="h-4 w-4" /> 
                {format(new Date(retreat.dates.start), 'MMM d')} - {format(new Date(retreat.dates.end), 'MMM d, yyyy')}
            </p>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
             <div>
                <p className="text-xs text-muted-foreground">From</p>
                <p className="text-xl font-bold text-primary flex items-center"><IndianRupee className="h-5 w-5" />{retreat.priceInr.toLocaleString()}</p>
            </div>
            <Button>View Details</Button>
        </CardFooter>
    </Card>
);

export default function RetreatsTab() {
    return (
        <div className="space-y-6">
             <h3 className="text-2xl font-headline font-bold text-center">Spiritual Retreats</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {retreats.map(retreat => (
                    <RetreatCard key={retreat.id} retreat={retreat} />
                ))}
            </div>
        </div>
    );
}
