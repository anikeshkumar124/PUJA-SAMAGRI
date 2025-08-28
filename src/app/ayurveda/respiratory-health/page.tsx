
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Wind, Leaf, Droplets, Pill, Wheat, Bike, Lightbulb, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const content = {
  intro: "Respiratory health is rooted in strong Prana Vata and clean Kapha channels. Imbalance leads to cough, asthma, sinus, and allergies. Ayurveda clears Ama (toxins) and strengthens immunity.",
  sections: [
    {
      icon: Leaf,
      title: "Herbs",
      points: [
        "**Tulsi (Holy Basil):** Clears mucus, improves lung function.",
        "**Mulethi (Licorice):** Soothes throat, reduces cough.",
        "**Vasaka:** Classic herb for asthma & bronchitis.",
        "**Pippali:** Improves lung capacity.",
        "**Ginger:** Warms & clears phlegm.",
      ]
    },
    {
      icon: Droplets,
      title: "Therapies",
      points: [
        "**Nasya with Anu Taila:** Lubricates nasal passages, prevents sinusitis.",
        "**Steam inhalation:** With ajwain or tulsi leaves.",
        "**Pranayama:** Kapalbhati, Bhastrika for clearing lungs.",
      ]
    },
    {
      icon: Pill,
      title: "Ayurvedic Formulations",
      points: [
        "**Sitopaladi Churna:** For cough & cold.",
        "**Chyawanprash:** Strengthens lungs & immunity.",
        "**Talisadi Churna:** For bronchitis, throat congestion.",
      ]
    },
    {
      icon: Wheat,
      title: "Diet & Lifestyle",
      points: [
        "**Drink warm water, herbal teas** (ginger + tulsi).",
        "**Avoid ice, cold drinks, heavy dairy at night.**",
        "**Morning sun exposure for lung strength.**",
      ]
    }
  ],
  goldenRemedy: {
    title: "Golden Remedy",
    description: "**Tulsi + Ginger + Honey decoction** every morning boosts immunity & clears mucus."
  }
};

export default function RespiratoryHealthPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/ayurveda">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to Ayurveda</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Wind className="h-8 w-8 text-primary" />
            <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
              Respiratory Health
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-3xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-headline">Breathe Freely with Ayurveda</h2>
            <p className="text-muted-foreground mt-2">{content.intro}</p>
          </div>

          <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
            {content.sections.map((section, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  <div className="flex items-center gap-3">
                    <section.icon className="h-6 w-6 text-primary" />
                    <span className="font-headline text-lg">{section.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc list-inside space-y-2 pl-4 text-muted-foreground">
                    {section.points.map((point, i) => (
                      <li key={i} dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground/80">$1</strong>') }} />
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <Card>
            <CardHeader>
                <CardTitle className="font-headline">Buy the Breathe Easy Kit</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-48 h-48 flex-shrink-0">
                    <Image src="https://picsum.photos/200/200" alt="Breathe Easy Kit" fill className="object-cover rounded-lg" data-ai-hint="wellness kit product" />
                </div>
                <div>
                    <CardDescription className="mb-4">
                        Find relief with our respiratory kit, including Sitopaladi Churna, Anu Taila for Nasya, and Tulsi drops.
                    </CardDescription>
                    <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold">₹949</p>
                        <Button><ShoppingCart className="mr-2 h-4 w-4" /> Buy Now</Button>
                    </div>
                </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-cyan-50 to-orange-100 border-cyan-300">
            <CardHeader className="flex-row items-center gap-4">
              <div className="p-3 bg-cyan-200/50 rounded-full">
                <Lightbulb className="h-8 w-8 text-cyan-600" />
              </div>
              <div>
                <CardTitle className="font-headline text-cyan-800">{content.goldenRemedy.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-cyan-900" dangerouslySetInnerHTML={{ __html: content.goldenRemedy.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
