
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Bone, Leaf, Droplets, Pill, Wheat, Bike, Lightbulb, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const content = {
  intro: "In Ayurveda, bone and joint health is governed by Vata dosha and Asthi Dhatu (bone tissue). Imbalances can lead to conditions like arthritis, joint pain, and osteoporosis. The focus is on nourishing the tissues and pacifying Vata.",
  sections: [
    {
      icon: Leaf,
      title: "Herbs & Remedies",
      points: [
        "**Shallaki (Boswellia):** Natural anti-inflammatory, reduces joint pain and stiffness.",
        "**Guggulu:** Purifying herb that reduces inflammation and supports joint health.",
        "**Ashwagandha:** Strengthens muscles and bones, reduces stress-related pain.",
        "**Nirgundi:** Effective in reducing swelling and pain in joints.",
        "**Hadjod:** Accelerates bone healing and strengthens bone density.",
      ]
    },
    {
        icon: Droplets,
        title: "Oils & External Therapies",
        points: [
          "**Mahanarayan Oil:** Classic massage oil for relieving arthritic pain and muscle stiffness.",
          "**Dhanwantaram Oil:** Nourishes muscles and nerves, excellent for Vata-related pain.",
          "**Janu Basti:** A localized treatment where warm medicated oil is held over the knee joint.",
          "**Potli Massage:** Warm poultice with herbs to reduce pain and inflammation.",
        ]
    },
    {
      icon: Pill,
      title: "Ayurvedic Formulations",
      points: [
        "**Yograj Guggulu:** Widely used for all types of joint pain and arthritis.",
        "**Maharasnadi Kwath:** A decoction effective for pain, stiffness, and inflammation.",
        "**Lakshadi Guggul:** Helps in healing fractures and strengthening bones.",
        "**Praval Pishti:** A rich source of natural calcium for bone density.",
      ]
    },
    {
      icon: Wheat,
      title: "Diet Guidelines",
      points: [
        "**Include calcium-rich foods:** Sesame seeds, dairy products, ragi.",
        "**Favor warm, nourishing foods:** Soups, stews, and cooked vegetables.",
        "**Use healthy fats:** Ghee and sesame oil lubricate the joints.",
        "**Avoid cold, dry, and processed foods** that can aggravate Vata.",
      ]
    },
    {
      icon: Bike,
      title: "Lifestyle & Yoga",
      points: [
        "**Practice gentle yoga:** Pawanmuktasana, Trikonasana, and gentle stretches.",
        "**Maintain a regular routine** to balance Vata dosha.",
        "**Ensure adequate sun exposure** for Vitamin D, which is crucial for calcium absorption.",
        "**Avoid excessive strain** on joints and practice mindful movement.",
      ]
    }
  ],
  goldenRemedy: {
    title: "Golden Remedy",
    description: "**Turmeric Milk (Golden Milk):** Drink a glass of warm milk with a pinch of turmeric and ginger powder at bedtime. It's a potent anti-inflammatory drink that lubricates joints and promotes healing."
  }
};

export default function BonesJointsPage() {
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
            <Bone className="h-8 w-8 text-primary" />
            <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
              Bones, Joints & Muscles
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-3xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-headline">Ayurvedic Care for Your Foundation</h2>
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
                <CardTitle className="font-headline">Buy the Joint Wellness Kit</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-48 h-48 flex-shrink-0">
                    <Image src="https://picsum.photos/200/200" alt="Joint Wellness Kit" fill className="object-cover rounded-lg" data-ai-hint="wellness kit product" />
                </div>
                <div>
                    <CardDescription className="mb-4">
                        A curated kit with Mahanarayan Oil, Yograj Guggulu, and Hadjod capsules to support joint mobility and reduce stiffness.
                    </CardDescription>
                    <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold">₹1199</p>
                        <Button><ShoppingCart className="mr-2 h-4 w-4" /> Buy Now</Button>
                    </div>
                </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-orange-100 border-blue-300">
            <CardHeader className="flex-row items-center gap-4">
              <div className="p-3 bg-blue-200/50 rounded-full">
                <Lightbulb className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <CardTitle className="font-headline text-blue-800">{content.goldenRemedy.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-blue-900" dangerouslySetInnerHTML={{ __html: content.goldenRemedy.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
