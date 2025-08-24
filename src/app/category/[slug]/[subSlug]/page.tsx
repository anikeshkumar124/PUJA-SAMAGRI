
import { SUB_CATEGORIES, SUB_SUB_CATEGORIES } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

interface SubCategoryPageProps {
  params: {
    slug: string;
    subSlug: string;
  };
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
                <Card key={item.id} className="flex flex-col">
                  {isSamagri && item.imageUrl && (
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
                           {isSamagri ? (
                             <ShoppingCart className="mr-2 h-4 w-4" />
                           ) : (
                             <BookOpen className="mr-2 h-4 w-4" />
                           )}
                           {isSamagri ? 'Add to Cart' : 'Book Now'}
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
