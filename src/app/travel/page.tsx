
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Map, 
  Search, 
  Star, 
  Bot, 
  Calendar as CalendarIcon, 
  IndianRupee, 
  ShieldCheck, 
  HeartHandshake, 
  HandPlatter,
  Clock,
  Users,
  Accessibility,
  Heart,
  Volume2,
  PlayCircle,
  BookOpen,
  Flower2,
  Sunrise,
  Moon,
  MapPin,
  Phone,
  Wifi,
  Car,
  Utensils,
  Loader2,
  Building,
} from 'lucide-react';
import { format } from 'date-fns';
import BhaktAI from '@/components/bhakt-ai';
import { Button } from '@/components/ui/button';
import { suggestDestinations } from '@/app/actions';
import { useDebounce } from '@/hooks/use-debounce';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from '@/lib/utils';


// Mock data for travel packages
const travelPackages = [
  {
    id: 1,
    name: "Kedarnath Dham Yatra",
    imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=500&h=300&fit=crop",
    durationDays: 5,
    startingFrom: 25000,
    rating: 4.8,
    operator: { name: "Sacred Journeys" },
    highlights: ["Helicopter service", "Premium darshan", "Satvik meals"],
    difficulty: "Moderate",
    bestTime: "May-June, Sep-Oct"
  },
  {
    id: 2,
    name: "Char Dham Yatra Complete",
    imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=500&h=300&fit=crop",
    durationDays: 12,
    startingFrom: 45000,
    rating: 4.9,
    operator: { name: "Himalayan Pilgrim" },
    highlights: ["All 4 dhams", "Senior-friendly", "Medical support"],
    difficulty: "Challenging",
    bestTime: "May-June, Sep-Oct"
  },
  {
    id: 3,
    name: "Varanasi Ganga Aarti",
    imageUrl: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=500&h=300&fit=crop",
    durationDays: 3,
    startingFrom: 12000,
    rating: 4.7,
    operator: { name: "Kashi Seva Trust" },
    highlights: ["Front row aarti", "Boat ride", "Temple guide"],
    difficulty: "Easy",
    bestTime: "Oct-Mar"
  }
];

const quickChips = [
  { name: "Char Dham", icon: "🏔️" },
  { name: "Jyotirlinga", icon: "🔱" },
  { name: "Shakti Peeth", icon: "🌺" },
  { name: "South Temples", icon: "🏛️" },
  { name: "Ganga Aarti", icon: "🪔" },
  { name: "Weekend Trips", icon: "⭐" }
];

const devotionalFeatures = [
  { icon: <Sunrise className="h-4 w-4" />, text: "Early darshan slots" },
  { icon: <Moon className="h-4 w-4" />, text: "Night aarti included" },
  { icon: <Flower2 className="h-4 w-4" />, text: "Fresh prasad delivery" },
  { icon: <BookOpen className="h-4 w-4" />, text: "Scripture reading" }
];

// INR formatter
const inr = (n) => new Intl.NumberFormat("en-IN").format(n);

// Enhanced Decorative divider with Om symbol and chanting
function OmDivider({ label }: { label?: string }) {
  const [isChanting, setIsChanting] = useState(false);
  
  return (
    <div className="relative my-12 flex items-center justify-center">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-orange-300/60 to-transparent" />
      <div className="absolute -top-6 flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-50 to-yellow-50 px-6 py-3 shadow-lg border border-orange-200/50">
        <span className="text-2xl animate-pulse">🕉️</span>
        <span className="text-lg font-bold text-orange-700 font-serif">
          {label ?? "ॐ नमः शिवाय"}
        </span>
        <button 
          onClick={() => setIsChanting(!isChanting)}
          className="ml-2 p-1 rounded-full hover:bg-orange-100 transition-colors"
          title="Play Om chanting"
        >
          {isChanting ? <Volume2 className="h-4 w-4 text-orange-600" /> : <PlayCircle className="h-4 w-4 text-orange-600" />}
        </button>
      </div>
    </div>
  );
}

