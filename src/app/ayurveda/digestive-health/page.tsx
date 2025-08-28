
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { UtensilsCrossed, Leaf, Pill, Sun } from 'lucide-react';

export default function DigestiveHealthPage() {
  const categoryId = "digestive-health";
  const title = "Digestive Health";
  const icon = UtensilsCrossed;
  const intro = {
    yogi: "In Ayurveda, digestion is governed by Agni (digestive fire). A strong Agni ensures health, while a weak Agni causes indigestion, acidity, constipation, and liver imbalance.",
  };

  const guidance = (
    <div className="space-y-6">
      <p className="text-muted-foreground">A strong digestive fire (Agni) is the cornerstone of good health. When Agni is balanced, the body efficiently absorbs nutrients and eliminates waste, leading to vitality and clarity. An imbalance can cause a build-up of toxins (Ama), leading to various ailments.</p>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Leaf className="text-green-600"/>Key Herbs & Remedies</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Triphala (Amla, Haritaki, Bibhitaki):</strong> Balances digestion, relieves constipation, detoxifies.</li>
            <li><strong>Ajwain (Carom seeds):</strong> Improves appetite, relieves bloating & indigestion.</li>
            <li><strong>Jeera (Cumin seeds):</strong> Enhances digestive fire (Agni), reduces acidity.</li>
            <li><strong>Hing (Asafoetida):</strong> Relieves gas, cramps, bloating.</li>
            <li><strong>Kutki (Picrorhiza kurroa):</strong> Supports liver detox, helps with jaundice & sluggish digestion.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Pill className="text-blue-600"/>Ayurvedic Formulations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Avipattikar Churna:</strong> For acidity, hyperacidity, gastritis.</li>
            <li><strong>Hingvastak Churna:</strong> For indigestion, gas, abdominal pain.</li>
            <li><strong>Arogyavardhini Vati:</strong> Supports liver function, balances metabolism.</li>
            <li><strong>Dashamoola:</strong> Corrects Vata imbalance causing constipation & bloating.</li>
          </ul>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Diet Guidelines (Ahara)</CardTitle></CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Eat warm, freshly cooked meals – avoid cold & processed food.</li>
              <li>Favor spices like ginger, cumin, black pepper to boost Agni (digestive fire).</li>
              <li>Drink warm water or herbal teas (ginger tea, cumin-coriander-fennel tea).</li>
              <li>Avoid overeating, irregular meals, and excessive oily/fast food.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Lifestyle (Vihara)</CardTitle></CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Eat at fixed times daily.</li>
              <li>Do light yoga (Pawanmuktasana, Vajrasana after meals, Surya Namaskar).</li>
              <li>Avoid lying down immediately after food.</li>
              <li>Practice deep breathing (Kapalbhati, Anulom Vilom) for gut balance.</li>
            </ul>
          </CardContent>
        </Card>
      </div>

       <Alert className="border-amber-400 bg-amber-50">
          <Sun className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-800">Golden Remedy</AlertTitle>
          <AlertDescription className="text-amber-700">
            Take <strong>Triphala</strong> at night (1 tsp powder with warm water or milk) – it keeps digestion smooth, detoxifies the gut, and prevents acidity & constipation.
          </AlertDescription>
        </Alert>
    </div>
  );

  const routine = {
    morning: "Start with a glass of warm water. Take any morning supplements after a light breakfast.",
    evening: "Eat a light dinner at least 2-3 hours before bed.",
    night: "Sit in Vajrasana for 5-10 minutes after eating. Take Triphala before sleeping."
  };

  const kits = ayurvedaKits['digestive-health'] || [];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} icon={icon} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}

