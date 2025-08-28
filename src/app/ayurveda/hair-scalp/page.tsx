
"use client";

import KitStorePage from '@/components/ayurveda/kit-store-page';
import { ayurvedaKits } from '@/lib/data';

export default function HairScalpPage() {
  const category = "Hair & Scalp";
  const intro = "When Majja is calm and Asthi well fed, hair remains loyal.";
  const kits = ayurvedaKits['hair-scalp'];

  return <KitStorePage category={category} intro={intro} kits={kits} />;
}
