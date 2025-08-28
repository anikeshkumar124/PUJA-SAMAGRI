
"use client";

import KitStorePage from '@/components/ayurveda/kit-store-page';
import { ayurvedaKits } from '@/lib/data';

export default function BonesJointsPage() {
  const category = "Bones, Joints & Muscles";
  const intro = "Where Asthi (bone), Mamsa (muscle) and Majja (nerves) are well nourished, movement becomes prayer. Keep Vata warm, oiled and steady.";
  const kits = ayurvedaKits['bones-joints'];

  return <KitStorePage category={category} intro={intro} kits={kits} />;
}
