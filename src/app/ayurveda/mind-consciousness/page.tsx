
"use client";

import KitStorePage from '@/components/ayurveda/kit-store-page';
import { ayurvedaKits } from '@/lib/data';

export default function MindConsciousnessPage() {
  const category = "Mind & Consciousness";
  const intro = "Ancient Ayurveda offers time-tested herbs, oils, tonics, and practices to strengthen the brain, memory, and mental clarity. These remedies nourish Majja Dhatu (nervous tissue) and balance Vata-Pitta in the mind.";
  const kits = []; // Placeholder as no kits were provided for this category in the prompt

  return <KitStorePage category={category} intro={intro} kits={kits} />;
}
