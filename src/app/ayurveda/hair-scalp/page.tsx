
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { User, Leaf, Pill, Sprout, Sun } from 'lucide-react';

export default function HairScalpPage() {
  const categoryId = "hair-scalp";
  const title = "Hair & Scalp";
  const icon = User;
  const intro = {
    yogi: "When Majja is calm and Asthi well fed, hair remains loyal.",
  };
  
  const guidance = (
    <div className="space-y-6">
      <p className="text-muted-foreground">Hair health (Kesha) is deeply connected to the health of Asthi Dhatu (bones) and Majja Dhatu (nervous tissue). Stress, poor diet, and excess heat (Pitta) are common causes of hair fall, premature greying, and dandruff.</p>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Leaf className="text-green-600"/>Key Herbs</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Bhringraj:</strong> Known as the “king of hair,” it helps stop hair fall and promotes growth.</li>
            <li><strong>Amla:</strong> Rich in Vitamin C, it strengthens hair roots and helps prevent greying.</li>
            <li><strong>Brahmi:</strong> Nourishes the scalp and helps relieve stress, a major cause of hair fall.</li>
            <li><strong>Neem:</strong> Effectively removes dandruff and clears scalp infections.</li>
            <li><strong>Hibiscus:</strong> Improves hair thickness and adds a natural shine.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sprout className="text-orange-600"/>Oils & Treatments</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Bhringraj Taila:</strong> A classic oil to help stop hair fall and prevent premature greying.</li>
            <li><strong>Neelibhringadi Oil:</strong> A cooling oil that soothes the scalp.</li>
            <li><strong>Coconut oil + Amla powder:</strong> A simple and effective mixture for a weekly massage.</li>
            <li><strong>Shirodhara (oil flow on forehead):</strong> A therapy that calms stress and helps prevent hair loss.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Pill className="text-blue-600"/>Ayurvedic Formulations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Bhringraj Vati:</strong> Taken internally for hair fall & greying.</li>
            <li><strong>Amalaki Rasayana:</strong> A rejuvenator for both hair and skin.</li>
          </ul>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Diet & Lifestyle</CardTitle></CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Include sesame, walnuts, leafy greens, and other iron-rich foods in your diet.</li>
              <li>Reduce fried and spicy foods, as they increase Pitta dosha.</li>
              <li>Ensure early and restful sleep to balance hormones.</li>
              <li>Practice Yoga: Shirsasana (Headstand) and Sarvangasana (Shoulderstand) improve blood flow to the scalp.</li>
            </ul>
          </CardContent>
        </Card>
        <Alert className="border-amber-400 bg-amber-50 h-fit">
          <Sun className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-800">Golden Remedy</AlertTitle>
          <AlertDescription className="text-amber-700">
            Perform a weekly oil massage with <strong>Bhringraj + Amla oil</strong>. Leave it on overnight and wash with a mild shampoo. This practice helps prevent greying and thickens hair.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );

  const routine = {
    morning: "Take Amla supplements after breakfast.",
    evening: "Practice Bhramari pranayama for 3-5 minutes to calm the mind.",
    night: "Apply a nourishing hair oil massage and leave it overnight before washing (weekly)."
  };

  const kits = ayurvedaKits['hair-scalp'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} icon={icon} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}

