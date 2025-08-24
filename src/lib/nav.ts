
import type { ComponentType } from 'react';
import { 
  Home, 
  Sparkles, 
  Video,
  ShoppingBag, 
  User,
} from 'lucide-react';

export type NavID = 'home' | 'book-pooja' | 'reels' | 'shop' | 'profile';

export interface NavItem {
  id: NavID;
  label: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home, href: '/' },
  { id: 'book-pooja', label: 'Book Pooja', icon: Sparkles, href: '/book-puja' },
  { id: 'reels', label: 'Reels', icon: Video, href: '/reels' },
  { id: 'shop', label: 'Shop', icon: ShoppingBag },
  { id: 'profile', label: 'Profile', icon: User },
];
