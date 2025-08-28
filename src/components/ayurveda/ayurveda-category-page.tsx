
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, SlidersHorizontal, ShoppingCart, Info, Leaf, Clock, AlertTriangle, Star, CheckCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import type { AyurvedaKit } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface AyurvedaCategoryPageProps {
  categoryId: string;
  title: string;
  intro: { yogi: string };
  guidance: React.ReactNode;
  routine: { morning: string; evening: string; night: string };
  kits: AyurvedaKit[];
}

const KitCard = ({ kit }: { kit: AyurvedaKit }) => {
    const { toast } = useToast();

    const handleAddToCart = () => {
        toast({
            title: "Added to Cart",
            description: `${kit.title} has been added to your cart.`,
        });
    };

    return (
        <Card className="flex flex-col h-full overflow-hidden transition-shadow duration-300 hover:shadow-xl bg-white rounded-lg">
            <CardHeader className="p-0">
                <div className="relative w-full aspect-square">
                    <Image
                        src={kit.imageUrl || "https://picsum.photos/400/400"}
                        alt={kit.title}
                        fill
                        className="object-cover"
                        data-ai-hint="ayurveda product"
                    />
                </div>
            </CardHeader>
            <CardContent className="p-4 flex-grow flex flex-col">
                <CardTitle className="font-headline text-lg mb-1">{kit.title}</CardTitle>
                <CardDescription className="text-sm mb-3">{kit.shortBenefit}</CardDescription>
                
                <div className="flex flex-wrap gap-1 mb-4">
                    {kit.doshaTags.map(dosha => <Badge key={dosha} variant="outline">{dosha}</Badge>)}
                </div>

                <div className="mt-auto">
                     <p className="text-2xl font-bold text-primary mb-3">₹{kit.priceINR}</p>
                    <div className="flex gap-2">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="flex-1">View Details</Button>
                            </SheetTrigger>
                            <SheetContent>
                                <SheetHeader>
                                    <SheetTitle className="font-headline text-xl">{kit.title}</SheetTitle>
                                    <SheetDescription>{kit.shortBenefit}</SheetDescription>
                                </SheetHeader>
                                <Separator className="my-4" />
                                <Tabs defaultValue="overview" className="w-full">
                                    <TabsList className="grid w-full grid-cols-4">
                                        <TabsTrigger value="overview">Overview</TabsTrigger>
                                        <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
                                        <TabsTrigger value="howToUse">How to Use</TabsTrigger>
                                        <TabsTrigger value="cautions">Cautions</TabsTrigger>
                                    </TabsList>
                                    <div className="py-4 space-y-4 text-sm">
                                        <TabsContent value="overview">
                                            <p>Best suited for balancing: {kit.doshaTags.join(', ')}.</p>
                                        </TabsContent>
                                        <TabsContent value="ingredients">
                                            <ul className="list-disc list-inside">
                                                {kit.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                                            </ul>
                                        </TabsContent>
                                        <TabsContent value="howToUse">
                                            <div className="space-y-3">
                                                {kit.howToUse.map((dir, i) => <p key={i}>{dir}</p>)}
                                            </div>
                                        </TabsContent>
                                        <TabsContent value="cautions">
                                            <div className="space-y-3">
                                                 {kit.cautions.map((caution, i) => <p key={i}>{caution}</p>)}
                                            </div>
                                        </TabsContent>
                                    </div>
                                </Tabs>
                                <Separator className="my-4" />
                                <div className="flex flex-col gap-3">
                                    <p className="text-3xl font-bold text-center">₹{kit.priceINR}</p>
                                    <Button onClick={handleAddToCart} size="lg"><ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart</Button>
                                </div>
                            </SheetContent>
                        </Sheet>
                        <Button onClick={handleAddToCart} className="flex-1"><ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart</Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default function AyurvedaCategoryPage({ categoryId, title, intro, guidance, routine, kits }: AyurvedaCategoryPageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-beige-50">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/ayurveda">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to Ayurveda</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
              {title}
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-5xl mx-auto space-y-10">
          <div className="text-center p-6 bg-green-50/50 rounded-lg border border-green-200">
            <h2 className="text-3xl font-headline text-green-800">Yogic Counsel</h2>
            <p className="text-muted-foreground mt-2 italic">"{intro.yogi}"</p>
          </div>
          
           <Tabs defaultValue="guidance" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="guidance">Guidance</TabsTrigger>
                    <TabsTrigger value="kits">Kits</TabsTrigger>
                </TabsList>
                <TabsContent value="guidance" className="mt-6">
                    {guidance}
                </TabsContent>
                <TabsContent value="kits" className="mt-6">
                    <div className="flex flex-col md:flex-row gap-4 items-center mb-6">
                        <h3 className="text-xl font-headline font-semibold">Shop Kits</h3>
                        <div className="flex-1 w-full md:w-auto h-px bg-gray-200" />
                        <Button variant="outline" size="sm"><SlidersHorizontal className="mr-2 h-4 w-4" /> Filters</Button>
                    </div>
                    {kits && kits.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {kits.map(kit => <KitCard key={kit.id} kit={kit} />)}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-muted-foreground">
                            <p>Kits for this category are coming soon!</p>
                        </div>
                    )}
                </TabsContent>
           </Tabs>
          
           <Card className="bg-orange-50/50 border-orange-200">
            <CardHeader>
                <CardTitle className="font-headline">Guided Daily Routine (Dinacharya)</CardTitle>
                <CardDescription>Simple steps to integrate these remedies into your day.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-orange-600 mt-1"/>
                    <div>
                        <h4 className="font-semibold">Morning</h4>
                        <p className="text-sm text-muted-foreground">{routine.morning}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-orange-600 mt-1"/>
                    <div>
                        <h4 className="font-semibold">Evening</h4>
                        <p className="text-sm text-muted-foreground">{routine.evening}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-orange-600 mt-1"/>
                    <div>
                        <h4 className="font-semibold">Night</h4>
                        <p className="text-sm text-muted-foreground">{routine.night}</p>
                    </div>
                </div>
            </CardContent>
          </Card>
          
          <footer className="text-center text-xs text-muted-foreground space-y-2 pt-8">
            <p><strong>Disclaimer:</strong> Ayurvedic guidance is traditional knowledge. If you are pregnant, nursing, on prescription medicines, or have chronic conditions, consult a qualified practitioner before use.</p>
            <div className="flex justify-center gap-4">
                 <Button variant="link" asChild size="sm" className="p-0 h-auto"><Link href="#">Find an Ayurvedic Doctor</Link></Button>
                 <Button variant="link" asChild size="sm" className="p-0 h-auto"><Link href="#">Support & Returns</Link></Button>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
