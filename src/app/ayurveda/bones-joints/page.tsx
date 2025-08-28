
"use client";

import AyurvedaCategoryPage from '@/components/ayurveda/ayurveda-category-page';
import { ayurvedaKits } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Bone, Leaf, Pill, Sprout, Sun } from 'lucide-react';

export default function BonesJointsPage() {
  const categoryId = "bones-joints";
  const title = "Bones, Joints & Muscles";
  const icon = Bone;
  const intro = {
    yogi: "Where Asthi (bone), Mamsa (muscle) and Majja (nerves) are well nourished, movement becomes prayer. Keep Vata warm, oiled and steady.",
  };
  const guidance = (
    <div className="space-y-6">
      <p className="text-muted-foreground">According to Ayurveda, bone strength comes from Asthi Dhatu, muscles from Mamsa Dhatu, and nerves from Majja Dhatu. Weakness in these tissues causes arthritis, osteoporosis, and joint stiffness. Ayurveda nourishes these dhatus with herbs, oils, diet, and therapies.</p>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Leaf className="text-green-600"/>Key Herbs</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Ashwagandha:</strong> Strengthens muscles, relieves inflammation.</li>
            <li><strong>Guggulu:</strong> For arthritis, joint pain, bone strength.</li>
            <li><strong>Shallaki:</strong> Reduces swelling & pain.</li>
            <li><strong>Hadjod:</strong> Promotes bone healing.</li>
            <li><strong>Shatavari:</strong> Improves flexibility.</li>
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sprout className="text-orange-600"/>Oils & Therapies</CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Mahanarayan Taila:</strong> Massage for arthritis & stiffness.</li>
                <li><strong>Dhanwantharam Taila:</strong> Rejuvenates muscles.</li>
                <li><strong>Kottamchukkadi Taila:</strong> For swelling & back pain.</li>
                <li><strong>Pinda Taila:</strong> Relieves burning sensation in joints.</li>
                <li><strong>Herbal steam & potli massage:</strong> Improves circulation & mobility.</li>
            </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Pill className="text-blue-600"/>Ayurvedic Formulations</CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><strong>Yograj Guggulu:</strong> For arthritis & joint pain.</li>
                <li><strong>Lakshadi Guggulu:</strong> For bone strengthening, fracture healing.</li>
                <li><strong>Kaishore Guggulu:</strong> For gout & Pitta-related joint disorders.</li>
            </ul>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Diet Guidelines</CardTitle></CardHeader>
          <CardContent>
             <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Eat milk, ghee, sesame, almonds, figs for bone strength.</li>
                <li>Use turmeric & ginger for natural pain relief.</li>
                <li>Avoid excess salt & processed foods.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Lifestyle</CardTitle></CardHeader>
          <CardContent>
             <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Practice yoga (Tadasana, Bhujangasana, Vrikshasana).</li>
                <li>Daily gentle exercise.</li>
                <li>Get morning sunlight for Vitamin D.</li>
            </ul>
          </CardContent>
        </Card>
      </div>

       <Alert className="border-amber-400 bg-amber-50">
          <Sun className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-800">Golden Remedy</AlertTitle>
          <AlertDescription className="text-amber-700">
            Drink warm milk with turmeric + ghee at night for joint strength & pain relief.
          </AlertDescription>
        </Alert>
    </div>
  );
  
   const routine = {
    morning: "Lukewarm water, gentle stretches, 10 min sun exposure.",
    evening: "Warm oil massage on knees/shoulders for 10 min, followed by a short walk.",
    night: "Drink golden milk (turmeric + ghee)."
  };

  const kits = ayurvedaKits['bones-joints'];

  return <AyurvedaCategoryPage categoryId={categoryId} title={title} icon={icon} intro={intro} guidance={guidance} routine={routine} kits={kits} />;
}

