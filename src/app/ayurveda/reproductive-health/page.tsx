
"use client";

import KitStorePage from '@/components/ayurveda/kit-store-page';
import { ayurvedaKits } from '@/lib/data';

export default function ReproductiveHealthPage() {
  const category = "Reproductive Health";
  const intro = "When Shukra and Artava are nourished, joy and creativity flow.";
  const kits = ayurvedaKits['reproductive-health'];

  return <KitStorePage category={category} intro={intro} kits={kits} />;
}
