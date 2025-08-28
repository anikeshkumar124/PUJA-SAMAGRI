
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Leaf, Clock, AlertTriangle, Star, CheckCircle, Sun, Moon, Info, Pill, LucideIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { AyurvedaKit } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const KitCard = ({ kit }: { kit: AyurvedaKit }) => {
    const { toast } = useToast();

    const handleAddToCart = () => {
        toast({
            title: "Added to Cart!",
            description: `${kit.title} has been added to your cart.`,
        });
    };

    return (
        <motion.div variants={cardVariants} initial="hidden" animate="visible">
            <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white rounded-lg">
                <CardHeader>
                    <div className="flex justify-between items-start gap-4">
                        <div>
                            <CardTitle className="font-headline text-lg mb-1">{kit.title}</CardTitle>
                            <CardDescription className="text-sm">{kit.shortBenefit}</CardDescription>
                        </div>
                        <Badge className="bg-amber-100 text-amber-800 border-amber-200 text-base">₹{kit.priceINR}</Badge>
                    </div>
                     <div className="flex flex-wrap gap-2 pt-2">
                        {kit.doshaTags.map(dosha => <Badge key={dosha} variant="secondary">{dosha}</Badge>)}
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="how-to-use">
                            <AccordionTrigger>How to Use</AccordionTrigger>
                            <AccordionContent className="space-y-2">
                                {kit.howToUse.map((step, i) => <p key={i} className="text-xs">{step}</p>)}
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="routine">
                            <AccordionTrigger>Daily Routine Tips</AccordionTrigger>
                            <AccordionContent className="space-y-2">
                                {kit.routine.map((step, i) => <p key={i} className="text-xs">{step}</p>)}
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="cautions">
                            <AccordionTrigger>Cautions</AccordionTrigger>
                             <AccordionContent className="space-y-2">
                                {kit.cautions.map((step, i) => <p key={i} className="text-xs text-red-600">{step}</p>)}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleAddToCart} className="w-full"><ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart</Button>
                </CardFooter>
            </Card>
        </motion.div>
    );
};

const RoutineCard = ({ routine }: { routine: { morning: string; evening: string; night: string } }) => (
  <motion.div variants={cardVariants} initial="hidden" animate="visible" className="md:sticky md:top-24">
    <Card className="bg-green-50/70 border-green-200">
        <CardHeader>
            <CardTitle className="font-headline">Guided Daily Routine</CardTitle>
            <CardDescription>Simple steps to integrate these remedies into your day.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
                <Sun className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0"/>
                <div>
                    <h4 className="font-semibold">Morning</h4>
                    <p className="text-sm text-muted-foreground">{routine.morning}</p>
                </div>
            </div>
            <div className="flex items-start gap-3">
                <Leaf className="h-5 w-5 text-green-600 mt-1 flex-shrink-0"/>
                <div>
                    <h4 className="font-semibold">Evening</h4>
                    <p className="text-sm text-muted-foreground">{routine.evening}</p>
                </div>
            </div>
            <div className="flex items-start gap-3">
                <Moon className="h-5 w-5 text-indigo-500 mt-1 flex-shrink-0"/>
                <div>
                    <h4 className="font-semibold">Night</h4>
                    <p className="text-sm text-muted-foreground">{routine.night}</p>
                </div>
            </div>
        </CardContent>
    </Card>
  </motion.div>
);

interface AyurvedaCategoryPageProps {
  categoryId: string;
  title: string;
  icon: LucideIcon;
  intro: { yogi: string };
  guidance: React.ReactNode;
  routine: { morning: string; evening: string; night: string };
  kits: AyurvedaKit[];
}

export default function AyurvedaCategoryPage({ categoryId, title, icon: Icon, intro, guidance, routine, kits }: AyurvedaCategoryPageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-ivory-50">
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
        <div className="container py-6 max-w-6xl mx-auto space-y-10">
          <motion.div variants={cardVariants} initial="hidden" animate="visible" className="text-center p-6 bg-green-50/50 rounded-lg border border-green-200 relative overflow-hidden">
            <div className="absolute -top-4 -left-4 p-3 bg-white rounded-full shadow-md border border-green-200">
                <Icon className="h-8 w-8 text-green-700" />
            </div>
            <h2 className="text-3xl font-headline text-green-800">{title}</h2>
            <p className="text-muted-foreground mt-2 italic">"{intro.yogi}"</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2">
              <Tabs defaultValue="guidance" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="guidance">Ayurvedic Guidance</TabsTrigger>
                      <TabsTrigger value="kits">Shop Wellness Kits</TabsTrigger>
                  </TabsList>
                  <TabsContent value="guidance" className="mt-6">
                      {guidance}
                  </TabsContent>
                  <TabsContent value="kits" className="mt-6">
                      {kits && kits.length > 0 ? (
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                              {kits.map(kit => <KitCard key={kit.id} kit={kit} />)}
                          </div>
                      ) : (
                          <div className="text-center py-12 text-muted-foreground">
                              <p>Kits for this category are coming soon!</p>
                          </div>
                      )}
                  </TabsContent>
              </Tabs>
            </div>
            <div className="md:col-span-1">
              <RoutineCard routine={routine} />
            </div>
          </div>
          
          <motion.div variants={cardVariants} initial="hidden" animate="visible">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Disclaimer</AlertTitle>
              <AlertDescription>
                Ayurvedic guidance is traditional knowledge. If you are pregnant, nursing, on prescription medicines, or have chronic conditions, please consult a qualified practitioner before use.
              </AlertDescription>
            </Alert>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

