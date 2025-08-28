
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Sprout, Leaf, Pill, Sun } from 'lucide-react';

export default function ReproductiveHealthPage() {
  const categoryId = "reproductive-health";
  const title = "Reproductive Health";
  const icon = Sprout;
  const intro = {
    yogi: "When Shukra and Artava are nourished, joy and creativity flow.",
  };
  
  const guidance = (
    <div className="space-y-6">
      <p className="mb-6 text-muted-foreground">Reproductive vitality depends on the health of Shukra Dhatu (in men) and Artava Dhatu (in women). Stress, poor diet, and toxins can reduce fertility and vitality. Ayurveda aims to nourish these tissues for optimal health.</p>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Leaf className="text-green-600"/>Key Herbs</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Shatavari:</strong> Nourishes the female reproductive system and supports hormonal balance.</li>
            <li><strong>Ashwagandha:</strong> Boosts male vitality and reduces stress.</li>
            <li><strong>Safed Musli:</strong> An aphrodisiac that supports both men and women.</li>
            <li><strong>Gokshura:</strong> Improves fertility and urinary health.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Pill className="text-blue-600"/>Ayurvedic Formulations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Ashwagandhadi Lehyam:</strong> Improves strength and vitality.</li>
            <li><strong>Chandraprabha Vati:</strong> Supports urinary and reproductive balance.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Diet & Lifestyle</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Include dates, milk, almonds, saffron, and ghee in your diet.</li>
            <li>Avoid junk food, alcohol, and excessive stress.</li>
            <li>Practice Yoga: Paschimottanasana (Forward Bend), Baddha Konasana (Butterfly Pose), and Vajrasana are beneficial.</li>
          </ul>
        </CardContent>
      </Card>

      <Alert className="border-amber-400 bg-amber-50">
        <Sun className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800">Golden Remedy</AlertTitle>
        <AlertDescription className="text-amber-700">
          Drink warm milk daily with <strong>Shatavari powder</strong> (for women) or <strong>Ashwagandha powder</strong> (for men) to nourish the reproductive tissues.
        </AlertDescription>
      </Alert>
    </div>
  );

  const routine = {
    morning: "Practice yoga like Paschimottanasana. Have a nourishing breakfast with nuts.",
    evening: "Avoid heavy meals. Practice meditation to reduce stress.",
    night: "Drink warm milk with your respective herb (Shatavari or Ashwagandha)."
  };

  const kits = ayurvedaKits['reproductive-health'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} icon={icon} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}

