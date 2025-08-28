
"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { liveClasses } from "@/lib/data";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { Calendar, Clock, IndianRupee, Star, Video, Gem } from "lucide-react";
import { format } from 'date-fns';

const LiveClassCard = ({ liveClass }: { liveClass: any }) => {
    const classDate = new Date(liveClass.startTimeUtc);
    
    return (
        <Card className="flex flex-col md:flex-row items-center gap-4 p-4">
            <Image src={liveClass.instructor.imageUrl} alt={liveClass.instructor.name} width={100} height={100} className="rounded-full object-cover aspect-square border-4 border-primary/20" data-ai-hint="yoga instructor"/>
            <div className="flex-1 text-center md:text-left">
                {liveClass.isPremiumIncluded && (
                    <Badge className="mb-2">
                         <Gem className="mr-1 h-3 w-3" /> Included in Premium
                    </Badge>
                )}
                <CardTitle className="font-headline text-xl">{liveClass.title}</CardTitle>
                <CardDescription className="flex items-center justify-center md:justify-start gap-1 mt-1">
                    with {liveClass.instructor.name} 
                    <Star className="h-4 w-4 text-accent fill-accent"/> 
                    {liveClass.instructor.rating}
                </CardDescription>
                <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center md:justify-start mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1"><Calendar className="h-4 w-4"/> {format(classDate, 'MMM d, yyyy')}</div>
                    <div className="flex items-center gap-1"><Clock className="h-4 w-4"/> {format(classDate, 'h:mm a')}</div>
                    <div className="flex items-center gap-1"><Video className="h-4 w-4"/> {liveClass.platform}</div>
                </div>
            </div>
            <div className="text-center">
                 <p className="text-2xl font-bold text-primary flex items-center"><IndianRupee className="h-5 w-5" />{liveClass.priceInr}</p>
                <Button className="mt-2">Book a Spot</Button>
            </div>
        </Card>
    );
};

export default function LiveTab() {
    return (
        <div className="space-y-6">
            <h3 className="text-2xl font-headline font-bold text-center">Upcoming Live Classes</h3>
            {liveClasses.map(cls => (
                <LiveClassCard key={cls.id} liveClass={cls} />
            ))}
        </div>
    );
}
