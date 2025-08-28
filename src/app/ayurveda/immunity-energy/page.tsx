
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';

export default function ImmunityEnergyPage() {
  const categoryId = "immunity-energy";
  const title = "Immunity & Energy";
  const intro = {
    yogi: "Guard Ojas, the subtle radiance. It is built slowly, destroyed quickly.",
  };
  
  const guidance = (
     <>
      <h3 className="font-headline text-2xl font-bold mb-4">Ayurvedic Guidance</h3>
      <p className="mb-6 text-muted-foreground">Immunity is governed by Ojas, the subtle essence of all bodily tissues. A strong Ojas means robust health and energy. Rasayana therapy in Ayurveda focuses on building long-lasting strength and resistance to disease.</p>
      
      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">1. Key Herbs</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Giloy:</strong> Considered the ultimate immunity booster in Ayurveda.</li>
            <li><strong>Amla:</strong> A rich source of Vitamin C and a powerful rejuvenator.</li>
            <li><strong>Tulsi:</strong> Protects the body from various infections.</li>
            <li><strong>Guduchi:</strong> Improves energy and enhances the body's resistance.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">2. Ayurvedic Formulations</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Chyawanprash:</strong> A daily tonic to boost immunity and energy.</li>
            <li><strong>Brahma Rasayana:</strong> Promotes energy and longevity.</li>
            <li><strong>Amritarishta:</strong> Strengthens the body against fevers and infections.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">3. Diet & Lifestyle</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Eat fresh seasonal fruits, warm meals, and include ghee in your diet.</li>
            <li>Avoid overexertion and late nights to preserve Ojas.</li>
            <li>Practice Yoga: Surya Namaskar and Pranayama are excellent for boosting vitality.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">4. Golden Remedy</h4>
          <p className="text-muted-foreground">Take 1 spoon of <strong>Chyawanprash</strong> with warm milk every morning. This is a time-tested formula for building immunity and maintaining energy throughout the day.</p>
        </div>
      </div>
    </>
  );

  const routine = {
    morning: "Take 1 spoon of Chyawanprash with warm milk. Practice Surya Namaskar.",
    noon: "Have a wholesome lunch. Sip on warm water.",
    evening: "Eat a light dinner. Avoid strenuous activity before bed."
  };

  const kits = ayurvedaKits['immunity-energy'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}
