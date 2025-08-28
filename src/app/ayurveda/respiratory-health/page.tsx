
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';

export default function RespiratoryHealthPage() {
  const categoryId = "respiratory-health";
  const title = "Respiratory Health";
  const intro = {
    yogi: "Let Prana move like a clear river; melt Kapha gently, steady Vata.",
  };
  
  const guidance = (
    <>
      <h3 className="font-headline text-2xl font-bold mb-4">Ayurvedic Guidance</h3>
      <p className="mb-6 text-muted-foreground">Respiratory health is rooted in strong Prana Vata and clean Kapha channels (Pranavaha Srotas). An imbalance can lead to cough, asthma, sinus issues, and allergies. Ayurveda focuses on clearing toxins (Ama) and strengthening natural immunity.</p>
      
      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">1. Key Herbs</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Tulsi (Holy Basil):</strong> Helps clear mucus and improves lung function.</li>
            <li><strong>Mulethi (Licorice):</strong> Soothes the throat and reduces cough.</li>
            <li><strong>Vasaka:</strong> A classic herb for asthma and bronchitis.</li>
            <li><strong>Pippali:</strong> Improves lung capacity and rejuvenates respiratory tissues.</li>
            <li><strong>Ginger:</strong> Warms the body and helps clear phlegm.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">2. Therapies</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Nasya with Anu Taila:</strong> Lubricates nasal passages and helps prevent sinusitis.</li>
            <li><strong>Steam inhalation:</strong> Using ajwain or tulsi leaves can provide immediate relief.</li>
            <li><strong>Pranayama:</strong> Kapalbhati and Bhastrika are excellent for clearing the lungs.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">3. Ayurvedic Formulations</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Sitopaladi Churna:</strong> A classic remedy for cough and cold.</li>
            <li><strong>Chyawanprash:</strong> Strengthens the lungs and overall immunity.</li>
            <li><strong>Talisadi Churna:</strong> Used for bronchitis and throat congestion.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">4. Diet & Lifestyle</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Drink warm water and herbal teas (like ginger + tulsi) throughout the day.</li>
            <li>Avoid ice, cold drinks, and heavy dairy products, especially at night.</li>
            <li>Get morning sun exposure for lung strength and Vitamin D.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">5. Golden Remedy</h4>
          <p className="text-muted-foreground">A daily decoction of <strong>Tulsi + Ginger + Honey</strong> every morning boosts immunity and helps clear mucus from the respiratory tract.</p>
        </div>
      </div>
    </>
  );

  const routine = {
    morning: "Drink Tulsi-ginger tea. Practice 5-7 minutes of Anulom-Vilom.",
    noon: "Have a warm, well-spiced lunch. Avoid cold beverages.",
    evening: "Perform steam inhalation if feeling congested. Take Chyawanprash before bed."
  };

  const kits = ayurvedaKits['respiratory-health'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}
