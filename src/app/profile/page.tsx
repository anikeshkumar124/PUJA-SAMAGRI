
"use client";

import Link from 'next/link';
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
    LogOut,
    Repeat
} from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import MainNav from '@/components/main-nav';
import { NAV_ITEMS } from '@/lib/nav';

const profileSections = [
    { title: 'My Bookings', icon: Calendar, href: '/my-bookings' },
    { title: 'My Donations', icon: Heart, href: '/my-donations' },
    { title: 'My Orders', icon: ShoppingBag, href: '/my-orders' },
    { title: 'My Consultations', icon: MessageSquare, href: '/my-consultations' },
    { title: 'My Trips', icon: Map, href: '/my-trips' },
    { title: 'Jaap History', icon: Repeat, href: '/jaap/history' },
    { title: 'My Wellness', icon: Sprout, href: '/my-wellness' },
    { title: 'My Matches', icon: HeartHandshake, href: '/matrimony/matches' },
    { title: 'Karma Points', icon: Star, href: '/karma-points' },
    { title: 'Settings', icon: Settings, href: '/settings' },
];

function AuthContent() {
    const { user, logout } = useAuth();
    
    return (
        <div className="space-y-6">
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <Avatar className="h-20 w-20 border-2 border-primary">
                <AvatarImage src={user?.avatar || "https://placehold.co/100x100.png"} alt="User Avatar" data-ai-hint="user avatar" />
                <AvatarFallback>{user?.name?.[0].toUpperCase() ?? 'U'}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-bold font-headline">{user?.name ?? 'Devotee User'}</h2>
                <p className="text-sm text-muted-foreground">{user?.email ?? 'devotee@email.com'}</p>
                <p className="text-sm text-muted-foreground">{user?.phone ?? '+91 98765 43210'}</p>
              </div>
              <Button variant="outline" size="sm">Edit Profile</Button>
            </CardContent>
          </Card>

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
          
          <Card>
             <CardContent className="p-2">
                <Button onClick={logout} variant="ghost" className="w-full justify-start p-4 text-destructive hover:text-destructive hover:bg-destructive/10">
                    <LogOut className="h-5 w-5 mr-4" />
                    Logout
                </Button>
             </CardContent>
          </Card>
        </div>
    );
}

function GuestContent() {
    return (
        <Card className="text-center">
            <CardContent className="p-8 space-y-4">
                <User className="h-16 w-16 mx-auto text-muted-foreground" />
                <h2 className="text-2xl font-headline font-bold">Join PujaConnect</h2>
                <p className="text-muted-foreground">
                    Log in or create an account to manage your spiritual journey, bookings, and donations all in one place.
                </p>
                <div className="flex gap-4 justify-center pt-4">
                    <Button asChild className="flex-1">
                        <Link href="/auth">Login</Link>
                    </Button>
                    <Button asChild variant="outline" className="flex-1">
                        <Link href="/auth?tab=signup">Sign Up</Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default function ProfilePage() {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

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
            <div className="container py-6">
                {user ? <AuthContent /> : <GuestContent />}
            </div>
          </main>
    
          <MainNav items={NAV_ITEMS} />
        </div>
      );
}
