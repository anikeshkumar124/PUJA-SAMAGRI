
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';

export default function MindConsciousnessPage() {
  const categoryId = "mind-consciousness";
  const title = "Mind & Consciousness";
  const intro = {
    yogi: "Ancient Ayurveda offers time-tested herbs, oils, tonics, and practices to strengthen the brain, memory, and mental clarity. These remedies nourish Majja Dhatu (nervous tissue) and balance Vata-Pitta in the mind.",
  };

  const guidance = (
    <>
      <h3 className="font-headline text-2xl font-bold mb-4">Ayurvedic Guidance</h3>
       <p className="mb-6 text-muted-foreground">Mental and spiritual clarity are the fruits of a balanced mind. Ayurveda provides a holistic toolkit to achieve this, from herbs that sharpen the intellect to practices that calm the nervous system.</p>

      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">1. Medhya Rasayanas (Memory & Intellect Boosting Herbs)</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Brahmi (Bacopa monnieri):</strong> Improves concentration, calms anxiety, sharpens intellect.</li>
            <li><strong>Shankhpushpi:</strong> Relieves mental fatigue, supports sleep, enhances learning.</li>
            <li><strong>Gotu Kola (Mandukaparni):</strong> Improves brain circulation, aids meditation & spiritual clarity.</li>
            <li><strong>Yashtimadhu (Licorice):</strong> Strengthens nerves, balances Pitta, improves recall.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">2. Oils & Therapies (Nasya & Massage)</h4>
           <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Nasya Therapy:</strong> Use Anu Taila / Shadbindu Taila as nasal drops for memory & clarity.</li>
                <li><strong>Shirodhara:</strong> Warm oil poured on the forehead to calm stress & improve focus.</li>
                <li><strong>Head Massage:</strong> With Brahmi oil or Amla oil for sleep and brain nourishment.</li>
            </ul>
        </div>
        <div>
            <h4 className="font-headline text-xl font-semibold mb-2">3. Rasayana Tonics (Rejuvenators)</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Chyawanprash:</strong> Daily tonic for vitality & mental clarity.</li>
                <li><strong>Ashwagandha:</strong> Strengthens nerves, reduces stress, boosts focus.</li>
                <li><strong>Jyotishmati:</strong> Known as “the intellect tree” – sharpens memory.</li>
                <li><strong>Kapikacchu (Mucuna):</strong> Supports dopamine levels & brain health.</li>
            </ul>
        </div>
        <div>
            <h4 className="font-headline text-xl font-semibold mb-2">4. Diet for the Brain</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Soaked almonds & walnuts:</strong> Daily brain tonics.</li>
                <li><strong>Cow’s ghee:</strong> Enhances memory & nourishes nerves.</li>
                <li><strong>Milk with Brahmi / Ashwagandha:</strong> Strengthens the nervous system.</li>
                <li><strong>Fruits like grapes, figs, pomegranate:</strong> Improve circulation & focus.</li>
            </ul>
        </div>
         <div>
            <h4 className="font-headline text-xl font-semibold mb-2">5. Lifestyle & Yoga</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Pranayama:</strong> Anulom Vilom, Bhramari, Kapalabhati for calmness & focus.</li>
                <li><strong>Meditation:</strong> Improves concentration & emotional balance.</li>
                <li><strong>Sleep:</strong> Maintain regular, deep sleep for mental rejuvenation.</li>
            </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">6. Golden Remedy (Master Formula)</h4>
          <p className="text-muted-foreground"><strong>Brahmi Ghrita:</strong> Ghee infused with Brahmi, Shankhpushpi & other herbs. Take 1–2 teaspoons with warm milk daily to improve memory, focus & meditation power.</p>
        </div>
      </div>
    </>
  );

  const routine = {
    morning: "5 minutes of Anulom Vilom, followed by soaked almonds.",
    evening: "Practice meditation before dinner. Avoid heavy screen time before bed.",
    night: "Take Brahmi Ghrita or Ashwagandha with warm milk."
  };
  
  const kits = ayurvedaKits['mind-consciousness'] || [];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}
