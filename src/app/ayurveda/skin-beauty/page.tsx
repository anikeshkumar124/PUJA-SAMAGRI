
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Flower2, Leaf, Droplets, Pill, Wheat, Bike, Lightbulb, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const content = {
  intro: "In Ayurveda, skin reflects the purity of Rakta (blood) and balance of Pitta Dosha. Excess heat, toxins, or poor digestion lead to acne, rashes, and dullness. True beauty arises from inner balance and outer care.",
  sections: [
    {
      icon: Leaf,
      title: "Herbs & Remedies",
      points: [
        "**Neem:** Cleanses blood, treats acne & infections.",
        "**Manjistha:** Purifies blood, gives natural glow.",
        "**Turmeric (Haridra):** Reduces inflammation, brightens skin.",
        "**Aloe Vera:** Cools skin, heals burns & rashes.",
        "**Sandalwood:** Soothes redness, improves complexion.",
      ]
    },
    {
      icon: Droplets,
      title: "Oils & External Care",
      points: [
        "**Kumkumadi Taila:** Classic oil for glowing skin, pigmentation.",
        "**Coconut oil:** Cooling for Pitta-type skin.",
        "**Aloe-Turmeric paste:** For acne & scars.",
        "**Ubtan (Herbal scrub):** Sandalwood + Gram flour + Turmeric.",
      ]
    },
    {
      icon: Pill,
      title: "Ayurvedic Formulations",
      points: [
        "**Khadirarishta:** Blood purifier for acne & eczema.",
        "**Sarivadi Vati:** Skin detox & cooling.",
        "**Gandhak Rasayan:** For chronic skin issues.",
      ]
    },
    {
      icon: Wheat,
      title: "Diet & Lifestyle",
      points: [
        "**Favor bitter & sweet foods** (like gourds, pomegranate, ghee).",
        "**Avoid spicy, oily, fermented foods.**",
        "**Regular sleep & stress-free mind** = glowing skin.",
        "**Yoga:** Surya Namaskar, Matsyasana for circulation.",
      ]
    }
  ],
  goldenRemedy: {
    title: "Golden Remedy",
    description: "**Drink Neem & Turmeric water daily** (tiny pinch of turmeric + neem leaf decoction) for clear skin & detox."
  }
};

export default function SkinBeautyPage() {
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
            <Flower2 className="h-8 w-8 text-primary" />
            <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
              Skin & Beauty
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-3xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-headline">Ayurvedic Wisdom for Radiant Skin</h2>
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
                <CardTitle className="font-headline">Buy the Radiant Skin Kit</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-48 h-48 flex-shrink-0">
                    <Image src="https://picsum.photos/200/200" alt="Radiant Skin Kit" fill className="object-cover rounded-lg" data-ai-hint="wellness kit product" />
                </div>
                <div>
                    <CardDescription className="mb-4">
                        Achieve a natural glow with this kit containing Kumkumadi Tailam, Neem capsules, and a traditional Ubtan mix.
                    </CardDescription>
                    <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold">₹1899</p>
                        <Button><ShoppingCart className="mr-2 h-4 w-4" /> Buy Now</Button>
                    </div>
                </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-50 to-orange-100 border-pink-300">
            <CardHeader className="flex-row items-center gap-4">
              <div className="p-3 bg-pink-200/50 rounded-full">
                <Lightbulb className="h-8 w-8 text-pink-600" />
              </div>
              <div>
                <CardTitle className="font-headline text-pink-800">{content.goldenRemedy.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-pink-900" dangerouslySetInnerHTML={{ __html: content.goldenRemedy.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
