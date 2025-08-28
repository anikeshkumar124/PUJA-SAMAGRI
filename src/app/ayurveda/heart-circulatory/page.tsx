
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';

export default function HeartCirculatoryPage() {
  const categoryId = "heart-circulatory";
  const title = "Heart & Circulatory System";
  const intro = {
    yogi: "The Hridaya beats in rhythm when mind is light, breath is smooth, and food simple.",
  };

  const guidance = (
    <>
      <h3 className="font-headline text-2xl font-bold mb-4">Ayurvedic Guidance</h3>
      <p className="mb-6 text-muted-foreground">The heart (Hridaya) is the seat of Ojas, our vital essence. Ayurveda strengthens the heart by balancing Vata (which governs rhythm), Pitta (circulation), and Kapha (stability). A holistic approach involving diet, herbs, and lifestyle is key.</p>
      
      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">1. Key Herbs</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Arjuna Bark:</strong> The best heart tonic, it helps maintain healthy cholesterol & blood pressure.</li>
            <li><strong>Garlic:</strong> Known to clear blockages and lower cholesterol.</li>
            <li><strong>Pushkarmool:</strong> Improves oxygen supply to the heart.</li>
            <li><strong>Ashwagandha:</strong> Strengthens heart muscles and reduces stress.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">2. Ayurvedic Formulations</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Arjunarishta:</strong> A liquid tonic for blood pressure, cholesterol, and cardiac weakness.</li>
            <li><strong>Hridayarnava Rasa:</strong> A classic herbo-mineral formulation for heart health.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">3. Diet & Lifestyle</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Eat pomegranate, walnuts, and green leafy vegetables.</li>
            <li>Avoid excess salt, fried food, and stress.</li>
            <li>Practice Yoga: Setu Bandhasana (Bridge Pose), Bhujangasana (Cobra Pose), and Anulom Vilom (Alternate Nostril Breathing) are beneficial.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">4. Golden Remedy</h4>
          <p className="text-muted-foreground">Boil <strong>Arjuna bark</strong> in milk and drink it daily. This simple preparation is a powerful tonic for heart strength.</p>
        </div>
      </div>
    </>
  );

  const routine = {
    morning: "Take a 30-minute walk. Have Arjuna supplements after breakfast.",
    afternoon: "Have a light, low-salt lunch. Include garlic in your meal.",
    evening: "Practice 10 minutes of meditation. Avoid heavy meals."
  };

  const kits = ayurvedaKits['heart-circulatory'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}
