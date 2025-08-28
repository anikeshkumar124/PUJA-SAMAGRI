
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Wind, Leaf, Pill, Sprout, Sun } from 'lucide-react';

export default function RespiratoryHealthPage() {
  const categoryId = "respiratory-health";
  const title = "Respiratory Health";
  const icon = Wind;
  const intro = {
    yogi: "Let Prana move like a clear river; melt Kapha gently, steady Vata.",
  };
  
  const guidance = (
    <div className="space-y-6">
      <p className="mb-6 text-muted-foreground">Respiratory health is rooted in strong Prana Vata and clean Kapha channels (Pranavaha Srotas). An imbalance can lead to cough, asthma, sinus issues, and allergies. Ayurveda focuses on clearing toxins (Ama) and strengthening natural immunity.</p>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Leaf className="text-green-600"/>Key Herbs</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Tulsi (Holy Basil):</strong> Helps clear mucus and improves lung function.</li>
            <li><strong>Mulethi (Licorice):</strong> Soothes the throat and reduces cough.</li>
            <li><strong>Vasaka:</strong> A classic herb for asthma and bronchitis.</li>
            <li><strong>Pippali:</strong> Improves lung capacity and rejuvenates respiratory tissues.</li>
            <li><strong>Ginger:</strong> Warms the body and helps clear phlegm.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sprout className="text-orange-600"/>Therapies</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Nasya with Anu Taila:</strong> Lubricates nasal passages and helps prevent sinusitis.</li>
            <li><strong>Steam inhalation:</strong> Using ajwain or tulsi leaves can provide immediate relief.</li>
            <li><strong>Pranayama:</strong> Kapalbhati and Bhastrika are excellent for clearing the lungs.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Pill className="text-blue-600"/>Ayurvedic Formulations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Sitopaladi Churna:</strong> A classic remedy for cough and cold.</li>
            <li><strong>Chyawanprash:</strong> Strengthens the lungs and overall immunity.</li>
            <li><strong>Talisadi Churna:</strong> Used for bronchitis and throat congestion.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Diet & Lifestyle</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Drink warm water and herbal teas (like ginger + tulsi) throughout the day.</li>
            <li>Avoid ice, cold drinks, and heavy dairy products, especially at night.</li>
            <li>Get morning sun exposure for lung strength and Vitamin D.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Alert className="border-amber-400 bg-amber-50">
        <Sun className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800">Golden Remedy</AlertTitle>
        <AlertDescription className="text-amber-700">
          A daily decoction of <strong>Tulsi + Ginger + Honey</strong> every morning boosts immunity and helps clear mucus from the respiratory tract.
        </AlertDescription>
      </Alert>
    </div>
  );

  const routine = {
    morning: "Drink Tulsi-ginger tea. Practice 5-7 minutes of Anulom-Vilom.",
    evening: "Perform steam inhalation if feeling congested.",
    night: "Take Chyawanprash before bed."
  };

  const kits = ayurvedaKits['respiratory-health'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} icon={icon} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}

