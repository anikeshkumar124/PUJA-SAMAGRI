
"use client";

import Link from 'next/link';
import type { Festival } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format, parseISO } from 'date-fns';

interface FestivalCardProps {
    festival: Festival;
}

export default function FestivalCard({ festival }: FestivalCardProps) {
    const festivalDate = parseISO(festival.fullDate);
    
    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-primary/10 rounded-lg">
                           <festival.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="font-headline text-lg">{festival.name}</CardTitle>
                            <CardDescription>
                                {format(festivalDate, 'MMMM d, yyyy')}
                                {festival.hinduDate && ` • ${festival.hinduDate}`}
                            </CardDescription>
                        </div>
                    </div>
                    <Badge variant="outline">Upcoming</Badge>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground line-clamp-2">{festival.description}</p>
            </CardContent>
            <CardFooter className="flex justify-end">
                <Button asChild variant="outline" disabled>
                    {/* The detail pages are not yet dynamic, disabling this for now */}
                    {/* <Link href={`/festivals/${festival.id}`}> */}
                        View Details
                    {/* </Link> */}
                </Button>
            </CardFooter>
        </Card>
    );
}
