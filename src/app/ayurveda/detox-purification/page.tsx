
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';

export default function DetoxPurificationPage() {
  const categoryId = "detox-purification";
  const title = "Detox & Purification";
  const intro = {
    yogi: "First kindle Agni, then lighten Ama. Purify with kindness, not force.",
  };
  
  const guidance = (
    <>
      <h3 className="font-headline text-2xl font-bold mb-4">Ayurvedic Guidance</h3>
      <p className="mb-6 text-muted-foreground">Toxins (Ama) are the root cause of many diseases as they weaken all bodily tissues. Ayurveda cleanses the body through Shodhana (purification) therapies like Panchakarma and specific herbs, restoring balance and health.</p>
      
      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">1. Key Herbs</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Triphala:</strong> Provides a daily, mild detox for the digestive system.</li>
            <li><strong>Neem:</strong> A powerful herb that purifies the blood.</li>
            <li><strong>Kutki:</strong> Specifically cleanses and protects the liver.</li>
            <li><strong>Manjistha:</strong> Another excellent herb for blood detoxification.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">2. Panchakarma Therapies (Shodhana)</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Vamana:</strong> Therapeutic vomiting for Kapha excess.</li>
            <li><strong>Virechana:</strong> Herbal purgation for Pitta disorders.</li>
            <li><strong>Basti:</strong> Medicated enema for Vata disorders.</li>
            <li><strong>Nasya:</strong> Oil therapy for the head and sinuses.</li>
            <li><strong>Raktamokshana:</strong> Bloodletting for skin and blood disorders. (Done by experts only)</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">3. Diet & Lifestyle</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Eat light meals like Khichdi. Drink warm water and herbal teas.</li>
            <li>Avoid processed food, alcohol, and excess oily meals.</li>
            <li>Gentle fasting and yoga twists can help the body detox naturally.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">4. Golden Remedy</h4>
          <p className="text-muted-foreground">Take <strong>Triphala powder</strong> with warm water at night for daily, gentle cleansing of the digestive tract and removal of Ama.</p>
        </div>
      </div>
    </>
  );

  const routine = {
    morning: "Start with warm lemon water. Practice yoga with twisting postures.",
    noon: "Eat a simple meal like khichdi or vegetable soup.",
    evening: "Eat an early, light dinner. Take Triphala before bed."
  };

  const kits = ayurvedaKits['detox-purification'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}
