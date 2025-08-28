
"use client";

import KitStorePage from '@/components/ayurveda/kit-store-page';
import { ayurvedaKits } from '@/lib/data';

export default function HeartCirculatoryPage() {
  const category = "Heart & Circulatory System";
  const intro = "The Hridaya beats in rhythm when mind is light, breath is smooth, and food simple.";
  const kits = ayurvedaKits['heart-circulatory'];

  return <KitStorePage category={category} intro={intro} kits={kits} />;
}
