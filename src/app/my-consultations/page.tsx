
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Clock, Download, FileText, PlayCircle, Star, Video, File, MessageSquare, Search } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { consultations } from '@/lib/data';
import type { Consultation } from '@/lib/types';
import { cn } from '@/lib/utils';


const ConsultationCard = ({ consultation }: { consultation: Consultation }) => {
    const isUpcoming = consultation.status === 'upcoming';
    const isCompleted = consultation.status === 'completed';

    const statusBadgeVariant = {
        upcoming: 'default',
        completed: 'secondary',
        cancelled: 'destructive',
    }[consultation.status] || 'outline';

    return (
        <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0 bg-muted/30">
                <Image 
                    src={consultation.guide.imageUrl} 
                    alt={consultation.guide.name} 
                    width={64}
                    height={64}
                    className="rounded-full object-cover aspect-square border-2 border-background shadow-sm"
                    data-ai-hint="portrait priest"
                />
                <div className="flex-1">
                    <CardTitle className="font-headline text-lg">{consultation.guide.name}</CardTitle>
                    <CardDescription>{consultation.guide.tradition}</CardDescription>
                    <div className="flex items-center gap-2 mt-1">
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">{consultation.type}</p>
                    </div>
                </div>
                 <Badge variant={statusBadgeVariant as any} className="capitalize">{consultation.status}</Badge>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
                 <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{new Date(consultation.dateTime).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                 <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{new Date(consultation.dateTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} ({consultation.duration} mins)</span>
                </div>
                 <p className="text-xs text-muted-foreground">Booking ID: {consultation.bookingId}</p>
            </CardContent>
             <CardFooter className="flex flex-col sm:flex-row gap-2 justify-end bg-muted/30 pt-4">
                {isUpcoming && (
                    <>
                        <Button variant="outline">Reschedule</Button>
                        <Button><PlayCircle className="mr-2"/> Join Session</Button>
                    </>
                )}
                {isCompleted && (
                    <>
                        {consultation.deliverables?.pdf && <Button variant="outline"><FileText className="mr-2" /> Download Notes</Button>}
                        {consultation.deliverables?.recording && <Button variant="outline"><Video className="mr-2" /> View Recording</Button>}
                        <Button className="bg-accent text-accent-foreground hover:bg-accent/90"><Star className="mr-2"/> Rate & Review</Button>
                    </>
                )}
             </CardFooter>
        </Card>
    )
}


export default function MyConsultationsPage() {
    const upcomingConsultations = consultations.filter(c => c.status === 'upcoming');
    const pastConsultations = consultations.filter(c => c.status !== 'upcoming');
    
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
          <h1 className="text-2xl font-headline font-bold text-foreground">
            My Consultations
          </h1>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6 max-w-4xl mx-auto space-y-6">
            <Tabs defaultValue="upcoming">
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <TabsList>
                        <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                        <TabsTrigger value="past">Past</TabsTrigger>
                    </TabsList>
                    <div className="relative w-full sm:max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input placeholder="Search by guide or ID..." className="pl-10"/>
                    </div>
                </div>
                <TabsContent value="upcoming" className="mt-6">
                    {upcomingConsultations.length > 0 ? (
                        <div className="space-y-4">
                            {upcomingConsultations.map(c => <ConsultationCard key={c.bookingId} consultation={c} />)}
                        </div>
                    ) : (
                        <Card className="text-center py-12">
                            <CardContent>
                                <File className="h-12 w-12 mx-auto text-muted-foreground" />
                                <h3 className="mt-4 text-lg font-medium">No Upcoming Consultations</h3>
                                <p className="mt-1 text-sm text-muted-foreground">You have no scheduled sessions.</p>
                                <Button asChild className="mt-4">
                                    <Link href="/online-guidance">Book a Session</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    )}
                </TabsContent>
                <TabsContent value="past" className="mt-6">
                     {pastConsultations.length > 0 ? (
                        <div className="space-y-4">
                            {pastConsultations.map(c => <ConsultationCard key={c.bookingId} consultation={c} />)}
                        </div>
                    ) : (
                        <Card className="text-center py-12">
                             <CardContent>
                                <File className="h-12 w-12 mx-auto text-muted-foreground" />
                                <h3 className="mt-4 text-lg font-medium">No Past Consultations</h3>
                                <p className="mt-1 text-sm text-muted-foreground">Your session history will appear here.</p>
                            </CardContent>
                        </Card>
                    )}
                </TabsContent>
            </Tabs>
        </div>
      </main>
    </div>
  );
}
