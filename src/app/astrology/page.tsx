
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Clapperboard, Search, Star, MessageSquare, Phone, Video } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { astrologers } from '@/lib/data';
import type { Astrologer } from '@/lib/types';

const services = [
    { id: 'kundli', label: 'Kundli Reading' },
    { id: 'matchmaking', label: 'Matchmaking' },
    { id: 'yearly', label: 'Yearly Forecast' },
    { id: 'career', label: 'Career/Finance' },
    { id: 'remedies', label: 'Health/Remedies' },
];

const AstrologerCard = ({ astrologer }: { astrologer: Astrologer }) => (
    <Card className="flex flex-col h-full overflow-hidden transition-shadow duration-300 hover:shadow-xl">
        <CardHeader className="p-0">
             <div className="relative w-full aspect-square">
                <Image
                    src={astrologer.imageUrl}
                    alt={astrologer.name}
                    fill
                    className="object-cover"
                    data-ai-hint="astrologer portrait"
                />
                 {astrologer.online && (
                    <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-green-500/90 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                        </span>
                        Online
                    </div>
                )}
            </div>
        </CardHeader>
        <CardContent className="pt-4 flex-grow space-y-2">
            <CardTitle className="font-headline text-lg">{astrologer.name}</CardTitle>
            <div className="flex flex-wrap gap-1">
                {astrologer.expertise.map(e => <Badge key={e} variant="secondary">{e}</Badge>)}
            </div>
            <CardDescription className="text-sm !mt-1">
                Languages: {astrologer.langs.join(', ')}
            </CardDescription>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Experience: {astrologer.experience} yrs</span>
                 <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <span className="font-bold text-foreground">{astrologer.rating.toFixed(1)}</span>
                    <span>({astrologer.reviews})</span>
                </div>
            </div>
            <p className="text-lg font-bold text-primary pt-1">
                ₹{astrologer.pricePerMin}/min
            </p>
        </CardContent>
        <div className="p-4 pt-0 flex gap-2">
            <Button variant="outline" className="flex-1">
                <MessageSquare className="mr-2" /> Chat
            </Button>
             <Button className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
                <Phone className="mr-2" /> Call
            </Button>
        </div>
    </Card>
);


export default function AstrologyPage() {
    const [activeService, setActiveService] = useState('kundli');
    
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/category/priests">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Clapperboard className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Astrology Services
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6 space-y-6">
            {/* Service Chips */}
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
                {services.map(service => (
                     <Button 
                        key={service.id} 
                        variant={activeService === service.id ? 'default' : 'outline'}
                        onClick={() => setActiveService(service.id)}
                        className="shrink-0"
                    >
                        {service.label}
                    </Button>
                ))}
            </div>

            {/* Search and Filters */}
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    placeholder="Search by name, language, or expertise..."
                    className="pl-10"
                />
            </div>

            {/* Astrologer Directory */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {astrologers.map(astrologer => (
                    <AstrologerCard key={astrologer.id} astrologer={astrologer} />
                ))}
            </div>
        </div>
      </main>
    </div>
  );
}
