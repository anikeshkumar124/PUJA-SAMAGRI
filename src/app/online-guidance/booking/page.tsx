
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function OnlineGuidanceBookingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/online-guidance">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="text-2xl font-headline font-bold text-foreground">
            Book Online Guidance
          </h1>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Booking Flow</CardTitle>
              <CardDescription>
                The complete booking flow for Online Guidance will be implemented here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Coming Soon!</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
