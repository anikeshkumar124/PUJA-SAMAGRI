
"use client";

import { CATEGORIES, SUB_CATEGORIES } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { notFound, useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';

const customLinks: Record<string, Record<string, string>> = {
  priests: {
    booking: '/book-puja',
    astrology: '/astrology',
    vastu: '/vastu',
    guidance: '/online-guidance',
  },
  donations: {
    temple: '/donate',
    annadanam: '/annadanam',
    'gau-seva': '/gau-seva',
    hundi: '/hundi',
    prasad: '/prasad-delivery',
  }
};


export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const category = CATEGORIES.find((c) => c.id === slug);
  const subCategories = SUB_CATEGORIES[slug];

  if (!category || !subCategories) {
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
              {category.title}
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6 space-y-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {subCategories.map((subCategory) => {
              const href = customLinks[slug]?.[subCategory.id] ?? `/category/${slug}/${subCategory.id}`;
              return (
                <Link href={href} key={subCategory.id}>
                  <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="p-4 flex flex-col items-center justify-center gap-2 aspect-square">
                      <subCategory.icon className="h-10 w-10 text-primary" />
                      <span className="text-sm font-medium text-center">{subCategory.title}</span>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
