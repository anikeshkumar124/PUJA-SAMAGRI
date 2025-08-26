
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { 
    ChevronRight, 
    User, 
    Calendar, 
    Heart, 
    ShoppingBag, 
    MessageSquare, 
    Map, 
    Sprout, 
    HeartHandshake, 
    Star, 
    Settings, 
    LogOut 
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import MainNav from '@/components/main-nav';
import { NAV_ITEMS } from '@/lib/nav';
import { Separator } from '@/components/ui/separator';

const profileSections = [
    { title: 'My Bookings', icon: Calendar, href: '/my-bookings' },
    { title: 'My Donations', icon: Heart, href: '/my-donations' },
    { title: 'My Orders', icon: ShoppingBag, href: '/my-orders' },
    { title: 'My Consultations', icon: MessageSquare, href: '/my-consultations' },
    { title: 'My Trips', icon: Map, href: '/my-trips' },
    { title: 'My Wellness', icon: Sprout, href: '/my-wellness' },
    { title: 'My Matches', icon: HeartHandshake, href: '/matrimony/matches' },
    { title: 'Karma Points', icon: Star, href: '/karma-points' },
    { title: 'Settings', icon: Settings, href: '/settings' },
];

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <User className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-headline font-bold text-foreground">
            My Profile
          </h1>
        </div>
      </header>

      <main className="flex-1 pb-24">
        <div className="container py-6 space-y-6">
          {/* User Info Card */}
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <Avatar className="h-20 w-20 border-2 border-primary">
                <AvatarImage src="https://placehold.co/100x100.png" alt="User Avatar" data-ai-hint="user avatar" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-bold font-headline">Devotee User</h2>
                <p className="text-sm text-muted-foreground">devotee@email.com</p>
                <p className="text-sm text-muted-foreground">+91 98765 43210</p>
              </div>
              <Button variant="outline" size="sm">Edit Profile</Button>
            </CardContent>
          </Card>

          {/* Navigation Links */}
          <Card>
            <CardContent className="p-0">
              <ul className="divide-y">
                {profileSections.map((section, index) => (
                  <li key={index}>
                    <Link href={section.href} className="flex items-center p-4 hover:bg-muted/50 transition-colors">
                      <section.icon className="h-5 w-5 mr-4 text-primary" />
                      <span className="flex-1 font-medium">{section.title}</span>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          {/* Logout Button */}
          <Card>
             <CardContent className="p-2">
                <Button variant="ghost" className="w-full justify-start p-4 text-destructive hover:text-destructive hover:bg-destructive/10">
                    <LogOut className="h-5 w-5 mr-4" />
                    Logout
                </Button>
             </CardContent>
          </Card>

        </div>
      </main>

      <MainNav items={NAV_ITEMS} />
    </div>
  );
}
