
"use client";

import KitStorePage from '@/components/ayurveda/kit-store-page';
import { ayurvedaKits } from '@/lib/data';

export default function SkinBeautyPage() {
  const category = "Skin & Beauty";
  const intro = "Skin reflects the song of Rakta (blood) and the coolness of Pitta. Purify within, anoint without.";
  const kits = ayurvedaKits['skin-beauty'];

  return <KitStorePage category={category} intro={intro} kits={kits} />;
}
