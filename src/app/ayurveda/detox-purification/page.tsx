
"use client";

import KitStorePage from '@/components/ayurveda/kit-store-page';
import { ayurvedaKits } from '@/lib/data';

export default function DetoxPurificationPage() {
  const category = "Detox & Purification";
  const intro = "First kindle Agni, then lighten Ama. Purify with kindness, not force.";
  const kits = ayurvedaKits['detox-purification'];

  return <KitStorePage category={category} intro={intro} kits={kits} />;
}