// Enhanced Package Card
function PackageCard({ pkg }: { pkg: any }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-orange-100 h-full flex flex-col">
      {/* Image Header */}
      <div className="relative h-48 overflow-hidden">
        <img src={pkg.imageUrl} alt={pkg.name} className="w-full h-full object-cover" />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          {pkg.rating}
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <div className="flex items-center gap-2 text-white text-sm">
            <Clock className="h-4 w-4" />
            <span>{pkg.durationDays} Days Journey</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            pkg.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
            pkg.difficulty === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {pkg.difficulty}
          </span>
          <span className="text-xs text-gray-500">Best: {pkg.bestTime}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 font-serif">{pkg.name}</h3>
        
        <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
          <ShieldCheck className="h-4 w-4 text-green-600" />
          <span>{pkg.operator.name}</span>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 mb-4">
          {pkg.highlights.map((highlight: string, idx: number) => (
            <span key={idx} className="bg-orange-50 text-orange-700 px-2 py-1 rounded-md text-xs font-medium">
              {highlight}
            </span>
          ))}
        </div>

        {/* Price and CTA */}
        <div className="mt-auto flex items-center justify-between">
          <div className="text-left">
            <div className="text-xs text-gray-500">Starting from</div>
            <div className="text-2xl font-bold text-orange-600 flex items-center gap-1">
              <IndianRupee className="h-5 w-5" />
              {inr(pkg.startingFrom)}
            </div>
          </div>
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg">
            View Darshan
          </button>
        </div>
      </div>
    </div>
  );
}

