"use client";

import { Heart } from 'lucide-react';
import { mantras } from '@/lib/data';
import { useFavorites } from '@/hooks/use-favorites';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import MantraPlayer from '@/components/mantra-player';

export default function MantrasTab() {
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold">Mantra Library</h2>
        <p className="text-muted-foreground mt-2">
          Listen, learn, and chant powerful mantras for peace and well-being.
        </p>
      </div>
      <div className="grid gap-6">
        {mantras.map((mantra) => (
          <Card key={mantra.id}>
            <CardHeader>
              <CardTitle className="font-headline">{mantra.name}</CardTitle>
              <CardDescription>{mantra.translation}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="italic text-primary text-lg">{mantra.mantra}</p>
              <MantraPlayer mantra={mantra} />
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toggleFavorite(mantra.id, 'mantras')}
                aria-label="Favorite mantra"
              >
                <Heart
                  className={cn(
                    'h-6 w-6',
                    isFavorite(mantra.id, 'mantras')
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
