
"use client"

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { SUB_SUB_CATEGORIES } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';

export default function BookPujaPage() {
    const allRituals = Object.values(SUB_SUB_CATEGORIES.rituals || {}).flat();
  
    if (!allRituals) {
      notFound();
    }
  
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
          <div className="container flex h-16 items-center space-x-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">Back to Home</span>
              </Link>
            </Button>
            <div className="flex items-center space-x-2">
              <Icons.logo className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-headline font-bold text-foreground">
                Book a Pooja or Pandit
              </h1>
            </div>
          </div>
        </header>
  
        <main className="flex-1 p-4">
          <div className="container py-6 space-y-6">
            <div className="text-center">
                <h2 className="text-3xl font-headline font-bold">Choose a Service</h2>
                <p className="text-muted-foreground mt-2">
                    Select the pooja or ritual you would like to book.
                </p>
            </div>
            {allRituals.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {allRituals.map((item) => (
                  <Card key={item.id} className="flex flex-col">
                     <CardHeader className="flex-row items-center gap-4 space-y-0">
                        <item.icon className="h-10 w-10 text-primary" />
                        <div>
                          <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                          {item.description && <CardDescription>{item.description}</CardDescription>}
                        </div>
                     </CardHeader>
                     <CardContent className="flex-grow">
                        {/* Placeholder for more details */}
                     </CardContent>
                     <CardFooter className="flex justify-between items-center">
                      <span className="text-lg font-bold text-primary">{item.price ?? 'Contact for price'}</span>
                       <Button asChild variant="outline">
                           <Link href={`/booking/${item.id}`}>
                             <BookOpen className="mr-2 h-4 w-4" />
                             Book Now
                           </Link>
                       </Button>
                     </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No services found.</p>
                <p className="text-sm text-muted-foreground mt-2">Please check back later.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }
