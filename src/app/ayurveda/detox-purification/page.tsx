
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Droplets, Leaf, Pill, Sprout, Sun } from 'lucide-react';

export default function DetoxPurificationPage() {
  const categoryId = "detox-purification";
  const title = "Detox & Purification";
  const icon = Droplets;
  const intro = {
    yogi: "First kindle Agni, then lighten Ama. Purify with kindness, not force.",
  };
  
  const guidance = (
    <div className="space-y-6">
      <p className="mb-6 text-muted-foreground">Toxins (Ama) are the root cause of many diseases as they weaken all bodily tissues. Ayurveda cleanses the body through Shodhana (purification) therapies like Panchakarma and specific herbs, restoring balance and health.</p>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Leaf className="text-green-600"/>Key Herbs</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Triphala:</strong> Provides a daily, mild detox for the digestive system.</li>
            <li><strong>Neem:</strong> A powerful herb that purifies the blood.</li>
            <li><strong>Kutki:</strong> Specifically cleanses and protects the liver.</li>
            <li><strong>Manjistha:</strong> Another excellent herb for blood detoxification.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sprout className="text-orange-600"/>Panchakarma Therapies (Shodhana)</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Vamana:</strong> Therapeutic vomiting for Kapha excess.</li>
            <li><strong>Virechana:</strong> Herbal purgation for Pitta disorders.</li>
            <li><strong>Basti:</strong> Medicated enema for Vata disorders.</li>
            <li><strong>Nasya:</strong> Oil therapy for the head and sinuses.</li>
            <li><strong>Raktamokshana:</strong> Bloodletting for skin and blood disorders. (Done by experts only)</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Diet & Lifestyle</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Eat light meals like Khichdi. Drink warm water and herbal teas.</li>
            <li>Avoid processed food, alcohol, and excess oily meals.</li>
            <li>Gentle fasting and yoga twists can help the body detox naturally.</li>
          </ul>
        </CardContent>
      </Card>

      <Alert className="border-amber-400 bg-amber-50">
        <Sun className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800">Golden Remedy</AlertTitle>
        <AlertDescription className="text-amber-700">
          Take <strong>Triphala powder</strong> with warm water at night for daily, gentle cleansing of the digestive tract and removal of Ama.
        </AlertDescription>
      </Alert>
    </div>
  );

  const routine = {
    morning: "Start with warm lemon water. Practice yoga with twisting postures.",
    evening: "Eat an early, light dinner.",
    night: "Take Triphala before bed."
  };

  const kits = ayurvedaKits['detox-purification'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} icon={icon} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}

