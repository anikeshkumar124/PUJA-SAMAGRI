
"use client";

import Link from 'next/link';
import { 
    ArrowLeft, 
    Leaf, 
    BrainCircuit, 
    UtensilsCrossed, 
    Bone, 
    Flower2, 
    User, 
    Wind, 
    Heart, 
    Sprout, 
    Shield, 
    Droplets 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const ayurvedaCategories = [
  {
    icon: BrainCircuit,
    title: 'Mind & Consciousness',
    description: 'Mental clarity, stress relief, sleep, focus, meditation & pranayama.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Digestive Health',
    description: 'Remedies for acidity, indigestion, constipation, liver wellness.',
  },
  {
    icon: Bone,
    title: 'Bones, Joints & Muscles',
    description: 'Arthritis, joint pain, bone strength, mobility & massage oils.',
  },
  {
    icon: Flower2,
    title: 'Skin & Beauty',
    description: 'Natural glow, acne care, rashes, Ayurvedic skincare rituals.',
  },
  {
    icon: User,
    title: 'Hair & Scalp',
    description: 'Hair fall, dandruff, premature greying, nourishing oils & herbs.',
  },
  {
    icon: Wind,
    title: 'Respiratory Health',
    description: 'Cold, cough, asthma, sinus relief with herbs & breathing practices.',
  },
  {
    icon: Heart,
    title: 'Heart & Circulatory System',
    description: 'Heart strength, blood pressure, cholesterol balance, Arjuna remedies.',
  },
  {
    icon: Sprout,
    title: 'Reproductive Health',
    description: 'Men’s vitality, women’s balance (menstrual, PCOS), fertility support.',
  },
  {
    icon: Shield,
    title: 'Immunity & Energy',
    description: 'Seasonal immunity, energy boosters, Rasayana therapy (Chyawanprash, Giloy).',
  },
  {
    icon: Droplets,
    title: 'Detox & Purification',
    description: 'Panchakarma therapies, liver cleansing, natural detox practices.',
  },
];


export default function AyurvedaPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to Home</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Ayurveda & Wellness
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-4xl mx-auto space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-headline">Heal Naturally, Live Spiritually</h2>
              <p className="text-muted-foreground mt-2">
                Explore ancient Ayurvedic wisdom for a balanced and healthy life.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ayurvedaCategories.map((category, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader className="flex-row items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <category.icon className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                                <CardTitle className="font-headline text-lg">{category.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <CardDescription>{category.description}</CardDescription>
                        </CardContent>
                        <div className="p-4 pt-0">
                             <Button className="w-full" disabled>Coming Soon</Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
      </main>
    </div>
  );
}
