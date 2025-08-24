
"use client";

import { useSearchParams } from 'next/navigation';
import { SUB_SUB_CATEGORIES, temples } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, BookOpen, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Suspense } from 'react';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';

  const allRituals = Object.values(SUB_SUB_CATEGORIES.rituals || {}).flat();
  const allSamagri = Object.values(SUB_SUB_CATEGORIES.samagri || {}).flat();

  const filteredRituals = allRituals.filter(
    (item) => item.title.toLowerCase().includes(query)
  );

  const filteredSamagri = allSamagri.filter(
    (item) => item.title.toLowerCase().includes(query) || item.description?.toLowerCase().includes(query)
  );
  
  const filteredTemples = temples.filter(
    (item) => item.name.toLowerCase().includes(query) || item.location.toLowerCase().includes(query)
  );

  const hasResults = filteredRituals.length > 0 || filteredSamagri.length > 0 || filteredTemples.length > 0;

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
          <h1 className="text-2xl font-headline font-bold text-foreground">
            Search Results for "{query}"
          </h1>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6 space-y-8">
          {hasResults ? (
            <>
              {filteredRituals.length > 0 && (
                <section>
                  <h2 className="text-2xl font-headline font-bold mb-4">Poojas & Rituals</h2>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredRituals.map((item) => (
                      <Card key={item.id} className="flex flex-col">
                        <CardHeader className="flex-row items-center gap-4 space-y-0">
                          <item.icon className="h-10 w-10 text-primary" />
                          <div>
                            <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardFooter className="flex justify-between items-center mt-auto">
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
                </section>
              )}

              {filteredSamagri.length > 0 && (
                <section>
                  <h2 className="text-2xl font-headline font-bold mb-4">Samagri & Kits</h2>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredSamagri.map((item) => (
                      <Card key={item.id} className="flex flex-col">
                        {item.imageUrl && (
                          <div className="relative aspect-square w-full overflow-hidden rounded-t-lg">
                            <Image
                              src={item.imageUrl}
                              alt={item.title}
                              fill
                              className="object-cover"
                              data-ai-hint={item.imageHint}
                            />
                          </div>
                        )}
                        <CardHeader>
                          <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                          {item.description && <CardDescription>{item.description}</CardDescription>}
                        </CardHeader>
                        <CardFooter className="flex justify-between items-center mt-auto">
                          <span className="text-lg font-bold text-primary">{item.price}</span>
                          <Button variant="outline">
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Add to Cart
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </section>
              )}
              
              {filteredTemples.length > 0 && (
                 <section>
                  <h2 className="text-2xl font-headline font-bold mb-4">Temples</h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredTemples.map((item) => (
                      <Card key={item.id} className="flex flex-col">
                         <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
                            <Image
                              src={item.imageUrl}
                              alt={item.name}
                              fill
                              className="object-cover"
                              data-ai-hint="temple india"
                            />
                          </div>
                        <CardHeader>
                          <CardTitle className="font-headline text-lg">{item.name}</CardTitle>
                          <CardDescription>{item.location}</CardDescription>
                        </CardHeader>
                         <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center mt-auto">
                           <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                              Donate Now
                            </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                 </section>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No results found for "{query}".</p>
              <p className="text-sm text-muted-foreground mt-2">Try searching for something else.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchResults />
        </Suspense>
    )
}
