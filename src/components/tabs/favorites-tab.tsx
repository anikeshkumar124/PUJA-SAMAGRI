"use client";

import { useFavorites } from '@/hooks/use-favorites';
import { dailyPoojas, mantras, festivals, temples } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MantraPlayer from '@/components/mantra-player';

export default function FavoritesTab() {
  const { favorites, isLoaded, toggleFavorite } = useFavorites();

  const favoritePoojas = dailyPoojas.filter(p => favorites.poojas.includes(p.id));
  const favoriteMantras = mantras.filter(m => favorites.mantras.includes(m.id));
  const favoriteFestivals = festivals.filter(f => favorites.festivals.includes(f.id));
  const favoriteTemples = temples.filter(t => favorites.temples.includes(t.id));

  const hasFavorites =
    favoritePoojas.length > 0 ||
    favoriteMantras.length > 0 ||
    favoriteFestivals.length > 0 ||
    favoriteTemples.length > 0;

  if (!isLoaded) {
    return <div>Loading favorites...</div>;
  }

  return (
    <section className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold">Your Favorites</h2>
        <p className="text-muted-foreground mt-2">
          A collection of your saved poojas, mantras, festivals, and temples.
        </p>
      </div>

      {!hasFavorites ? (
        <Card className="text-center py-12">
          <CardContent>
            <p className="text-muted-foreground">You haven't added any favorites yet.</p>
            <p className="text-sm text-muted-foreground mt-2">Tap the heart icon on any item to save it here.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {favoritePoojas.length > 0 && (
            <section>
              <h3 className="text-2xl font-headline mb-4">Favorite Poojas</h3>
              <div className="grid gap-4">
                {favoritePoojas.map(pooja => (
                  <Card key={pooja.id}>
                    <CardHeader>
                      <CardTitle className="flex justify-between items-center">
                        <span className="font-headline">{pooja.name}</span>
                        <Button variant="ghost" size="sm" onClick={() => toggleFavorite(pooja.id, 'poojas')}>Remove</Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{pooja.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {favoriteMantras.length > 0 && (
            <section>
              <h3 className="text-2xl font-headline mb-4">Favorite Mantras</h3>
              <div className="grid gap-4">
                {favoriteMantras.map(mantra => (
                   <Card key={mantra.id}>
                    <CardHeader>
                      <CardTitle className="flex justify-between items-center">
                        <span className="font-headline">{mantra.name}</span>
                        <Button variant="ghost" size="sm" onClick={() => toggleFavorite(mantra.id, 'mantras')}>Remove</Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="italic text-primary">{mantra.mantra}</p>
                      <p className="text-sm text-muted-foreground mt-2">{mantra.translation}</p>
                      <MantraPlayer mantra={mantra} />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}
          
          {favoriteFestivals.length > 0 && (
            <section>
              <h3 className="text-2xl font-headline mb-4">Favorite Festivals</h3>
              <div className="grid gap-4">
                {favoriteFestivals.map(festival => (
                  <Card key={festival.id}>
                    <CardHeader>
                      <CardTitle className="flex justify-between items-center">
                        <span className="font-headline">{festival.name}</span>
                        <Button variant="ghost" size="sm" onClick={() => toggleFavorite(festival.id, 'festivals')}>Remove</Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                       <p>{festival.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}
          
          {favoriteTemples.length > 0 && (
            <section>
              <h3 className="text-2xl font-headline mb-4">Favorite Temples</h3>
              <div className="grid gap-4">
                {favoriteTemples.map(temple => (
                  <Card key={temple.id}>
                    <CardHeader>
                      <CardTitle className="flex justify-between items-center">
                        <span className="font-headline">{temple.name}</span>
                        <Button variant="ghost" size="sm" onClick={() => toggleFavorite(temple.id, 'temples')}>Remove</Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                       <p>{temple.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </section>
  );
}
