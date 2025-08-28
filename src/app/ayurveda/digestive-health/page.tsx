
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';

export default function DigestiveHealthPage() {
  const categoryId = "digestive-health";
  const title = "Digestive Health";
  const intro = {
    yogi: "In Ayurveda, digestion is governed by Agni (digestive fire). A strong Agni ensures health, while a weak Agni causes indigestion, acidity, constipation, and liver imbalance.",
  };

  const guidance = (
    <>
      <h3 className="font-headline text-2xl font-bold mb-4">Ayurvedic Guidance</h3>
      <p className="mb-6 text-muted-foreground">A strong digestive fire (Agni) is the cornerstone of good health. When Agni is balanced, the body efficiently absorbs nutrients and eliminates waste, leading to vitality and clarity. An imbalance can cause a build-up of toxins (Ama), leading to various ailments.</p>

      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">1. Key Herbs & Remedies</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Triphala (Amla, Haritaki, Bibhitaki):</strong> Balances digestion, relieves constipation, detoxifies.</li>
            <li><strong>Ajwain (Carom seeds):</strong> Improves appetite, relieves bloating & indigestion.</li>
            <li><strong>Jeera (Cumin seeds):</strong> Enhances digestive fire (Agni), reduces acidity.</li>
            <li><strong>Hing (Asafoetida):</strong> Relieves gas, cramps, bloating.</li>
            <li><strong>Kutki (Picrorhiza kurroa):</strong> Supports liver detox, helps with jaundice & sluggish digestion.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">2. Ayurvedic Formulations</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Avipattikar Churna:</strong> For acidity, hyperacidity, gastritis.</li>
            <li><strong>Hingvastak Churna:</strong> For indigestion, gas, abdominal pain.</li>
            <li><strong>Arogyavardhini Vati:</strong> Supports liver function, balances metabolism.</li>
            <li><strong>Dashamoola:</strong> Corrects Vata imbalance causing constipation & bloating.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">3. Diet Guidelines (Ahara)</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Eat warm, freshly cooked meals – avoid cold & processed food.</li>
            <li>Favor spices like ginger, cumin, black pepper to boost Agni (digestive fire).</li>
            <li>Drink warm water or herbal teas (ginger tea, cumin-coriander-fennel tea).</li>
            <li>Avoid overeating, irregular meals, and excessive oily/fast food.</li>
          </ul>
        </div>
         <div>
          <h4 className="font-headline text-xl font-semibold mb-2">4. Lifestyle (Vihara)</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Eat at fixed times daily.</li>
            <li>Do light yoga (Pawanmuktasana, Vajrasana after meals, Surya Namaskar).</li>
            <li>Avoid lying down immediately after food.</li>
            <li>Practice deep breathing (Kapalbhati, Anulom Vilom) for gut balance.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">5. Golden Remedy</h4>
          <p className="text-muted-foreground">Take <strong>Triphala</strong> at night (1 tsp powder with warm water or milk) – it keeps digestion smooth, detoxifies the gut, and prevents acidity & constipation.</p>
        </div>
      </div>
    </>
  );

  const routine = {
    morning: "Start with a glass of warm water. Take any morning supplements after a light breakfast.",
    noon: "Have your largest meal. Chew food properly. Sit in Vajrasana for 5-10 minutes after eating.",
    evening: "Eat a light dinner at least 2-3 hours before bed. Take Triphala before sleeping."
  };

  const kits = ayurvedaKits['digestive-health'] || [];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}
