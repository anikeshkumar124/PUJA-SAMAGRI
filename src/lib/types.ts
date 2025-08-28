

import { type LucideIcon } from 'lucide-react';

export interface Pooja {
  id: string;
  name: string;
  time: string;
  description: string;
}

export interface Festival {
  id: string;
  name: string;
  description: string;
  fullDate: string; // YYYY-MM-DD for date-fns
}

export interface Temple {
  id: string;
  name: string;
  location: string;
  description: string;
  imageUrl: string;
}

export interface Prasad {
    id: string;
    templeId: string;
    name: string;
    description: string;
    price: number;
    shelfLife: string;
    imageUrl: string;
}

export interface Goshala {
  id: string;
  name: string;
  location: string;
  description: string;
  imageUrl: string;
  cows: number;
}

export interface Astrologer {
  id: string;
  name: string;
  langs: string[];
  expertise: string[];
  experience: number;
  pricePerMin: number;
  rating: number;
  reviews: number;
  online: boolean;
  imageUrl: string;
}

export interface Guide {
  guideId: string;
  name: string;
  languages: string[];
  tradition: string;
  experience: number;
  specialization: string[];
  rating: number;
  reviews: number;
  fees: Record<"15" | "30" | "60", number>;
  online: boolean;
  imageUrl: string;
}

export interface Consultation {
  bookingId: string;
  guide: {
    id: string;
    name: string;
    tradition: string;
    imageUrl: string;
  };
  type: string;
  dateTime: string;
  duration: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  meetingLink: string;
  payment: {
    amount: number;
    status: 'paid';
  };
  deliverables?: {
    pdf?: string;
    recording?: string;
  };
}

export interface MatrimonyProfile {
    uid: string;
    profile: {
        name: string;
        dob: string;
        gender: 'male' | 'female';
        city: string;
        heightCm: number;
        education: string;
        profession: string;
        diet: 'Vegetarian' | 'Vegan' | 'Other';
        templeGoing: boolean;
        yoga: boolean;
        photos: string[];
        verified: {
            phone: boolean;
            id: boolean;
        };
    };
}

export interface CartoonEpisode {
  id: string;
  videoId: string;
  title: string;
  thumbnail: string;
  description: string;
}

export interface Reel {
    id: string;
    permalink: string;
    category: 'Satsang' | 'Mantra' | 'Darshan' | 'Wisdom';
}


export type FavoriteItemType = 'poojas' | 'mantras' | 'festivals' | 'temples';

export interface Favorites {
  poojas: string[];
  mantras: string[];
  festivals: string[];
  temples: string[];
}

export interface Category {
  id: string;
  title: string;
  icon: LucideIcon;
}

export interface SubCategory {
  id: string;
  title: string;
  icon: LucideIcon;
}

export interface SubSubCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  description?: string;
  price?: string;
  duration?: string;
  imageUrl?: string;
  imageHint?: string;
  rating?: number;
  reviews?: number;
  tags?: string[];
}

export interface Destination {
  slug: string;
  title: string;
  state: string;
  bestMonths: string[];
  about: string;
  templeRules: string[];
  coords: { lat: number; lng: number };
  coverUrl: string;
}

export interface TravelPackage {
  id: string;
  destination: string;
  name: string;
  durationDays: number;
  startingFrom: number;
  inclusions: string[];
  exclusions: string[];
  itinerary: { day: number; title: string }[];
  options: { stay: string[] };
  addons: { id: string; name: string; price: number }[];
  operator: { id: string; name: string; verified: boolean };
  rating: number;
  imageUrl: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  bestTime: string;
  highlights: string[];
}

export interface Booking {
  bookingId: string;
  packageId: string;
  userId: string;
  dates: { start: string; end: string };
  travelers: { name: string; age: number; idType: string }[];
  choices: { transport: string; stay: string; addons: string[] };
  amount: { base: number; addons: number; tax: number; total: number };
  payment: { mode: string; status: string; txnId: string };
  status: 'confirmed' | 'pending' | 'cancelled';
  qrPass: string;
}


export interface Mantra {
  id: string;
  name: string;
  mantra: string;
  translation: string;
  audioUrl: string;
}

// New Types for Learning Module
export type AccessLevel = 'free' | 'premium';

export interface Scripture {
  id: string;
  title: string;
  description: string;
  access: AccessLevel;
  imageUrl: string;
  hint: string;
}

export interface AudioVideoContent {
  id: string;
  title: string;
  type: 'Bhajan' | 'Kirtan' | 'Live Aarti' | 'Podcast' | 'Discourse';
  access: AccessLevel;
  source: 'youtube' | 'custom';
  sourceId: string;
  imageUrl: string;
  hint: string;
}

export interface Course {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  access: AccessLevel;
  modules: number;
  duration: string;
  imageUrl: string;
  hint: string;
}

export interface KidsContent {
  id: string;
  title: string;
  type: 'Animation' | 'Quiz' | 'Story';
  access: AccessLevel;
  episodes: number;
  imageUrl: string;
  hint: string;
}

export interface LearningContent {
  scriptures: Scripture[];
  videoAudio: AudioVideoContent[];
  courses: Course[];
  kidsFamily: KidsContent[];
}

// YOGA & MEDITATION MODULE TYPES

export interface YogaPractice {
  id: string;
  type: 'video' | 'audio';
  title: string;
  durationMin: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  tags: string[];
  mediaUrl: string;
  thumbnailUrl: string;
  isPremium: boolean;
  category: 'yoga' | 'meditation' | 'breathwork';
}

export interface YogaCourse {
    id: string;
    title: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    category: 'beginner' | 'advanced' | 'lifestyle';
    durationDays: number;
    isPremium: boolean;
    instructor: { name: string; org: string };
    syllabus: { day: number; lesson_id: string }[];
    languages: string[];
    imageUrl: string;
}

export interface LiveClass {
    id: string;
    title: string;
    startTimeUtc: string;
    durationMin: number;
    priceInr: number;
    platform: 'zoom' | 'youtube';
    instructor: { name: string; rating: number, imageUrl: string };
    isPremiumIncluded: boolean;
}

export interface Retreat {
    id: string;
    title: string;
    location: { name: string; city: string; };
    dates: { start: string; end: string };
    priceInr: number;
    imageUrl: string;
}

export interface MeditationTool {
    id: string;
    title: string;
    type: 'Guided' | 'Timer' | 'Soundscape';
    icon: LucideIcon;
    description: string;
}

// AYURVEDA KIT STORE TYPES
export interface AyurvedaKit {
  id: string;
  title: string;
  priceINR: number;
  shortBenefit: string;
  ingredients: string[];
  doshaTags: string[];
  howToUse: string[];
  routine: string[];
  cautions: string[];
  imageUrl: string;
}
