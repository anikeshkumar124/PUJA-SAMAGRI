"use client";

import { Bell, Heart } from 'lucide-react';
import { festivals } from '@/lib/data';
import { useFavorites } from '@/hooks/use-favorites';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function FestivalsTab() {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { toast } = useToast();

  const setReminder = (festivalName: string) => {
    toast({
      title: "Reminder Set!",
      description: `We'll remind you about ${festivalName}.`,
    });
  };

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold">Upcoming Festivals</h2>
        <p className="text-muted-foreground mt-2">
          Discover the significance of upcoming festivals and plan your celebrations.
        </p>
      </div>
      <div className="grid gap-6">
        {festivals.map((festival) => (
          <Card key={festival.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="font-headline">{festival.name}</CardTitle>
                  <CardDescription>Coming in {festival.date}</CardDescription>
                </div>
                <Badge variant="secondary">Upcoming</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{festival.description}</p>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setReminder(festival.name)}>
                <Bell className="mr-2 h-4 w-4" />
                Set Reminder
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toggleFavorite(festival.id, 'festivals')}
                aria-label="Favorite festival"
              >
                <Heart
                  className={cn(
                    'h-6 w-6',
                    isFavorite(festival.id, 'festivals')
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
