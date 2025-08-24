
"use client";

import Link from 'next/link';
import { ArrowLeft, Book, Home, Building2, ShoppingBag, Map, Sprout } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Icons } from '@/components/icons';

const vastuServices = [
    {
        icon: Home,
        title: "Home Vastu",
        description: "For new homes, flats, renovations, or to apply remedies for existing properties."
    },
    {
        icon: Building2,
        title: "Office Vastu",
        description: "Align your workplace for better productivity, prosperity, and employee harmony."
    },
    {
        icon: ShoppingBag,
        title: "Shop/Business Vastu",
        description: "Optimize your commercial space for increased sales and customer footfall."
    },
    {
        icon: Map,
        title: "Plot Selection & Plan Review",
        description: "Get expert guidance before construction to ensure a Vastu-compliant foundation."
    },
    {
        icon: Sprout,
        title: "Vastu Remedies",
        description: "Consultation for simple, effective fixes like yantras and directional adjustments."
    }
];

export default function VastuPage() {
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
            <Book className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Vastu Shastra Services
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6 space-y-8">
            <div className="text-center">
                <h2 className="text-3xl font-headline font-bold">Align Your Space with Cosmic Energy</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                    Our Vastu experts provide guidance to harmonize your home or workplace, attracting prosperity, health, and happiness.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {vastuServices.map((service, index) => (
                    <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                        <CardHeader className="items-center">
                             <div className="p-4 bg-primary/10 rounded-full">
                                <service.icon className="h-8 w-8 text-primary" />
                            </div>
                            <CardTitle className="font-headline pt-2">{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription>{service.description}</CardDescription>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="text-center pt-4">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                    <Link href="/vastu/booking">Book a Consultation</Link>
                </Button>
            </div>
        </div>
      </main>
    </div>
  );
}
