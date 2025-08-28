
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, User, Leaf, Droplets, Pill, Wheat, Bike, Lightbulb, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const content = {
  intro: "Hair health depends on Asthi Dhatu (bones) & Majja Dhatu (nervous tissue). Stress, poor diet, and excess heat (Pitta) cause hair fall, greying, and dandruff.",
  sections: [
    {
      icon: Leaf,
      title: "Herbs",
      points: [
        "**Bhringraj:** The “king of hair” – stops hair fall, promotes growth.",
        "**Amla:** Rich in Vitamin C, strengthens roots, prevents greying.",
        "**Brahmi:** Nourishes scalp, relieves stress.",
        "**Neem:** Removes dandruff, clears scalp infections.",
        "**Hibiscus:** Improves thickness & shine.",
      ]
    },
    {
      icon: Droplets,
      title: "Oils & Treatments",
      points: [
        "**Bhringraj Taila:** Stops hair fall, prevents greying.",
        "**Neelibhringadi Oil:** Cooling oil for scalp.",
        "**Coconut oil + Amla powder:** Weekly massage.",
        "**Shirodhara (oil flow on forehead):** Calms stress, prevents hair loss.",
      ]
    },
    {
      icon: Pill,
      title: "Ayurvedic Formulations",
      points: [
        "**Bhringraj Vati:** For hair fall & greying.",
        "**Amalaki Rasayana:** Rejuvenates hair & skin.",
      ]
    },
    {
      icon: Wheat,
      title: "Diet & Lifestyle",
      points: [
        "**Sesame, walnuts, leafy greens, iron-rich foods.**",
        "**Reduce fried & spicy food** (increases Pitta).",
        "**Early sleep to balance hormones.**",
        "**Yoga:** Shirsasana, Sarvangasana improve scalp blood flow.",
      ]
    }
  ],
  goldenRemedy: {
    title: "Golden Remedy",
    description: "**Weekly oil massage with Bhringraj + Amla oil, leave overnight** → prevents greying, thickens hair."
  }
};

export default function HairScalpPage() {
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
            <User className="h-8 w-8 text-primary" />
            <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
              Hair & Scalp
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-3xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-headline">Ayurvedic Secrets for Healthy Hair</h2>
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
                <CardTitle className="font-headline">Buy the Hair Care Kit</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-48 h-48 flex-shrink-0">
                    <Image src="https://picsum.photos/200/200" alt="Hair Care Kit" fill className="object-cover rounded-lg" data-ai-hint="wellness kit product" />
                </div>
                <div>
                    <CardDescription className="mb-4">
                        Nourish your hair with this complete kit, featuring Bhringraj Taila, Amla powder for hair masks, and Bhringraj tablets.
                    </CardDescription>
                    <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold">₹1299</p>
                        <Button><ShoppingCart className="mr-2 h-4 w-4" /> Buy Now</Button>
                    </div>
                </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-50 to-orange-100 border-gray-300">
            <CardHeader className="flex-row items-center gap-4">
              <div className="p-3 bg-gray-200/50 rounded-full">
                <Lightbulb className="h-8 w-8 text-gray-600" />
              </div>
              <div>
                <CardTitle className="font-headline text-gray-800">{content.goldenRemedy.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-900" dangerouslySetInnerHTML={{ __html: content.goldenRemedy.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
