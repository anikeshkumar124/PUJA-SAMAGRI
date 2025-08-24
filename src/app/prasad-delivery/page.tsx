
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, GanttChartSquare, ShoppingCart, Minus, Plus, Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { temples, prasadItemsByTemple } from '@/lib/data';
import type { Prasad } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const PrasadCard = ({ item }: { item: Prasad }) => {
    const { toast } = useToast();
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = (item: Prasad, qty: number) => {
        const cart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        const existingItemIndex = cart.items.findIndex((i: any) => i.id === item.id);

        if (existingItemIndex > -1) {
            cart.items[existingItemIndex].quantity += qty;
        } else {
            cart.items.push({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: qty,
                image: item.imageUrl
            });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        
        toast({
            title: "Added to Cart!",
            description: `${item.name} (x${qty}) has been added to your cart.`,
        });
    };

    return (
        <Card className="flex flex-col h-full overflow-hidden">
             <div className="relative w-full aspect-square">
                <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                    data-ai-hint="prasad sweets"
                />
            </div>
            <CardHeader>
                <CardTitle className="font-headline text-lg">{item.name}</CardTitle>
                <CardDescription className="text-sm">{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
                 <span className="text-xl font-bold text-primary">₹{item.price}</span>
                 <p className="text-xs text-muted-foreground">Shelf life: {item.shelfLife}</p>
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
};


export default function PrasadDeliveryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/category/donations">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <GanttChartSquare className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Prasad Delivery
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6 space-y-8">
            {temples.map(temple => (
                <section key={temple.id}>
                    <div className="flex items-center gap-4 mb-4">
                        <Image src={temple.imageUrl} alt={temple.name} width={64} height={64} className="rounded-full object-cover aspect-square" data-ai-hint="temple india"/>
                        <div>
                            <h2 className="text-2xl font-headline font-bold">{temple.name}</h2>
                            <p className="text-muted-foreground">{temple.location}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {(prasadItemsByTemple[temple.id] || []).map(prasad => (
                           <PrasadCard key={prasad.id} item={prasad} />
                        ))}
                    </div>
                    <Separator className="my-8" />
                </section>
            ))}
        </div>
      </main>
    </div>
  );
}
