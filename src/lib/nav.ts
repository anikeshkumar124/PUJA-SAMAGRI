
import type { ComponentType } from 'react';
import { 
  Home, 
  User,
  Video,
} from 'lucide-react';

export type NavID = 'home' | 'reels' | 'profile';

export interface NavItem {
  id: NavID;
  label: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home, href: '/' },
  { id: 'reels', label: 'Reels', icon: Video, href: '/reels' },
  { id: 'profile', label: 'Profile', icon: User, href: '/profile' },
];
