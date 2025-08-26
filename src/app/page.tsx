
"use client";

import { useState, useRef, useEffect, FormEvent } from 'react';
import type { ComponentType } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Home, 
  Search, 
  Sparkles, 
  ShoppingBag, 
  User,
  HeartHandshake, 
  Play,
  Pause,
  Video,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import MainNav from '@/components/main-nav';
import { Icons } from "@/components/icons";
import { Button } from '@/components/ui/button';
import { mantras, CATEGORIES } from '@/lib/data';
import { NAV_ITEMS } from '@/lib/nav';
import AIPoojaAssistant from '@/components/ai-pooja-assistant';
import Autoplay from "embla-carousel-autoplay"

const festivalBanners = [
  { id: 'banner-1', title: 'Sacred Temple Darshan', subtitle: 'Experience divine presence from the holiest temples.', imageUrl: 'https://images.unsplash.com/photo-1620046352352-3260a4c0a5de?q=80&w=1080&h=600&fit=crop', hint: 'temple india', href: '/category/donations' },
  { id: 'banner-2', title: 'Ganga Aarti Live', subtitle: 'Witness the serene and divine Ganga Aarti from Varanasi.', imageUrl: 'https://images.unsplash.com/photo-1624550346018-c21571f59265?q=80&w=1080&h=600&fit=crop', hint: 'ganga aarti', href: '/category/rituals' },
  { id: 'banner-3', title: 'Himalayan Meditation', subtitle: 'Find your inner peace with our guided sessions.', imageUrl: 'https://images.unsplash.com/photo-1536532184021-da5392b55da1?q=80&w=1080&h=600&fit=crop', hint: 'himalayas meditation', href: '/category/yoga-meditation' },
  { id: 'banner-4', title: 'Authentic Pooja Samagri', subtitle: 'Everything you need for your home rituals and daily pooja.', imageUrl: 'https://images.unsplash.com/photo-1617953256879-d13395785c4a?q=80&w=1080&h=600&fit=crop', hint: 'pooja items', href: '/category/samagri' },
  { id: 'banner-5', title: 'Ayurvedic Wellness', subtitle: 'Discover holistic healing and natural remedies for a balanced life.', imageUrl: 'https://images.unsplash.com/photo-1604513313028-6c04d0241b6c?q=80&w=1080&h=600&fit=crop', hint: 'ayurveda wellness', href: '/category/ayurveda' },
];

const mantraOfTheDay = mantras[0]; // Using the first mantra as the mantra of the day

export default function PujaConnectApp() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (typeof Audio !== 'undefined') {
      audioRef.current = new Audio(mantraOfTheDay.audioUrl);
      
      const audio = audioRef.current;
      const handleAudioEnd = () => setIsPlaying(false);
      audio.addEventListener('ended', handleAudioEnd);

      return () => {
        audio.removeEventListener('ended', handleAudioEnd);
        audio.pause();
      };
    }
  }, []);

  const toggleMantra = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-primary/10 via-background to-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Icons.logo className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-headline font-bold text-foreground">
            PujaConnect
          </h1>
        </div>
      </header>

      <main className="flex-1 pb-24">
        <div className="container py-6 space-y-8">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search Pooja, Pandit, Temple, Samagri..."
              className="pl-10 bg-white/80"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          {/* Festival Banner Slider */}
          <Carousel 
            className="w-full" 
            opts={{ loop: true }}
            plugins={[
              Autoplay({
                delay: 5000,
              }),
            ]}
          >
            <CarouselContent>
              {festivalBanners.map((banner) => (
                <CarouselItem key={banner.id}>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative aspect-[18/10] md:aspect-[18/9] w-full">
                        <Image
                          src={banner.imageUrl}
                          alt={banner.title}
                          fill
                          className="object-cover"
                          data-ai-hint={banner.hint}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-6 text-white">
                          <h3 className="text-2xl font-bold font-headline">
                            {banner.title}
                          </h3>
                          <p className="text-sm text-white/90 mb-4">{banner.subtitle}</p>
                          <Button asChild>
                            <Link href={banner.href}>Explore Now</Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>

          {/* AI Pooja Assistant Section */}
          <AIPoojaAssistant />
          
          {/* Category Grid */}
          <div>
             <h2 className="text-2xl font-headline font-bold mb-4">Explore our Services</h2>
            <div className="grid grid-cols-3 gap-4 md:grid-cols-4 lg:grid-cols-5">
              {CATEGORIES.map((category) => (
                <Link href={`/category/${category.id}`} key={category.id} className="group">
                  <Card className="text-center hover:shadow-lg transition-shadow duration-300 cursor-pointer h-full bg-white/80 backdrop-blur-sm">
                    <CardContent className="p-4 flex flex-col items-center justify-center gap-2 aspect-square">
                      <category.icon className="h-8 w-8 text-primary transition-transform duration-300 group-hover:scale-110" />
                      <span className="text-xs font-medium text-center">{category.title}</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <MainNav items={NAV_ITEMS} />
    </div>
  );
}
