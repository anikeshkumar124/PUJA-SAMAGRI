
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';

export default function ReproductiveHealthPage() {
  const categoryId = "reproductive-health";
  const title = "Reproductive Health";
  const intro = {
    yogi: "When Shukra and Artava are nourished, joy and creativity flow.",
  };
  
  const guidance = (
    <>
      <h3 className="font-headline text-2xl font-bold mb-4">Ayurvedic Guidance</h3>
      <p className="mb-6 text-muted-foreground">Reproductive vitality depends on the health of Shukra Dhatu (in men) and Artava Dhatu (in women). Stress, poor diet, and toxins can reduce fertility and vitality. Ayurveda aims to nourish these tissues for optimal health.</p>
      
      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">1. Key Herbs</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Shatavari:</strong> Nourishes the female reproductive system and supports hormonal balance.</li>
            <li><strong>Ashwagandha:</strong> Boosts male vitality and reduces stress.</li>
            <li><strong>Safed Musli:</strong> An aphrodisiac that supports both men and women.</li>
            <li><strong>Gokshura:</strong> Improves fertility and urinary health.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">2. Ayurvedic Formulations</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Ashwagandhadi Lehyam:</strong> Improves strength and vitality.</li>
            <li><strong>Chandraprabha Vati:</strong> Supports urinary and reproductive balance.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">3. Diet & Lifestyle</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Include dates, milk, almonds, saffron, and ghee in your diet.</li>
            <li>Avoid junk food, alcohol, and excessive stress.</li>
            <li>Practice Yoga: Paschimottanasana (Forward Bend), Baddha Konasana (Butterfly Pose), and Vajrasana are beneficial.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">4. Golden Remedy</h4>
          <p className="text-muted-foreground">Drink warm milk daily with <strong>Shatavari powder</strong> (for women) or <strong>Ashwagandha powder</strong> (for men) to nourish the reproductive tissues.</p>
        </div>
      </div>
    </>
  );

  const routine = {
    morning: "Practice yoga like Paschimottanasana. Have a nourishing breakfast with nuts.",
    evening: "Avoid heavy meals. Practice meditation to reduce stress.",
    night: "Drink warm milk with your respective herb (Shatavari or Ashwagandha)."
  };

  const kits = ayurvedaKits['reproductive-health'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}
