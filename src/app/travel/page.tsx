
"use client";

import Link from 'next/link';
import { ArrowLeft, Map, Search, Star, Bot, Calendar, Budget } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { travelPackages } from '@/lib/data';
import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';

const quickChips = ["Char Dham", "Jyotirlinga", "Shakti Peeth", "South Temples", "Ganga Aarti", "Weekend Trips"];

export default function TravelPage() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to Home</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Map className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Travel & Darshan
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary/10 py-12 md:py-20 text-center">
             <div className="absolute inset-0 opacity-10">
                <Image src="https://picsum.photos/1600/900" alt="Temple background" layout="fill" objectFit="cover" data-ai-hint="temple india"/>
            </div>
            <div className="container relative">
                <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Plan Your Darshan</h2>
                <p className="mt-2 text-muted-foreground">Trusted operators • Satvik stays • Verified passes</p>
                <Card className="max-w-4xl mx-auto mt-8 text-left shadow-lg">
                    <CardContent className="p-4 flex flex-col md:flex-row gap-2">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="Search Temple or City" className="pl-10 h-12" />
                        </div>
                         <div className="relative flex-1">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="Select Date" className="pl-10 h-12" />
                        </div>
                        <Button size="lg" className="h-12 w-full md:w-auto">
                            <Search className="mr-2 h-5 w-5" />
                            Search
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </section>

        <div className="container py-8 space-y-12">
            {/* Quick Chips */}
             <div>
                <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
                    {quickChips.map(chip => (
                        <Button key={chip} variant="outline" className="shrink-0">{chip}</Button>
                    ))}
                </div>
            </div>
            
            {/* Top Packages */}
            <section>
                <h3 className="text-2xl font-headline font-bold mb-4">Top Packages</h3>
                <Carousel opts={{ loop: true, align: "start" }} className="w-full">
                  <CarouselContent className="-ml-4">
                    {travelPackages.map((pkg) => (
                      <CarouselItem key={pkg.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                        <Card className="overflow-hidden h-full flex flex-col">
                            <CardHeader className="p-0">
                                <div className="relative w-full aspect-video">
                                    <Image src={pkg.imageUrl} alt={pkg.name} fill className="object-cover" data-ai-hint="travel landscape"/>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-4 flex-grow">
                                <Badge variant="secondary" className="mb-2">{pkg.durationDays} Days / {pkg.durationDays - 1} Nights</Badge>
                                <CardTitle className="font-headline text-lg">{pkg.name}</CardTitle>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-4 h-4 text-accent fill-accent" />
                                        <span className="font-bold text-foreground">{pkg.rating}</span>
                                    </div>
                                    <span>•</span>
                                    <span>{pkg.operator.name}</span>
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-between items-center">
                                <div className="text-lg font-bold text-primary">
                                    <span className="text-xs font-normal text-muted-foreground">Starting from </span>
                                    ₹{pkg.startingFrom.toLocaleString()}
                                </div>
                                <Button>View Details</Button>
                            </CardFooter>
                        </Card>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden sm:flex" />
                  <CarouselNext className="hidden sm:flex" />
                </Carousel>
            </section>
            
            {/* BhaktAI Guide */}
            <section>
                 <Card className="bg-primary/5 border-primary/20">
                    <CardHeader className="flex-row items-center gap-4">
                         <div className="p-3 bg-primary/10 rounded-full">
                            <Bot className="h-8 w-8 text-primary" />
                         </div>
                        <div>
                            <CardTitle className="font-headline">Let BhaktAI Plan For You</CardTitle>
                            <CardDescription>Tell us your needs, and our AI will create a custom itinerary for you.</CardDescription>
                        </div>
                    </CardHeader>
                     <CardContent className="flex flex-col md:flex-row gap-2">
                        <Input placeholder="e.g., Plan 3-day Kedarnath under ₹15k" className="bg-background"/>
                        <Button className="w-full md:w-auto">Get Plan</Button>
                    </CardContent>
                 </Card>
            </section>

        </div>
      </main>
    </div>
  );
}
