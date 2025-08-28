
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Shield, Leaf, Pill, Sun } from 'lucide-react';

export default function ImmunityEnergyPage() {
  const categoryId = "immunity-energy";
  const title = "Immunity & Energy";
  const icon = Shield;
  const intro = {
    yogi: "Guard Ojas, the subtle radiance. It is built slowly, destroyed quickly.",
  };
  
  const guidance = (
    <div className="space-y-6">
      <p className="mb-6 text-muted-foreground">Immunity is governed by Ojas, the subtle essence of all bodily tissues. A strong Ojas means robust health and energy. Rasayana therapy in Ayurveda focuses on building long-lasting strength and resistance to disease.</p>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Leaf className="text-green-600"/>Key Herbs</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Giloy:</strong> Considered the ultimate immunity booster in Ayurveda.</li>
            <li><strong>Amla:</strong> A rich source of Vitamin C and a powerful rejuvenator.</li>
            <li><strong>Tulsi:</strong> Protects the body from various infections.</li>
            <li><strong>Guduchi:</strong> Improves energy and enhances the body's resistance.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Pill className="text-blue-600"/>Ayurvedic Formulations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Chyawanprash:</strong> A daily tonic to boost immunity and energy.</li>
            <li><strong>Brahma Rasayana:</strong> Promotes energy and longevity.</li>
            <li><strong>Amritarishta:</strong> Strengthens the body against fevers and infections.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Diet & Lifestyle</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Eat fresh seasonal fruits, warm meals, and include ghee in your diet.</li>
            <li>Avoid overexertion and late nights to preserve Ojas.</li>
            <li>Practice Yoga: Surya Namaskar and Pranayama are excellent for boosting vitality.</li>
          </ul>
        </CardContent>
      </Card>

      <Alert className="border-amber-400 bg-amber-50">
        <Sun className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800">Golden Remedy</AlertTitle>
        <AlertDescription className="text-amber-700">
          Take 1 spoon of <strong>Chyawanprash</strong> with warm milk every morning. This is a time-tested formula for building immunity and maintaining energy throughout the day.
        </AlertDescription>
      </Alert>
    </div>
  );

  const routine = {
    morning: "Take 1 spoon of Chyawanprash with warm milk. Practice Surya Namaskar.",
    evening: "Eat a light dinner.",
    night: "Avoid strenuous activity before bed. Sip on warm water."
  };

  const kits = ayurvedaKits['immunity-energy'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} icon={icon} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}

