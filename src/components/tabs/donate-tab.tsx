"use client";

import { Heart } from 'lucide-react';
import { temples } from '@/lib/data';
import { useFavorites } from '@/hooks/use-favorites';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function DonateTab() {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { toast } = useToast();

  const handleDonate = (templeName: string) => {
    toast({
      title: "Donation Successful!",
      description: `Thank you for your donation to ${templeName}.`,
    });
  }

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold">Donate to Temples</h2>
        <p className="text-muted-foreground mt-2">
          Support verified temples and sacred causes. Your contribution makes a difference.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {temples.map((temple) => (
          <Card key={temple.id} className="flex flex-col">
            <CardHeader>
              <div className="aspect-video relative w-full overflow-hidden rounded-lg">
                <Image
                  src={temple.imageUrl}
                  alt={temple.name}
                  fill
                  className="object-cover"
                  data-ai-hint="temple india"
                />
              </div>
              <CardTitle className="pt-4 font-headline">{temple.name}</CardTitle>
              <CardDescription>{temple.location}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{temple.description}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button onClick={() => handleDonate(temple.name)} className="bg-accent text-accent-foreground hover:bg-accent/90">
                Donate Now
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toggleFavorite(temple.id, 'temples')}
                aria-label="Favorite temple"
              >
                <Heart
                  className={cn(
                    'h-6 w-6',
                    isFavorite(temple.id, 'temples')
                      ? 'fill-destructive text-destructive'
                      : 'text-muted-foreground'
                  )}
                />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
