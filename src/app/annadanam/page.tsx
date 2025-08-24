
import Link from 'next/link';
import { ArrowLeft, Pen } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AnnadanamPage() {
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
            <Pen className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Annadanam (Food Donation)
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6">
          <Card>
            <CardHeader>
              <CardTitle>Coming Soon!</CardTitle>
              <CardDescription>
                Our Annadanam flow is under construction. Please check back later.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>You'll soon be able to donate food to those in need through our partner temples.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
