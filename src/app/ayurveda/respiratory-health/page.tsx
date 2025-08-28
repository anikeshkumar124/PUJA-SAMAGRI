
"use client";

import KitStorePage from '@/components/ayurveda/kit-store-page';
import { ayurvedaKits } from '@/lib/data';

export default function RespiratoryHealthPage() {
  const category = "Respiratory Health";
  const intro = "Let Prana move like a clear river; melt Kapha gently, steady Vata.";
  const kits = ayurvedaKits['respiratory-health'];

  return <KitStorePage category={category} intro={intro} kits={kits} />;
}
