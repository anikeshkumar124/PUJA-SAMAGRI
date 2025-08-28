
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';

export default function SkinBeautyPage() {
  const categoryId = "skin-beauty";
  const title = "Skin & Beauty";
  const intro = {
    yogi: "Skin reflects the song of Rakta (blood) and the coolness of Pitta. Purify within, anoint without.",
  };

  const guidance = (
    <>
      <h3 className="font-headline text-2xl font-bold mb-4">Ayurvedic Guidance</h3>
      <p className="mb-6 text-muted-foreground">In Ayurveda, the skin (Twak) reflects the purity of Rakta (blood) and the balance of Pitta Dosha. Excess heat, toxins (Ama), or poor digestion can lead to acne, rashes, and dullness. True beauty arises from inner balance combined with outer care.</p>
      
      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">1. Herbs & Remedies</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Neem:</strong> Cleanses blood, treats acne & infections.</li>
            <li><strong>Manjistha:</strong> Purifies blood, gives a natural glow.</li>
            <li><strong>Turmeric (Haridra):</strong> Reduces inflammation, brightens skin.</li>
            <li><strong>Aloe Vera:</strong> Cools the skin, heals burns & rashes.</li>
            <li><strong>Sandalwood:</strong> Soothes redness, improves complexion.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">2. Oils & External Care</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Kumkumadi Taila:</strong> Classic oil for glowing skin and reducing pigmentation.</li>
            <li><strong>Coconut oil:</strong> Cooling and soothing for Pitta-type skin.</li>
            <li><strong>Aloe-Turmeric paste:</strong> A simple home remedy for acne & scars.</li>
            <li><strong>Ubtan (Herbal scrub):</strong> A paste of Sandalwood, Gram flour & Turmeric for exfoliation.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">3. Ayurvedic Formulations</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Khadirarishta:</strong> A blood purifier for acne & eczema.</li>
            <li><strong>Sarivadi Vati:</strong> Supports skin detox and cooling.</li>
            <li><strong>Gandhak Rasayan:</strong> Used for chronic skin issues.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">4. Diet & Lifestyle</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Favor bitter & sweet foods (like gourds, pomegranate, ghee).</li>
            <li>Avoid spicy, oily, and fermented foods that increase Pitta.</li>
            <li>Regular sleep and a stress-free mind are essential for glowing skin.</li>
            <li>Practice Yoga: Surya Namaskar and Matsyasana improve blood circulation.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">5. Golden Remedy</h4>
          <p className="text-muted-foreground">Drink <strong>Neem & Turmeric water</strong> daily (a tiny pinch of turmeric + a few drops of neem leaf decoction) for clear skin & internal detox.</p>
        </div>
      </div>
    </>
  );

  const routine = {
    morning: "Start with aloe vera juice. Apply a light moisturizer.",
    evening: "Cleanse face with a gentle cleanser. Apply Kumkumadi Tailam before bed.",
    weekly: "Use a herbal Ubtan face mask once or twice a week."
  };

  const kits = ayurvedaKits['skin-beauty'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}
