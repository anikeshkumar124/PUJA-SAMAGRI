
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Heart, Leaf, Pill, Sun } from 'lucide-react';

export default function HeartCirculatoryPage() {
  const categoryId = "heart-circulatory";
  const title = "Heart & Circulatory System";
  const icon = Heart;
  const intro = {
    yogi: "The Hridaya beats in rhythm when mind is light, breath is smooth, and food simple.",
  };

  const guidance = (
    <div className="space-y-6">
      <p className="mb-6 text-muted-foreground">The heart (Hridaya) is the seat of Ojas, our vital essence. Ayurveda strengthens the heart by balancing Vata (which governs rhythm), Pitta (circulation), and Kapha (stability). A holistic approach involving diet, herbs, and lifestyle is key.</p>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Leaf className="text-green-600"/>Key Herbs</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Arjuna Bark:</strong> The best heart tonic, it helps maintain healthy cholesterol & blood pressure.</li>
            <li><strong>Garlic:</strong> Known to clear blockages and lower cholesterol.</li>
            <li><strong>Pushkarmool:</strong> Improves oxygen supply to the heart.</li>
            <li><strong>Ashwagandha:</strong> Strengthens heart muscles and reduces stress.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Pill className="text-blue-600"/>Ayurvedic Formulations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Arjunarishta:</strong> A liquid tonic for blood pressure, cholesterol, and cardiac weakness.</li>
            <li><strong>Hridayarnava Rasa:</strong> A classic herbo-mineral formulation for heart health.</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Diet & Lifestyle</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Eat pomegranate, walnuts, and green leafy vegetables.</li>
            <li>Avoid excess salt, fried food, and stress.</li>
            <li>Practice Yoga: Setu Bandhasana (Bridge Pose), Bhujangasana (Cobra Pose), and Anulom Vilom (Alternate Nostril Breathing) are beneficial.</li>
          </ul>
        </CardContent>
      </Card>

      <Alert className="border-amber-400 bg-amber-50">
        <Sun className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800">Golden Remedy</AlertTitle>
        <AlertDescription className="text-amber-700">
          Boil <strong>Arjuna bark</strong> in milk and drink it daily. This simple preparation is a powerful tonic for heart strength.
        </AlertDescription>
      </Alert>
    </div>
  );

  const routine = {
    morning: "Take a 30-minute walk. Have Arjuna supplements after breakfast.",
    evening: "Practice 10 minutes of meditation. Avoid heavy meals.",
    night: "Have a light, low-salt dinner. Include garlic in your meal."
  };

  const kits = ayurvedaKits['heart-circulatory'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} icon={icon} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}