export default function EnhancedDevoteeTravel() {
  const [fontSize, setFontSize] = useState('normal');
  const [bhaktAIQuery, setBhaktAIQuery] = useState('');
  const [isBhaktAIOpen, setIsBhaktAIOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(undefined);

  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggestionLoading, setIsSuggestionLoading] = useState(false);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  
  const handleCreatePlan = () => {
    // This will open BhaktAI with the pre-filled query
    setIsBhaktAIOpen(true);
  }

  useEffect(() => {
    const fetchSuggestions = async () => {
        if (debouncedSearchQuery.length < 2) {
            setSuggestions([]);
            setIsSuggestionsOpen(false);
            return;
        }
        setIsSuggestionLoading(true);
        try {
            const response = await suggestDestinations({ query: debouncedSearchQuery });
            setSuggestions(response.suggestions);
            setIsSuggestionsOpen(response.suggestions.length > 0);
        } catch (error) {
            console.error("Failed to fetch suggestions:", error);
            setSuggestions([]);
            setIsSuggestionsOpen(false);
        } finally {
            setIsSuggestionLoading(false);
        }
    };
    fetchSuggestions();
  }, [debouncedSearchQuery]);

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setIsSuggestionsOpen(false);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 ${fontSize === 'large' ? 'text-lg' : fontSize === 'xl' ? 'text-xl' : 'text-base'}`}>
      {/* Enhanced Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-orange-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="p-2 hover:bg-orange-100 rounded-lg transition-colors">
                <ArrowLeft className="h-5 w-5 text-gray-700" />
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                  <Map className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 font-serif">श्री यात्रा सेवा</h1>
                  <p className="text-sm text-gray-600">Sacred Journeys • Verified Seva</p>
                </div>
              </div>
            </div>

            {/* Accessibility Controls */}
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setFontSize(fontSize === 'normal' ? 'large' : fontSize === 'large' ? 'xl' : 'normal')}
                className="p-2 hover:bg-orange-100 rounded-lg transition-colors"
                title="Increase text size"
              >
                <span className="text-sm font-bold">A+</span>
              </button>
              <div className="w-px h-6 bg-gray-300" />
              <button className="p-2 hover:bg-orange-100 rounded-lg transition-colors" title="Emergency contact">
                <Phone className="h-5 w-5 text-gray-700" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 text-6xl animate-bounce">🪔</div>
          <div className="absolute top-20 right-16 text-4xl animate-pulse">🕉️</div>
          <div className="absolute bottom-20 left-1/4 text-5xl animate-pulse">🏔️</div>
          <div className="absolute bottom-16 right-10 text-3xl animate-bounce">🌺</div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-4 font-serif">
            आपकी पवित्र यात्रा
          </h2>
          <p className="text-xl text-gray-700 mb-2">Your Sacred Journey Begins Here</p>
          <p className="text-gray-600 mb-8">Trusted operators • Satvik accommodations • Divine experiences</p>

          {/* Enhanced Search Card */}
          <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-orange-200 p-6">
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="relative">
                <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Temple or City (e.g., Kedarnath)"
                  className="w-full h-14 pl-12 pr-4 border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:outline-none text-lg"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSuggestionsOpen(true)}
                  onBlur={() => setTimeout(() => setIsSuggestionsOpen(false), 200)}
                />
                 {isSuggestionsOpen && (
                    <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg border z-10 text-left">
                       {isSuggestionLoading ? (
                            <div className="p-4 text-center text-gray-500 flex items-center justify-center"><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Loading...</div>
                       ) : suggestions.length > 0 ? (
                           suggestions.map(suggestion => (
                            <div key={suggestion} onMouseDown={() => handleSuggestionClick(suggestion)} className="p-3 hover:bg-orange-50 cursor-pointer">
                                {suggestion}
                            </div>
                           ))
                       ) : (
                           debouncedSearchQuery.length > 1 && <div className="p-4 text-center text-gray-500">No suggestions found.</div>
                       )}
                    </div>
                )}
              </div>
              <div className="relative">
                 <Popover>
                    <PopoverTrigger asChild>
                    <button
                        className={cn(
                        "w-full h-14 pl-12 pr-4 border-2 border-orange-200 rounded-xl text-lg text-left flex items-center",
                        !date && "text-gray-400"
                        )}
                    >
                         <CalendarIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                         {date ? format(date, "PPP") : <span>Journey Date</span>}
                    </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                    />
                    </PopoverContent>
                </Popover>
              </div>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Devotees (2 Adults)"
                  className="w-full h-14 pl-12 pr-4 border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:outline-none text-lg"
                />
              </div>
            </div>
            
            <button className="w-full md:w-auto bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-12 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl">
              🔍 खोजें - Search Sacred Places
            </button>

            {/* Enhanced Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm">
              {devotionalFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-gray-600">
                  {feature.icon}
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Quick Chips with Icons */}
        <section>
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
            {quickChips.map((chip) => (
              <button
                key={chip.name}
                className="flex items-center gap-2 bg-white hover:bg-orange-50 border-2 border-orange-200 hover:border-orange-400 rounded-full px-6 py-3 whitespace-nowrap transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <span className="text-lg">{chip.icon}</span>
                <span className="font-semibold text-gray-700">{chip.name}</span>
              </button>
            ))}
          </div>
        </section>

        <OmDivider label="श्रेष्ठ यात्रा पैकेज - Top Sacred Packages" />

        {/* Enhanced Packages Grid */}
        <section>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {travelPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </section>

        <OmDivider label="BhaktAI - आपका AI गुरु" />

        {/* Enhanced BhaktAI Section */}
        <section>
          <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-3xl p-8 border-2 border-orange-200 shadow-xl">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Bot className="h-10 w-10 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-gray-900 mb-2 font-serif">BhaktAI आपका व्यक्तिगत गाइड</h3>
                <p className="text-lg text-gray-700 mb-6">
                  Share your spiritual aspirations, and our AI guide will craft a personalized darshan journey with sacred timings, satvik meals, and divine experiences.
                </p>
                
                <div className="flex flex-col md:flex-row gap-3 mb-6">
                  <input
                    type="text"
                    placeholder="🙏 e.g., Plan 5-day Kedarnath with helicopter under ₹30k"
                    className="flex-1 h-14 px-6 border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:outline-none text-lg bg-white/80"
                    value={bhaktAIQuery}
                    onChange={(e) => setBhaktAIQuery(e.target.value)}
                  />
                  <button 
                    onClick={handleCreatePlan}
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 rounded-xl font-bold transition-all duration-200 shadow-lg whitespace-nowrap"
                  >
                    ✨ योजना बनाएं - Create Plan
                  </button>
                </div>

                <div className="flex flex-wrap gap-3">
                  <span className="bg-white/70 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold border border-orange-200">👨‍👩‍👧‍👦 Family-friendly</span>
                  <span className="bg-white/70 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold border border-orange-200">🎁 Prasad delivery</span>
                  <span className="bg-white/70 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold border border-orange-200">🦽 Senior assistance</span>
                  <span className="bg-white/70 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold border border-orange-200">📞 24/7 support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-orange-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Accessibility className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900">सीनियर फ्रेंडली सर्विस</h4>
                <p className="text-gray-600">Special care for elderly devotees</p>
              </div>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2"><Car className="h-4 w-4" /> Comfortable transport</li>
              <li className="flex items-center gap-2"><Heart className="h-4 w-4" /> Medical assistance</li>
              <li className="flex items-center gap-2"><Utensils className="h-4 w-4" /> Easy digestible meals</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-orange-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <HandPlatter className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900">प्रसाद सेवा</h4>
                <p className="text-gray-600">Divine offerings delivered to you</p>
              </div>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2"><Flower2 className="h-4 w-4" /> Fresh temple prasad</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Home delivery available</li>
              <li className="flex items-center gap-2"><Wifi className="h-4 w-4" /> Live darshan updates</li>
            </ul>
          </div>
        </section>
      </div>
      <BhaktAI 
        initialQuery={bhaktAIQuery} 
        isOpen={isBhaktAIOpen} 
        onOpenChange={setIsBhaktAIOpen}
      />
    </div>
  );
}
