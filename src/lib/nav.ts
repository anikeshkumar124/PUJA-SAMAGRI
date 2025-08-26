
import type { ComponentType } from 'react';
import { 
  Home, 
  Sparkles, 
  ShoppingBag, 
  User,
  HeartHandshake,
  Map,
  Sprout,
} from 'lucide-react';

export type NavID = 'home' | 'book-pooja' | 'shop' | 'matrimony' | 'profile' | 'travel' | 'wellness';

export interface NavItem {
  id: NavID;
  label: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home, href: '/' },
  { id: 'book-pooja', label: 'Book Pooja', icon: Sparkles, href: '/book-puja' },
  { id: 'wellness', label: 'Wellness', icon: Sprout, href: '/yoga-meditation' },
  { id: 'travel', label: 'Travel', icon: Map, href: '/travel' },
  { id: 'matrimony', label: 'Matrimony', icon: HeartHandshake, href: '/matrimony' },
  { id: 'profile', label: 'Profile', icon: User },
];

    