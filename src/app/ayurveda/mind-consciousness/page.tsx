
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { BrainCircuit, Leaf, Pill, Sprout, Sun } from 'lucide-react';

export default function MindConsciousnessPage() {
  const categoryId = "mind-consciousness";
  const title = "Mind & Consciousness";
  const icon = BrainCircuit;
  const intro = {
    yogi: "Ancient Ayurveda offers time-tested herbs, oils, tonics, and practices to strengthen the brain, memory, and mental clarity. These remedies nourish Majja Dhatu (nervous tissue) and balance Vata-Pitta in the mind.",
  };

  const guidance = (
    <div className="space-y-6">
       <p className="text-muted-foreground">Mental and spiritual clarity are the fruits of a balanced mind. Ayurveda provides a holistic toolkit to achieve this, from herbs that sharpen the intellect to practices that calm the nervous system.</p>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Leaf className="text-green-600"/>Medhya Rasayanas (Memory & Intellect Boosting Herbs)</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Brahmi (Bacopa monnieri):</strong> Improves concentration, calms anxiety, sharpens intellect.</li>
            <li><strong>Shankhpushpi:</strong> Relieves mental fatigue, supports sleep, enhances learning.</li>
            <li><strong>Gotu Kola (Mandukaparni):</strong> Improves brain circulation, aids meditation & spiritual clarity.</li>
            <li><strong>Yashtimadhu (Licorice):</strong> Strengthens nerves, balances Pitta, improves recall.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sprout className="text-orange-600"/>Oils & Therapies (Nasya & Massage)</CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Nasya Therapy:</strong> Use Anu Taila / Shadbindu Taila as nasal drops for memory & clarity.</li>
                <li><strong>Shirodhara:</strong> Warm oil poured on the forehead to calm stress & improve focus.</li>
                <li><strong>Head Massage:</strong> With Brahmi oil or Amla oil for sleep and brain nourishment.</li>
            </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Pill className="text-blue-600"/>Rasayana Tonics (Rejuvenators)</CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Chyawanprash:</strong> Daily tonic for vitality & mental clarity.</li>
                <li><strong>Ashwagandha:</strong> Strengthens nerves, reduces stress, boosts focus.</li>
                <li><strong>Jyotishmati:</strong> Known as “the intellect tree” – sharpens memory.</li>
                <li><strong>Kapikacchu (Mucuna):</strong> Supports dopamine levels & brain health.</li>
            </ul>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Diet for the Brain</CardTitle></CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Soaked almonds & walnuts:</strong> Daily brain tonics.</li>
                <li><strong>Cow’s ghee:</strong> Enhances memory & nourishes nerves.</li>
                <li><strong>Milk with Brahmi / Ashwagandha:</strong> Strengthens the nervous system.</li>
                <li><strong>Fruits like grapes, figs, pomegranate:</strong> Improve circulation & focus.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Lifestyle & Yoga</CardTitle></CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Pranayama:</strong> Anulom Vilom, Bhramari, Kapalabhati for calmness & focus.</li>
                <li><strong>Meditation:</strong> Improves concentration & emotional balance.</li>
                <li><strong>Sleep:</strong> Maintain regular, deep sleep for mental rejuvenation.</li>
            </ul>
          </CardContent>
        </Card>
      </div>

       <Alert className="border-amber-400 bg-amber-50">
          <Sun className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-800">Golden Remedy (Master Formula)</AlertTitle>
          <AlertDescription className="text-amber-700">
            <strong>Brahmi Ghrita:</strong> Ghee infused with Brahmi, Shankhpushpi &amp; other herbs. Take 1–2 teaspoons with warm milk daily to improve memory, focus &amp; meditation power.
          </AlertDescription>
        </Alert>
    </div>
  );

  const routine = {
    morning: "5 minutes of Anulom Vilom, followed by soaked almonds.",
    evening: "Practice meditation before dinner. Avoid heavy screen time before bed.",
    night: "Take Brahmi Ghrita or Ashwagandha with warm milk."
  };
  
  const kits = ayurvedaKits['mind-consciousness'] || [];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} icon={icon} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}

