
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';

export default function HairScalpPage() {
  const categoryId = "hair-scalp";
  const title = "Hair & Scalp";
  const intro = {
    yogi: "When Majja is calm and Asthi well fed, hair remains loyal.",
  };
  
  const guidance = (
     <>
      <h3 className="font-headline text-2xl font-bold mb-4">Ayurvedic Guidance</h3>
      <p className="mb-6 text-muted-foreground">Hair health (Kesha) is deeply connected to the health of Asthi Dhatu (bones) and Majja Dhatu (nervous tissue). Stress, poor diet, and excess heat (Pitta) are common causes of hair fall, premature greying, and dandruff.</p>
      
      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">1. Key Herbs</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Bhringraj:</strong> Known as the “king of hair,” it helps stop hair fall and promotes growth.</li>
            <li><strong>Amla:</strong> Rich in Vitamin C, it strengthens hair roots and helps prevent greying.</li>
            <li><strong>Brahmi:</strong> Nourishes the scalp and helps relieve stress, a major cause of hair fall.</li>
            <li><strong>Neem:</strong> Effectively removes dandruff and clears scalp infections.</li>
            <li><strong>Hibiscus:</strong> Improves hair thickness and adds a natural shine.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">2. Oils & Treatments</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Bhringraj Taila:</strong> A classic oil to help stop hair fall and prevent premature greying.</li>
            <li><strong>Neelibhringadi Oil:</strong> A cooling oil that soothes the scalp.</li>
            <li><strong>Coconut oil + Amla powder:</strong> A simple and effective mixture for a weekly massage.</li>
            <li><strong>Shirodhara (oil flow on forehead):</strong> A therapy that calms stress and helps prevent hair loss.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">3. Ayurvedic Formulations</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Bhringraj Vati:</strong> Taken internally for hair fall & greying.</li>
            <li><strong>Amalaki Rasayana:</strong> A rejuvenator for both hair and skin.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">4. Diet & Lifestyle</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Include sesame, walnuts, leafy greens, and other iron-rich foods in your diet.</li>
            <li>Reduce fried and spicy foods, as they increase Pitta dosha.</li>
            <li>Ensure early and restful sleep to balance hormones.</li>
            <li>Practice Yoga: Shirsasana (Headstand) and Sarvangasana (Shoulderstand) improve blood flow to the scalp.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">5. Golden Remedy</h4>
          <p className="text-muted-foreground">Perform a weekly oil massage with <strong>Bhringraj + Amla oil</strong>. Leave it on overnight and wash with a mild shampoo. This practice helps prevent greying and thickens hair.</p>
        </div>
      </div>
    </>
  );

  const routine = {
    morning: "Take Amla supplements after breakfast.",
    evening: "Practice Bhramari pranayama for 3-5 minutes to calm the mind.",
    weekly: "Apply a nourishing hair oil massage and leave it overnight before washing."
  };

  const kits = ayurvedaKits['hair-scalp'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}
