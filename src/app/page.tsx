
"use client";

import { useState } from 'react';
import type { ComponentType } from 'react';
import { 
  Home, 
  Search, 
  Sparkles, 
  ShoppingBag, 
  Users, 
  BookOpen, 
  CalendarDays, 
  HeartHandshake, 
  Gem,
  User,
  ShoppingBasket,
  BookUser,
  Play,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import MainNav from '@/components/main-nav';
import { Icons } from "@/components/icons";
import { Button } from '@/components/ui/button';
import { mantras } from '@/lib/data';

export type NavID = 'home' | 'book-pooja' | 'donate' | 'shop' | 'profile';

export interface NavItem {
  id: NavID;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'book-pooja', label: 'Book Pooja', icon: Sparkles },
  { id: 'donate', label: 'Donate', icon: HeartHandshake },
  { id: 'shop', label: 'Shop', icon: ShoppingBag },
  { id: 'profile', label: 'Profile', icon: User },
];

interface Category {
  id: string;
  title: string;
  icon: ComponentType<{ className?: string }>;
}

const CATEGORIES: Category[] = [
  { id: 'rituals', title: 'Pooja & Rituals', icon: Sparkles },
  { id: 'samagri', title: 'Samagri & Kits', icon: ShoppingBasket },
  { id: 'priests', title: 'Priests & Experts', icon: BookUser },
  { id: 'donations', title: 'Donations & Temple Services', icon: HeartHandshake },
  { id: 'learning', title: 'Learning & Content', icon: BookOpen },
  { id: 'festivals', title: 'Festivals & Calendar', icon: CalendarDays },
  { id: 'community', title: 'Community & Social', icon: Users },
  { id: 'ecommerce', title: 'E-commerce Add-ons', icon: ShoppingBag },
  { id: 'premium', title: 'Premium Features', icon: Gem },
];

const festivalBanners = [
  { id: 'banner-1', title: 'Ganesh Chaturthi Special Pooja Kits Available', imageUrl: 'https://placehold.co/600x400.png', hint: 'festival hindu' },
  { id: 'banner-2', title: 'Book Navratri Pandit Now', imageUrl: 'https://placehold.co/600x400.png', hint: 'celebration india' },
  { id: 'banner-3', title: 'Diwali Lakshmi Pooja', imageUrl: 'https://placehold.co/600x400.png', hint: 'diwali lights' },
];

const mantraOfTheDay = mantras[0]; // Using the first mantra as the mantra of the day

export default function PujaConnectApp() {
  const [activeNav, setActiveNav] = useState<NavID>('home');
  const audioRef = useState(typeof Audio !== 'undefined' ? new Audio(mantraOfTheDay.audioUrl) : undefined);

  const playMantra = () => {
    if(audioRef[0]) {
      audioRef[0].play();
    }
  };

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
        <div className="container py-6 space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search Pooja, Pandit, Temple, Samagri..."
              className="pl-10"
            />
          </div>

          {/* Festival Banner Slider */}
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {festivalBanners.map((banner) => (
                <CarouselItem key={banner.id}>
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image
                      src={banner.imageUrl}
                      alt={banner.title}
                      fill
                      className="object-cover"
                      data-ai-hint={banner.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white font-headline">
                      {banner.title}
                    </h3>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
          
          {/* Category Grid */}
          <div className="grid grid-cols-3 gap-4 md:grid-cols-4 lg:grid-cols-5">
            {CATEGORIES.map((category) => (
              <Card key={category.id} className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-4 flex flex-col items-center justify-center gap-2">
                  <category.icon className="h-8 w-8 text-primary" />
                  <span className="text-xs font-medium text-center">{category.title}</span>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Daily Spiritual Snippet */}
          <div className="space-y-4">
            <h2 className="text-2xl font-headline font-bold">Today's Spiritual Snippet</h2>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-lg">Today's Panchang</CardTitle>
                <CardDescription>Shukla Paksha, Ekadashi</CardDescription>
              </CardHeader>
              <CardContent>
                <Badge>Auspicious Day</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-lg">Mantra of the Day</CardTitle>
                <CardDescription>{mantraOfTheDay.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <p className="italic text-primary">{mantraOfTheDay.mantra}</p>
                  <Button variant="outline" size="icon" onClick={playMantra}>
                    <Play className="h-4 w-4" />
                    <span className="sr-only">Play Mantra</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <MainNav items={NAV_ITEMS} activeItem={activeNav} setActiveItem={setActiveNav} />
    </div>
  );
}

    