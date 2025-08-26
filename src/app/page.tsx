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
  Flame,
  Star,
  Crown,
  Gem,
  Loader2,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import MainNav from '@/components/main-nav';
import { Icons } from "@/components/icons";
import { Button } from '@/components/ui/button';
import { CATEGORIES } from '@/lib/data';
import { NAV_ITEMS } from '@/lib/nav';
import AIPoojaAssistant from '@/components/ai-pooja-assistant';
import Autoplay from "embla-carousel-autoplay"
import BhaktAI from '@/components/bhakt-ai';
import { generateMantra } from '@/app/actions';
import type { GenerateMantraOutput } from '@/ai/flows/mantra-generator-flow';

const festivalBanners = [
  { id: 'banner-1', title: 'Sacred Temple Darshan', subtitle: 'Experience divine presence from the holiest temples.', imageUrl: 'https://picsum.photos/1080/600', hint: 'temple india', href: '/category/donations' },
  { id: 'banner-2', title: 'Ganga Aarti Live', subtitle: 'Witness the serene and divine Ganga Aarti from Varanasi.', imageUrl: 'https://picsum.photos/1080/600', hint: 'ganga aarti', href: '/category/rituals' },
  { id: 'banner-3', title: 'Himalayan Meditation', subtitle: 'Find your inner peace with our guided sessions.', imageUrl: 'https://picsum.photos/1080/600', hint: 'himalayas meditation', href: '/category/yoga-meditation' },
  { id: 'banner-4', title: 'Authentic Pooja Samagri', subtitle: 'Everything you need for your home rituals and daily pooja.', imageUrl: 'https://picsum.photos/1080/600', hint: 'pooja items', href: '/category/samagri' },
  { id: 'banner-5', title: 'Ayurvedic Wellness', subtitle: 'Discover holistic healing and natural remedies for a balanced life.', imageUrl: 'https://picsum.photos/1080/600', hint: 'ayurveda wellness', href: '/category/ayurveda' },
];

// Sacred Geometry Pattern Component
const SacredPattern = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
    <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
    <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
    <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
    <path d="M50 10 L65 35 L90 35 L72.5 50 L80 75 L50 60 L20 75 L27.5 50 L10 35 L35 35 Z" stroke="currentColor" strokeWidth="0.5" opacity="0.4" fill="none" />
  </svg>
);

export default function PujaConnectApp() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const [mantraOfTheDay, setMantraOfTheDay] = useState<GenerateMantraOutput | null>(null);
  const [loadingMantra, setLoadingMantra] = useState(true);

  useEffect(() => {
    async function fetchMantra() {
      try {
        setLoadingMantra(true);
        const mantra = await generateMantra();
        setMantraOfTheDay(mantra);
      } catch (error) {
        console.error("Failed to generate mantra:", error);
        // Fallback or error display logic
      } finally {
        setLoadingMantra(false);
      }
    }
    fetchMantra();
  }, []);

  // Audio player logic removed as we don't have a dynamic audio source yet

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 via-rose-50 to-pink-50 relative overflow-x-hidden">
      
      {/* Divine Cosmic Background */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full">
          {/* Sacred geometry patterns */}
          <SacredPattern className="absolute top-20 left-10 w-64 h-64 text-orange-600 animate-spin" style={{animationDuration: '60s'}} />
          <SacredPattern className="absolute top-60 right-20 w-48 h-48 text-red-600 animate-spin" style={{animationDuration: '45s', animationDirection: 'reverse'}} />
          <SacredPattern className="absolute bottom-40 left-1/3 w-56 h-56 text-pink-600 animate-spin" style={{animationDuration: '50s'}} />
          
          {/* Mandala-inspired circles */}
          <div className="absolute top-32 right-1/4 w-32 h-32 border-2 border-orange-300 rounded-full opacity-30">
            <div className="absolute inset-4 border border-orange-400 rounded-full">
              <div className="absolute inset-4 border border-orange-500 rounded-full">
                <div className="absolute inset-4 bg-gradient-to-r from-orange-400 to-red-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Divine Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        {/* Enhanced Om symbols with divine glow */}
        <div className="absolute top-16 left-1/6 text-8xl font-bold bg-gradient-to-r from-orange-300 via-red-300 to-pink-300 bg-clip-text text-transparent opacity-20 animate-bounce drop-shadow-2xl" style={{animationDelay: '0s', animationDuration: '4s', fontFamily: 'serif'}}>ॐ</div>
        <div className="absolute top-80 right-1/6 text-7xl font-bold bg-gradient-to-r from-red-300 via-pink-300 to-purple-300 bg-clip-text text-transparent opacity-15 animate-bounce drop-shadow-2xl" style={{animationDelay: '1.5s', animationDuration: '5s', fontFamily: 'serif'}}>ॐ</div>
        <div className="absolute bottom-60 left-1/4 text-6xl font-bold bg-gradient-to-r from-yellow-300 via-orange-300 to-red-300 bg-clip-text text-transparent opacity-25 animate-bounce drop-shadow-2xl" style={{animationDelay: '3s', animationDuration: '6s', fontFamily: 'serif'}}>ॐ</div>
        
        {/* Floating lotus petals */}
        <div className="absolute top-40 left-20 text-5xl text-pink-300 opacity-30 animate-pulse">🪷</div>
        <div className="absolute top-96 right-32 text-4xl text-rose-300 opacity-25 animate-pulse delay-1000">🪷</div>
        <div className="absolute bottom-80 right-1/4 text-6xl text-orange-300 opacity-20 animate-pulse delay-2000">🪷</div>
        
        {/* Divine flames */}
        <div className="absolute top-52 right-40 text-3xl text-orange-400 opacity-40 animate-bounce delay-500">🔥</div>
        <div className="absolute bottom-96 left-40 text-4xl text-red-400 opacity-35 animate-bounce delay-1500">🔥</div>
      </div>

      {/* Premium Header with Royal Design */}
      <header className="sticky top-0 z-50 w-full border-b-2 border-gradient-to-r from-orange-200 via-red-200 to-pink-200 bg-gradient-to-r from-white/95 via-orange-50/95 to-rose-50/95 backdrop-blur-xl shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-100/20 via-red-100/20 to-pink-100/20"></div>
        <div className="container flex h-24 items-center space-x-6 relative">
          
          {/* Royal Logo Design */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 p-4 rounded-full shadow-2xl border-2 border-white/50 backdrop-blur-sm">
              <Icons.logo className="h-10 w-10 text-white drop-shadow-lg" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full"></div>
            </div>
            {/* Divine crown effect */}
            <Crown className="absolute -top-2 -right-2 h-6 w-6 text-yellow-500 drop-shadow-lg animate-bounce" />
          </div>
          
          {/* Premium Brand Identity */}
          <div className="flex flex-col space-y-1">
            <div className="flex items-center space-x-3">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-700 via-red-600 to-pink-600 bg-clip-text text-transparent drop-shadow-sm" style={{fontFamily: 'serif'}}>
                PujaConnect
              </h1>
              <Gem className="h-6 w-6 text-orange-500 animate-pulse" />
            </div>
            <div className="flex items-center space-x-2">
              <p className="text-lg text-orange-800 font-semibold tracking-wider" style={{fontFamily: 'serif'}}>पूजा कनेक्ट</p>
              <span className="text-xs bg-gradient-to-r from-orange-500 to-red-500 text-white px-2 py-1 rounded-full font-medium">PREMIUM</span>
            </div>
          </div>
          
          {/* Sacred Blessing with Enhanced Design */}
          <div className="ml-auto hidden lg:flex items-center space-x-4 bg-gradient-to-r from-orange-100/80 to-red-100/80 px-6 py-3 rounded-full border border-orange-200 shadow-lg backdrop-blur-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              <Flame className="h-5 w-5 text-orange-600 animate-pulse" />
              <span className="text-lg font-bold text-orange-800" style={{fontFamily: 'serif'}}>श्री गणेशाय नमः</span>
              <Flame className="h-5 w-5 text-red-600 animate-pulse" />
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 pb-24 relative z-20">
        <div className="container py-12 space-y-16">
          
          {/* Premium Search Experience */}
          <div className="relative max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-orange-800 mb-2" style={{fontFamily: 'serif'}}>आपकी आध्यात्मिक यात्रा शुरू करें</h2>
              <p className="text-orange-600">Begin Your Spiritual Journey</p>
            </div>
            
            <form onSubmit={handleSearch} className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 rounded-full blur opacity-40 animate-pulse"></div>
              <div className="relative bg-white/95 backdrop-blur-xl rounded-full border-2 border-orange-300/50 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-50/50 via-red-50/50 to-pink-50/50"></div>
                <div className="relative flex items-center">
                  <div className="pl-8 pr-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-l-full">
                    <Search className="h-7 w-7" />
                  </div>
                  <Input
                    placeholder="खोजें... Temples, Pandits, Poojas, Samagri, Spiritual Services..."
                    className="flex-1 px-6 py-6 bg-transparent border-none text-lg placeholder:text-orange-400/80 focus:ring-0 focus:outline-none font-medium"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <div className="pr-8 py-2">
                    <Button type="submit" size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full px-8 font-semibold shadow-lg">
                      खोजें
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Divine Mantra Sanctuary */}
          <Card className="relative overflow-hidden border-2 border-orange-300/50 shadow-2xl bg-gradient-to-br from-white via-orange-50 to-rose-50 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-100/20 via-red-100/20 to-pink-100/20"></div>
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400"></div>
            
            <CardContent className="relative p-12 text-center">
              {/* Sacred Header */}
              <div className="mb-8">
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-red-400 rounded-full"></div>
                  <Star className="h-8 w-8 text-orange-500 animate-pulse drop-shadow-lg" />
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-orange-700 via-red-600 to-pink-600 bg-clip-text text-transparent" style={{fontFamily: 'serif'}}>
                    आज का पावन मंत्र
                  </h3>
                  <Star className="h-8 w-8 text-red-500 animate-pulse drop-shadow-lg" />
                  <div className="w-16 h-1 bg-gradient-to-r from-red-400 to-pink-400 rounded-full"></div>
                </div>
                <p className="text-orange-600 text-lg font-medium">Sacred Mantra of the Day</p>
              </div>

              {/* Mantra Display */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 p-8 rounded-3xl border border-orange-200/50 shadow-inner mb-8 min-h-[220px] flex flex-col justify-center">
                {loadingMantra ? (
                   <div className="flex flex-col items-center gap-4">
                        <Loader2 className="h-8 w-8 text-primary animate-spin" />
                        <p className="text-muted-foreground">Generating a divine mantra for you...</p>
                    </div>
                ) : mantraOfTheDay ? (
                  <>
                    <p className="text-4xl font-bold text-red-800 mb-4 leading-relaxed drop-shadow-sm" style={{fontFamily: 'serif', letterSpacing: '2px'}}>
                      {mantraOfTheDay.mantra}
                    </p>
                    <div className="flex items-center justify-center space-x-2 mb-4">
                      <div className="w-8 h-0.5 bg-gradient-to-r from-orange-400 to-red-400"></div>
                      <Gem className="h-4 w-4 text-orange-500" />
                      <div className="w-8 h-0.5 bg-gradient-to-r from-red-400 to-pink-400"></div>
                    </div>
                    <p className="text-xl text-orange-700 italic font-medium">
                      "{mantraOfTheDay.translation}"
                    </p>
                  </>
                ) : (
                  <p className="text-muted-foreground">Could not load mantra. Please try again later.</p>
                )}
              </div>

              {/* Premium Play Button (Disabled for now) */}
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-full blur opacity-30 animate-pulse"></div>
                <Button 
                  size="lg"
                  className="relative bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 hover:from-orange-700 hover:via-red-700 hover:to-pink-700 text-white font-bold py-4 px-12 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 border-2 border-white/20"
                  disabled={true}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-full"></div>
                  <Play className="h-6 w-6 mr-3" />
                  <span className="text-lg">Listen (Coming Soon)</span>
                </Button>
              </div>

              {/* Sacred decoration */}
              <div className="flex justify-center space-x-8 mt-8">
                <div className="text-4xl text-orange-400 opacity-60 animate-bounce">🪔</div>
                <div className="text-5xl text-red-400 opacity-70 animate-pulse">🕉️</div>
                <div className="text-4xl text-pink-400 opacity-60 animate-bounce delay-1000">🪔</div>
              </div>
            </CardContent>
          </Card>

          {/* Luxurious Banner Carousel */}
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-orange-700 via-red-600 to-pink-600 bg-clip-text text-transparent mb-2" style={{fontFamily: 'serif'}}>
                Divine Experiences
              </h3>
              <p className="text-orange-600 font-medium">पवित्र अनुभव</p>
            </div>
            
            <Carousel 
              className="w-full" 
              opts={{ loop: true }}
              plugins={[
                Autoplay({
                  delay: 6000,
                }),
              ]}
            >
              <CarouselContent>
                {festivalBanners.map((banner, index) => (
                  <CarouselItem key={banner.id}>
                    <Card className="overflow-hidden border-2 border-orange-300/50 shadow-2xl">
                      <CardContent className="p-0">
                        <div className="relative aspect-[21/10] w-full">
                          <Image
                            src={banner.imageUrl}
                            alt={banner.title}
                            fill
                            className="object-cover"
                            data-ai-hint={banner.hint}
                          />
                          
                          {/* Premium overlay with sacred elements */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-orange-900/30 via-red-900/20 to-transparent" />
                          
                          {/* Divine corner decorations */}
                          <div className="absolute top-6 right-6 text-yellow-300 text-6xl opacity-70 animate-pulse drop-shadow-2xl">🕉️</div>
                          <div className="absolute top-6 left-6 text-orange-300 text-5xl opacity-60 animate-bounce">🪔</div>
                          <div className="absolute bottom-6 right-6 text-pink-300 text-4xl opacity-50 animate-pulse delay-1000">🪷</div>
                          
                          {/* Sacred geometry overlay */}
                          <div className="absolute top-20 right-20 opacity-20">
                            <SacredPattern className="w-32 h-32 text-white animate-spin" style={{animationDuration: '30s'}} />
                          </div>

                          <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                            {/* Premium indicator */}
                            <div className="flex items-center space-x-3 mb-4">
                              <div className="flex space-x-1">
                                <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-red-400 rounded-full animate-pulse"></div>
                                <div className="w-3 h-3 bg-gradient-to-r from-red-400 to-pink-400 rounded-full animate-pulse delay-300"></div>
                                <div className="w-3 h-3 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full animate-pulse delay-600"></div>
                              </div>
                              <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 px-3 py-1 font-semibold">
                                PREMIUM
                              </Badge>
                            </div>
                            
                            <h3 className="text-5xl font-bold font-serif mb-3 drop-shadow-2xl">
                              {banner.title}
                            </h3>
                            <p className="text-xl text-yellow-100 mb-8 font-medium max-w-2xl drop-shadow-lg">
                              {banner.subtitle}
                            </p>
                            
                            <Button 
                              asChild 
                              size="lg"
                              className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 hover:from-orange-700 hover:via-red-700 hover:to-pink-700 text-white font-bold py-4 px-10 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 border-2 border-white/20"
                            >
                              <Link href={banner.href}>
                                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-full"></div>
                                <span className="text-lg">दर्शन करें</span>
                                <Crown className="h-5 w-5 ml-3" />
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-6 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white border-white/20 shadow-xl" />
              <CarouselNext className="right-6 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white border-white/20 shadow-xl" />
            </Carousel>
          </div>

          {/* AI Assistant with Royal Treatment */}
          <div className="bg-gradient-to-r from-white via-orange-50 to-rose-50 rounded-3xl p-4 border-2 border-orange-300/50 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-100/20 via-red-100/20 to-pink-100/20"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400"></div>
            <div className="relative">
              <AIPoojaAssistant />
            </div>
          </div>
          
          {/* Premium Services Showcase */}
          <div className="space-y-10">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-400 rounded-full"></div>
                <Crown className="h-8 w-8 text-orange-600 animate-pulse" />
                <div className="w-20 h-1 bg-gradient-to-r from-red-400 to-pink-400 rounded-full"></div>
              </div>
              
              <h2 className="text-5xl font-bold bg-gradient-to-r from-orange-700 via-red-600 to-pink-600 bg-clip-text text-transparent drop-shadow-sm" style={{fontFamily: 'serif'}}>
                हमारी दिव्य सेवाएं
              </h2>
              <p className="text-2xl text-orange-700 font-semibold">Our Divine Services</p>
              <p className="text-orange-600 max-w-2xl mx-auto">Experience the finest spiritual services with our premium offerings designed for the discerning devotee</p>
              
              <div className="flex justify-center space-x-2 mt-6">
                <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-400 rounded-full"></div>
                <div className="w-12 h-1 bg-gradient-to-r from-red-400 to-pink-400 rounded-full"></div>
                <div className="w-8 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full"></div>
                <div className="w-4 h-1 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full"></div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {CATEGORIES.map((category, index) => (
                <Link href={`/category/${category.id}`} key={category.id} className="group">
                  <Card className="relative text-center hover:shadow-2xl transition-all duration-700 cursor-pointer h-full bg-gradient-to-br from-white via-orange-50 to-rose-50 border-2 border-orange-200/50 hover:border-orange-400/80 transform hover:scale-105 hover:-translate-y-3 overflow-hidden">
                    
                    {/* Premium shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    
                    {/* Sacred geometry background */}
                    <div className="absolute inset-0 opacity-5">
                      <SacredPattern className="w-full h-full text-orange-600" />
                    </div>
                    
                    {/* Divine aura effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-300/0 via-red-300/0 to-pink-300/0 group-hover:from-orange-300/20 group-hover:via-red-300/20 group-hover:to-pink-300/20 rounded-lg transition-all duration-700"></div>
                    
                    <CardContent className="relative p-8 flex flex-col items-center justify-center gap-4 aspect-square">
                      
                      {/* Premium Icon Treatment */}
                      <div className="relative">
                        {/* Divine glow */}
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-all duration-700 scale-150"></div>
                        
                        {/* Icon container */}
                        <div className="relative bg-gradient-to-br from-orange-100 via-red-100 to-pink-100 group-hover:from-orange-500 group-hover:via-red-500 group-hover:to-pink-500 p-6 rounded-full transition-all duration-700 border-2 border-orange-200/50 group-hover:border-white/50 shadow-xl">
                          
                          {/* Inner divine light */}
                          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                          
                          <category.icon className="relative h-10 w-10 text-orange-700 group-hover:text-white transition-all duration-700 transform group-hover:scale-125 drop-shadow-lg" />
                          
                          {/* Sacred sparkles */}
                          <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                            <Star className="h-4 w-4 text-yellow-400 animate-spin" />
                          </div>
                        </div>
                      </div>
                      
                      {/* Enhanced Category Title */}
                      <div className="text-center space-y-2">
                        <span className="text-base font-bold text-center text-orange-800 group-hover:text-red-700 transition-colors duration-500 leading-tight block" style={{fontFamily: 'serif'}}>
                          {category.title}
                        </span>
                        
                        {/* Sacred dots indicator */}
                        <div className="flex justify-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                          <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                          <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse delay-150"></div>
                          <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse delay-300"></div>
                        </div>
                        
                        {/* Premium badge */}
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                          <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs border-0 px-2 py-1">
                            DIVINE
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Divine Features Section */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <Card className="text-center bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="text-6xl mb-4">🏛️</div>
                <h3 className="text-xl font-bold text-orange-800 mb-2" style={{fontFamily: 'serif'}}>Live Temple Darshan</h3>
                <p className="text-orange-600">Experience divine presence from sacred temples across India</p>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-gradient-to-br from-red-50 to-pink-50 border-2 border-red-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="text-6xl mb-4">👨‍💼</div>
                <h3 className="text-xl font-bold text-red-800 mb-2" style={{fontFamily: 'serif'}}>Expert Pandits</h3>
                <p className="text-red-600">Connect with learned priests for authentic rituals and ceremonies</p>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-gradient-to-br from-pink-50 to-purple-50 border-2 border-pink-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="text-6xl mb-4">🧘‍♀️</div>
                <h3 className="text-xl font-bold text-pink-800 mb-2" style={{fontFamily: 'serif'}}>Spiritual Guidance</h3>
                <p className="text-pink-600">Personalized spiritual guidance for your devotional journey</p>
              </CardContent>
            </Card>
          </div>

          {/* Sacred Footer Quote */}
          <div className="text-center py-12 bg-gradient-to-r from-orange-50 via-red-50 to-pink-50 rounded-3xl border border-orange-200/50 shadow-inner">
            <div className="space-y-4">
              <div className="text-6xl text-orange-500 opacity-60">🕉️</div>
              <p className="text-2xl font-bold text-orange-800" style={{fontFamily: 'serif'}}>
                सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः
              </p>
              <p className="text-lg text-orange-600 italic font-medium">
                "May all beings be happy, may all beings be free from illness"
              </p>
              <div className="flex justify-center space-x-4 mt-6">
                <div className="text-3xl text-orange-400 animate-pulse">🪔</div>
                <div className="text-3xl text-red-400 animate-pulse delay-500">🪔</div>
                <div className="text-3xl text-pink-400 animate-pulse delay-1000">🪔</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <BhaktAI />
      <MainNav items={NAV_ITEMS} />
    </div>
  );
}
