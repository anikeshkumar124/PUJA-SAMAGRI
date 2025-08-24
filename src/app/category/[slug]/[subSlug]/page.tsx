
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Minus, Plus, ShoppingCart, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

import { SUB_CATEGORIES, SUB_SUB_CATEGORIES } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { SubSubCategory } from '@/lib/types';


interface SubCategoryPageProps {
  params: {
    slug: string;
    subSlug: string;
  };
}

const SamagriCard = ({ item }: { item: SubSubCategory }) => {
    const { toast } = useToast();
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = (item: SubSubCategory, qty: number) => {
        const cart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        const existingItemIndex = cart.items.findIndex((i: any) => i.id === item.id);

        if (existingItemIndex > -1) {
            cart.items[existingItemIndex].quantity += qty;
        } else {
            cart.items.push({
                id: item.id,
                name: item.title,
                price: parseFloat(item.price?.replace('₹', '') || '0'),
                quantity: qty,
                image: item.imageUrl
            });
        }
        
        // In a real app, subtotal calculation would be more robust.
        // For now, we'll omit it from the client-side cart object.

        localStorage.setItem('cart', JSON.stringify(cart));
        
        toast({
            title: "Added to Cart!",
            description: `${item.title} (x${qty}) has been added to your cart.`,
        });
    };
    
    return (
         <Card className="flex flex-col h-full overflow-hidden transition-shadow duration-300 hover:shadow-xl">
            <div className="relative w-full aspect-square">
                {item.imageUrl && (
                    <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        className="object-cover"
                        data-ai-hint={item.imageHint}
                    />
                )}
                 <div className="absolute top-2 left-2 flex flex-col gap-2">
                    {item.tags?.map(tag => (
                        <Badge key={tag} variant={tag === 'BESTSELLER' ? 'default' : 'secondary'}>{tag}</Badge>
                    ))}
                </div>
            </div>
            <CardHeader>
                <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                {item.description && <CardDescription className="text-sm">{item.description}</CardDescription>}
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
                <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <span className="font-bold">{item.rating?.toFixed(1)}</span>
                    <span className="text-xs text-muted-foreground">({item.reviews} reviews)</span>
                </div>
                 <span className="text-xl font-bold text-primary">{item.price}</span>
            </CardContent>
            <CardFooter className="flex flex-col gap-2 items-stretch">
                <div className="flex items-center justify-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                     <Button variant="outline" size="icon" onClick={() => setQuantity(q => Math.min(10, q + 1))}>
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
                 <Button onClick={() => handleAddToCart(item, quantity)}>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                 </Button>
            </CardFooter>
        </Card>
    )
}


export default function SubCategoryPage({ params }: SubCategoryPageProps) {
  const { slug, subSlug } = params;
  const subCategory = SUB_CATEGORIES[slug]?.find((sc) => sc.id === subSlug);
  const items = SUB_SUB_CATEGORIES[slug]?.[subSlug] ?? [];

  if (!subCategory) {
    notFound();
  }

  const isSamagri = slug === 'samagri';
  const isRitual = slug === 'rituals';

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/category/${slug}`}>
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to {subCategory.title}</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <subCategory.icon className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              {subCategory.title}
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6 space-y-6">
          {items.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                isSamagri ? <SamagriCard key={item.id} item={item} /> :
                <Card key={item.id} className="flex flex-col">
                   <CardHeader className="flex-row items-center gap-4 space-y-0">
                      {!isSamagri && <item.icon className="h-10 w-10 text-primary" />}
                      <div>
                        <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                        {item.description && <CardDescription>{item.description}</CardDescription>}
                      </div>
                   </CardHeader>
                   <CardContent className="flex-grow">
                      {/* Placeholder for more details if any */}
                   </CardContent>
                   <CardFooter className="flex justify-between items-center">
                    <span className="text-lg font-bold text-primary">{item.price ?? 'Contact for price'}</span>
                     <Button asChild={isRitual} variant="outline">
                       {isRitual ? (
                         <Link href={`/booking/${item.id}`}>
                           <BookOpen className="mr-2 h-4 w-4" />
                           Book Now
                         </Link>
                       ) : (
                         <>
                           <BookOpen className="mr-2 h-4 w-4" />
                           Book Now
                         </>
                       )}
                     </Button>
                   </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No items found in this section yet.</p>
              <p className="text-sm text-muted-foreground mt-2">Check back later for more updates.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
