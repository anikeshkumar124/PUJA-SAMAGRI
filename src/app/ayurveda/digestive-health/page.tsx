
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, UtensilsCrossed, Leaf, Pill, Wheat, Bike, Lightbulb, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const content = {
  intro: "In Ayurveda, digestion is governed by Agni (digestive fire). A strong Agni ensures health, while a weak Agni causes indigestion, acidity, constipation, and liver imbalance.",
  sections: [
    {
      icon: Leaf,
      title: "Herbs & Remedies",
      points: [
        "**Triphala:** For constipation, detox.",
        "**Ajwain:** Improves appetite, relieves gas.",
        "**Jeera:** Boosts Agni, reduces acidity.",
        "**Hing:** Relieves bloating & cramps.",
        "**Kutki:** Liver detox & support.",
      ]
    },
    {
      icon: Pill,
      title: "Ayurvedic Formulations",
      points: [
        "**Avipattikar Churna:** For acidity & gastritis.",
        "**Hingvastak Churna:** For indigestion & gas.",
        "**Arogyavardhini Vati:** Liver tonic & metabolism support.",
        "**Dashamoola:** Corrects Vata-related gut issues.",
      ]
    },
    {
      icon: Wheat,
      title: "Diet Guidelines",
      points: [
        "**Eat warm, fresh food:** Avoid cold & processed meals.",
        "**Use digestive spices:** ginger, cumin, black pepper.",
        "**Drink warm water & herbal teas.**",
        "**Avoid overeating & irregular meals.**",
      ]
    },
    {
      icon: Bike,
      title: "Lifestyle Tips",
      points: [
        "**Eat at regular times.**",
        "**Practice light yoga:** Vajrasana, Pawanmuktasana.",
        "**Do pranayama:** Kapalbhati, Anulom Vilom.",
        "**Avoid lying down right after meals.**",
      ]
    }
  ],
  goldenRemedy: {
    title: "Golden Remedy",
    description: "**Triphala powder at night** (with warm water/milk) – improves digestion & detoxifies naturally."
  }
};

export default function DigestiveHealthPage() {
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
            <UtensilsCrossed className="h-8 w-8 text-primary" />
            <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
              Digestive Health
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-3xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-headline">Ayurvedic Guidance for Digestion</h2>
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
                <CardTitle className="font-headline">Buy the Digestive Health Kit</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-48 h-48 flex-shrink-0">
                    <Image src="https://picsum.photos/200/200" alt="Digestive Health Kit" fill className="object-cover rounded-lg" data-ai-hint="wellness kit product" />
                </div>
                <div>
                    <CardDescription className="mb-4">
                        This kit includes Avipattikar Churna, Hingvastak Churna, and Triphala to support healthy digestion and relieve common issues.
                    </CardDescription>
                    <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold">₹849</p>
                        <Button><ShoppingCart className="mr-2 h-4 w-4" /> Buy Now</Button>
                    </div>
                </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-orange-100 border-green-300">
            <CardHeader className="flex-row items-center gap-4">
              <div className="p-3 bg-green-200/50 rounded-full">
                <Lightbulb className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <CardTitle className="font-headline text-green-800">{content.goldenRemedy.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-green-900" dangerouslySetInnerHTML={{ __html: content.goldenRemedy.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
