
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Flower2, Leaf, Pill, Sprout, Sun } from 'lucide-react';

export default function SkinBeautyPage() {
  const categoryId = "skin-beauty";
  const title = "Skin & Beauty";
  const icon = Flower2;
  const intro = {
    yogi: "Skin reflects the song of Rakta (blood) and the coolness of Pitta. Purify within, anoint without.",
  };

  const guidance = (
    <div className="space-y-6">
      <p className="mb-6 text-muted-foreground">In Ayurveda, the skin (Twak) reflects the purity of Rakta (blood) and the balance of Pitta Dosha. Excess heat, toxins (Ama), or poor digestion can lead to acne, rashes, and dullness. True beauty arises from inner balance combined with outer care.</p>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Leaf className="text-green-600"/>Herbs & Remedies</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Neem:</strong> Cleanses blood, treats acne & infections.</li>
            <li><strong>Manjistha:</strong> Purifies blood, gives a natural glow.</li>
            <li><strong>Turmeric (Haridra):</strong> Reduces inflammation, brightens skin.</li>
            <li><strong>Aloe Vera:</strong> Cools the skin, heals burns & rashes.</li>
            <li><strong>Sandalwood:</strong> Soothes redness, improves complexion.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sprout className="text-orange-600"/>Oils & External Care</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Kumkumadi Taila:</strong> Classic oil for glowing skin and reducing pigmentation.</li>
            <li><strong>Coconut oil:</strong> Cooling and soothing for Pitta-type skin.</li>
            <li><strong>Aloe-Turmeric paste:</strong> A simple home remedy for acne & scars.</li>
            <li><strong>Ubtan (Herbal scrub):</strong> A paste of Sandalwood, Gram flour & Turmeric for exfoliation.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Pill className="text-blue-600"/>Ayurvedic Formulations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Khadirarishta:</strong> A blood purifier for acne & eczema.</li>
            <li><strong>Sarivadi Vati:</strong> Supports skin detox and cooling.</li>
            <li><strong>Gandhak Rasayan:</strong> Used for chronic skin issues.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Diet & Lifestyle</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Favor bitter & sweet foods (like gourds, pomegranate, ghee).</li>
            <li>Avoid spicy, oily, and fermented foods that increase Pitta.</li>
            <li>Regular sleep and a stress-free mind are essential for glowing skin.</li>
            <li>Practice Yoga: Surya Namaskar and Matsyasana improve blood circulation.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Alert className="border-amber-400 bg-amber-50">
        <Sun className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800">Golden Remedy</AlertTitle>
        <AlertDescription className="text-amber-700">
          Drink <strong>Neem & Turmeric water</strong> daily (a tiny pinch of turmeric + a few drops of neem leaf decoction) for clear skin & internal detox.
        </AlertDescription>
      </Alert>
    </div>
  );

  const routine = {
    morning: "Start with aloe vera juice. Apply a light moisturizer.",
    evening: "Cleanse face with a gentle cleanser.",
    night: "Apply Kumkumadi Tailam before bed. Use a herbal Ubtan face mask once or twice a week."
  };

  const kits = ayurvedaKits['skin-beauty'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} icon={icon} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}

