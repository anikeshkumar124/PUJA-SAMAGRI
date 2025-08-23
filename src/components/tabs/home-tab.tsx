"use client";

import { Bell, Heart } from 'lucide-react';
import { dailyPoojas } from '@/lib/data';
import { useFavorites } from '@/hooks/use-favorites';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function HomeTab() {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { toast } = useToast();

  const setReminder = (poojaName: string) => {
    toast({
      title: "Reminder Set!",
      description: `We'll remind you about the ${poojaName}.`,
    });
  };

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold">Daily Poojas</h2>
        <p className="text-muted-foreground mt-2">
          Start and end your day with divine blessings.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {dailyPoojas.map((pooja) => (
          <Card key={pooja.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="font-headline">{pooja.name}</CardTitle>
                <Badge>{pooja.time}</Badge>
              </div>
              <CardDescription>Daily Ritual</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{pooja.description}</p>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setReminder(pooja.name)}>
                <Bell className="mr-2 h-4 w-4" />
                Set Reminder
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toggleFavorite(pooja.id, 'poojas')}
                aria-label="Favorite pooja"
              >
                <Heart
                  className={cn(
                    'h-6 w-6',
                    isFavorite(pooja.id, 'poojas')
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
