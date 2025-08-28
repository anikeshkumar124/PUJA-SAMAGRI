
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, BrainCircuit, Leaf, Droplets, Sprout, Wheat, Wind, Lightbulb, Zap, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const content = {
  intro: "Ancient Ayurveda offers time-tested herbs, oils, tonics, and practices to strengthen the brain, memory, and mental clarity. These remedies nourish Majja Dhatu (nervous tissue) and balance Vata-Pitta in the mind.",
  sections: [
    {
      icon: Leaf,
      title: "Medhya Rasayanas (Memory & Intellect Boosting Herbs)",
      points: [
        "**Brahmi (Bacopa monnieri):** Improves concentration, calms anxiety, sharpens intellect.",
        "**Shankhpushpi:** Relieves mental fatigue, supports sleep, enhances learning.",
        "**Gotu Kola (Mandukaparni):** Improves brain circulation, aids meditation & spiritual clarity.",
        "**Yashtimadhu (Licorice):** Strengthens nerves, balances Pitta, improves recall.",
      ]
    },
    {
      icon: Droplets,
      title: "Oils & Therapies (Nasya & Massage)",
      points: [
        "**Nasya Therapy:** Use Anu Taila / Shadbindu Taila as nasal drops for memory & clarity.",
        "**Shirodhara:** Warm oil poured on the forehead to calm stress & improve focus.",
        "**Head Massage:** With Brahmi oil or Amla oil for sleep and brain nourishment.",
      ]
    },
    {
      icon: Sprout,
      title: "Rasayana Tonics (Rejuvenators)",
      points: [
        "**Chyawanprash:** Daily tonic for vitality & mental clarity.",
        "**Ashwagandha:** Strengthens nerves, reduces stress, boosts focus.",
        "**Jyotishmati:** Known as “the intellect tree” – sharpens memory.",
        "**Kapikacchu (Mucuna):** Supports dopamine levels & brain health.",
      ]
    },
    {
      icon: Wheat,
      title: "Diet for the Brain",
      points: [
        "**Soaked almonds & walnuts:** Daily brain tonics.",
        "**Cow’s ghee:** Enhances memory & nourishes nerves.",
        "**Milk with Brahmi / Ashwagandha:** Strengthens the nervous system.",
        "**Fruits like grapes, figs, pomegranate:** Improve circulation & focus.",
      ]
    },
    {
      icon: Wind,
      title: "Lifestyle & Yoga",
      points: [
        "**Pranayama:** Anulom Vilom, Bhramari, Kapalabhati for calmness & focus.",
        "**Meditation:** Improves concentration & emotional balance.",
        "**Sleep:** Maintain regular, deep sleep for mental rejuvenation.",
      ]
    }
  ],
  goldenRemedy: {
    title: "Golden Remedy (Master Formula)",
    description: "**Brahmi Ghrita** – Ghee infused with Brahmi, Shankhpushpi & other herbs. Take 1–2 teaspoons with warm milk daily to improve memory, focus & meditation power."
  }
};

export default function MindConsciousnessPage() {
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
            <BrainCircuit className="h-8 w-8 text-primary" />
            <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
              Mind & Consciousness
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-3xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-headline">Ayurvedic Wisdom for Mental Clarity</h2>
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
                <CardTitle className="font-headline">Buy the Mental Clarity Kit</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-48 h-48 flex-shrink-0">
                    <Image src="https://picsum.photos/200/200" alt="Mental Clarity Kit" fill className="object-cover rounded-lg" data-ai-hint="wellness kit product" />
                </div>
                <div>
                    <CardDescription className="mb-4">
                        Enhance focus and calm your mind with our curated kit containing Brahmi tablets, Shankhpushpi syrup, and Ashwagandha powder.
                    </CardDescription>
                    <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold">₹1299</p>
                        <Button><ShoppingCart className="mr-2 h-4 w-4" /> Buy Now</Button>
                    </div>
                </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-50 to-orange-100 border-amber-300">
            <CardHeader className="flex-row items-center gap-4">
              <div className="p-3 bg-amber-200/50 rounded-full">
                <Lightbulb className="h-8 w-8 text-amber-600" />
              </div>
              <div>
                <CardTitle className="font-headline text-amber-800">{content.goldenRemedy.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-amber-900" dangerouslySetInnerHTML={{ __html: content.goldenRemedy.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
