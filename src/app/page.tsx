"use client";

import { useState } from 'react';
import type { ComponentType } from 'react';
import { Home, Sparkles, Music, CalendarDays, HeartHandshake, Heart } from 'lucide-react';

import MainNav from '@/components/main-nav';
import HomeTab from '@/components/tabs/home-tab';
import RitualsTab from '@/components/tabs/rituals-tab';
import MantrasTab from '@/components/tabs/mantras-tab';
import FestivalsTab from '@/components/tabs/festivals-tab';
import DonateTab from '@/components/tabs/donate-tab';
import FavoritesTab from '@/components/tabs/favorites-tab';
import { Icons } from "@/components/icons";

export type TabID = 'home' | 'rituals' | 'mantras' | 'festivals' | 'donate' | 'favorites';

export interface Tab {
  id: TabID;
  label: string;
  icon: ComponentType<{ className?: string }>;
  component: ComponentType;
}

const TABS: Tab[] = [
  { id: 'home', label: 'Home', icon: Home, component: HomeTab },
  { id: 'rituals', label: 'Rituals', icon: Sparkles, component: RitualsTab },
  { id: 'mantras', label: 'Mantras', icon: Music, component: MantrasTab },
  { id: 'festivals', label: 'Festivals', icon: CalendarDays, component: FestivalsTab },
  { id: 'donate', label: 'Donate', icon: HeartHandshake, component: DonateTab },
  { id: 'favorites', label: 'Favorites', icon: Heart, component: FavoritesTab },
];

export default function PujaConnectApp() {
  const [activeTab, setActiveTab] = useState<TabID>('home');

  const ActiveComponent = TABS.find(tab => tab.id === activeTab)?.component || HomeTab;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Icons.logo className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-headline font-bold text-foreground">
            PujaConnect
          </h1>
        </div>
      </header>

      <main className="flex-1 pb-24">
        <div className="container py-6">
          <ActiveComponent />
        </div>
      </main>

      <MainNav tabs={TABS} activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
