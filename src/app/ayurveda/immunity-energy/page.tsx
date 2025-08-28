
"use client";

import KitStorePage from '@/components/ayurveda/kit-store-page';
import { ayurvedaKits } from '@/lib/data';

export default function ImmunityEnergyPage() {
  const category = "Immunity & Energy";
  const intro = "Guard Ojas, the subtle radiance. It is built slowly, destroyed quickly.";
  const kits = ayurvedaKits['immunity-energy'];

  return <KitStorePage category={category} intro={intro} kits={kits} />;
}
