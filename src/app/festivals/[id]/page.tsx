
"use client";

import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Bell, Calendar, CheckCircle, Clock, Moon, Sunrise, XCircle } from 'lucide-react';

import { festivals } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import MantraPlayer from '@/components/mantra-player';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const InfoCard = ({ icon: Icon, title, value }: { icon: React.ElementType, title: string, value: string }) => (
    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
        <Icon className="h-6 w-6 text-primary" />
        <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="font-semibold">{value}</p>
        </div>
    </div>
);

export default function FestivalDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const festival = festivals.find((f) => f.id === id);
  const { toast } = useToast();

  if (!festival) {
    notFound();
  }

  const handleSetReminder = () => {
    toast({
      title: 'Reminder Set!',
      description: `We will notify you before ${festival.name}.`,
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/festivals">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to Festivals</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <festival.icon className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              {festival.name}
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6 max-w-4xl mx-auto space-y-8">
            {/* Header Card */}
            <Card className="overflow-hidden">
                <div className="relative h-48 w-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <festival.icon className="h-24 w-24 text-primary opacity-80" />
                </div>
                <CardHeader className="text-center">
                    <CardTitle className="text-4xl font-headline text-primary">{festival.name}</CardTitle>
                    <CardDescription className="text-lg">{festival.gregorianDate} | {festival.hinduDate}</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center gap-4">
                    <Button onClick={handleSetReminder}><Bell className="mr-2 h-4 w-4" /> Remind Me</Button>
                    <Button variant="outline"><Calendar className="mr-2 h-4 w-4" /> Add to Calendar</Button>
                </CardContent>
            </Card>

            {/* Timings */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Date & Timings</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <InfoCard icon={Sunrise} title="Sunrise" value={festival.timings.sunrise} />
                    <InfoCard icon={Clock} title="Shubh Muhurat" value={festival.timings.muhurat} />
                    <InfoCard icon={Clock} title="Rahu Kaal" value={festival.timings.rahuKaal} />
                    <InfoCard icon={Moon} title="Tithi End" value={festival.timings.tithiEnd} />
                </CardContent>
            </Card>

            {/* Significance */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Story & Significance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                    <p>{festival.details.significance}</p>
                </CardContent>
            </Card>
            
            {/* Rituals */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Rituals</CardTitle>
                </CardHeader>
                <CardContent>
                     <ul className="list-decimal list-inside space-y-2">
                        {festival.details.rituals.map((ritual, index) => (
                            <li key={index}>{ritual}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

            {/* Do's and Don'ts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-green-500">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-green-700 font-headline">
                            <CheckCircle /> What to Do
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                            {festival.details.dos.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </CardContent>
                </Card>
                 <Card className="border-red-500">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-red-700 font-headline">
                            <XCircle /> What to Avoid
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                         <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                            {festival.details.donts.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            {/* Mantra */}
             {festival.details.mantra && (
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Mantra of the Day</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <p className="italic text-primary text-lg">{festival.details.mantra.mantra}</p>
                         <p className="text-sm text-muted-foreground mt-2">{festival.details.mantra.translation}</p>
                        <MantraPlayer mantra={festival.details.mantra} />
                    </CardContent>
                </Card>
            )}
        </div>
      </main>
    </div>
  );
}
