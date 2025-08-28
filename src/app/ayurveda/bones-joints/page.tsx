
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';

export default function BonesJointsPage() {
  const categoryId = "bones-joints";
  const title = "Bones, Joints & Muscles";
  const intro = {
    yogi: "Where Asthi (bone), Mamsa (muscle) and Majja (nerves) are well nourished, movement becomes prayer. Keep Vata warm, oiled and steady.",
  };
  const guidance = (
    <>
      <h3 className="font-headline text-2xl font-bold mb-4">Ayurvedic Guidance</h3>
      <p className="mb-6 text-muted-foreground">According to Ayurveda, bone strength comes from Asthi Dhatu, muscles from Mamsa Dhatu, and nerves from Majja Dhatu. Weakness in these tissues causes arthritis, osteoporosis, and joint stiffness. Ayurveda nourishes these dhatus with herbs, oils, diet, and therapies.</p>

      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">1. Key Herbs</h4>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Ashwagandha:</strong> Strengthens muscles, relieves inflammation.</li>
            <li><strong>Guggulu:</strong> For arthritis, joint pain, bone strength.</li>
            <li><strong>Shallaki:</strong> Reduces swelling & pain.</li>
            <li><strong>Hadjod:</strong> Promotes bone healing.</li>
            <li><strong>Shatavari:</strong> Improves flexibility.</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">2. Oils & Therapies</h4>
           <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Mahanarayan Taila:</strong> Massage for arthritis & stiffness.</li>
                <li><strong>Dhanwantharam Taila:</strong> Rejuvenates muscles.</li>
                <li><strong>Kottamchukkadi Taila:</strong> For swelling & back pain.</li>
                <li><strong>Pinda Taila:</strong> Relieves burning sensation in joints.</li>
                <li><strong>Herbal steam & potli massage:</strong> Improves circulation & mobility.</li>
            </ul>
        </div>
        <div>
            <h4 className="font-headline text-xl font-semibold mb-2">3. Ayurvedic Formulations</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Yograj Guggulu:</strong> For arthritis & joint pain.</li>
                <li><strong>Lakshadi Guggulu:</strong> For bone strengthening, fracture healing.</li>
                <li><strong>Kaishore Guggulu:</strong> For gout & Pitta-related joint disorders.</li>
            </ul>
        </div>
        <div>
            <h4 className="font-headline text-xl font-semibold mb-2">4. Diet & Lifestyle</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Eat milk, ghee, sesame, almonds, figs for bone strength.</li>
                <li>Use turmeric & ginger for natural pain relief.</li>
                <li>Avoid excess salt & processed foods.</li>
                <li>Practice yoga (Tadasana, Bhujangasana, Vrikshasana).</li>
                <li>Get morning sunlight for Vitamin D.</li>
            </ul>
        </div>
        <div>
          <h4 className="font-headline text-xl font-semibold mb-2">5. Golden Remedy</h4>
          <p className="text-muted-foreground">Drink warm milk with turmeric + ghee at night for joint strength & pain relief.</p>
        </div>
      </div>
    </>
  );
  
   const routine = {
    morning: "Lukewarm water, gentle stretches, 10 min sun exposure.",
    evening: "Warm oil massage on knees/shoulders for 10 min, followed by a short walk.",
    night: "Drink golden milk (turmeric + ghee)."
  };

  const kits = ayurvedaKits['bones-joints'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}
