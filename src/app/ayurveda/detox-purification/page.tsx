
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Droplets, Leaf, Pill, Wheat, Bike, Lightbulb, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const content = {
  intro: "Toxins (Ama) weaken all tissues. Ayurveda cleanses the body through Panchakarma & herbs, restoring balance.",
  sections: [
    {
      icon: Leaf,
      title: "Herbs",
      points: [
        "**Triphala:** Daily mild detox.",
        "**Neem:** Purifies blood.",
        "**Kutki:** Cleanses liver.",
        "**Manjistha:** Blood detox.",
      ]
    },
    {
      icon: Pill,
      title: "Therapies (Panchakarma)",
      points: [
        "**Vamana:** Therapeutic vomiting for Kapha excess.",
        "**Virechana:** Herbal purgation for Pitta disorders.",
        "**Basti:** Medicated enema for Vata disorders.",
        "**Nasya:** Oil therapy for head & sinuses.",
        "**Raktamokshana:** Bloodletting for skin & blood disorders.",
      ]
    },
    {
      icon: Wheat,
      title: "Diet & Lifestyle",
      points: [
        "**Khichdi, warm water, herbal teas.**",
        "**Avoid processed food, alcohol, and excess oily meals.**",
        "**Fasting & yoga twists help detox naturally.**",
      ]
    }
  ],
  goldenRemedy: {
    title: "Golden Remedy",
    description: "**Take Triphala powder with warm water at night** for daily cleansing."
  }
};

export default function DetoxPurificationPage() {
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
            <Droplets className="h-8 w-8 text-primary" />
            <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
              Detox & Purification
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-3xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-headline">Cleansing the Body and Mind</h2>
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
                <CardTitle className="font-headline">Buy the Detox Kit</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-48 h-48 flex-shrink-0">
                    <Image src="https://picsum.photos/200/200" alt="Detox Kit" fill className="object-cover rounded-lg" data-ai-hint="wellness kit product" />
                </div>
                <div>
                    <CardDescription className="mb-4">
                        Includes Triphala Churna, Neem tablets, and Kutki powder to support natural detoxification and liver health.
                    </CardDescription>
                    <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold">₹999</p>
                        <Button><ShoppingCart className="mr-2 h-4 w-4" /> Buy Now</Button>
                    </div>
                </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-50 to-orange-100 border-indigo-300">
            <CardHeader className="flex-row items-center gap-4">
              <div className="p-3 bg-indigo-200/50 rounded-full">
                <Lightbulb className="h-8 w-8 text-indigo-600" />
              </div>
              <div>
                <CardTitle className="font-headline text-indigo-800">{content.goldenRemedy.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-indigo-900" dangerouslySetInnerHTML={{ __html: content.goldenRemedy.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
