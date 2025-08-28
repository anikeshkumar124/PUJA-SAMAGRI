
"use client";

import KitStorePage from '@/components/ayurveda/kit-store-page';
import { ayurvedaKits } from '@/lib/data';

export default function DigestiveHealthPage() {
  const category = "Digestive Health";
  const intro = "In Ayurveda, digestion is governed by Agni (digestive fire). A strong Agni ensures health, while a weak Agni causes indigestion, acidity, constipation, and liver imbalance.";
  const kits = []; // Placeholder as no kits were provided for this category in the prompt

  return <KitStorePage category={category} intro={intro} kits={kits} />;
}
