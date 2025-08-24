
"use client";

import { useState, useEffect } from 'react';
import { notFound, useParams } from 'next/navigation';
import { ArrowLeft, Calendar as CalendarIcon, CheckCircle, Flame, Home, Video, Shield, Building, Info, Package, Sparkles, Loader2, Clock } from 'lucide-react';
import { format } from "date-fns";

import { SUB_SUB_CATEGORIES } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { samagriAssistant, pujaDurationAssistant } from '@/app/actions';

// Mock data for a single pooja's details
const poojaDetailsData: { [key: string]: any } = {
    'shiv-abhishek': { 
        benefits: ['Removes negative energies', 'Brings peace and prosperity', 'Fulfills wishes'],
    },
    'morning-aarti': { 
        benefits: ['Starts day with positivity', 'Invokes divine blessings', 'Cleanses the environment'],
    },
    'hanuman-chalisa': { 
        benefits: ['Gives strength and courage', 'Protects from evil spirits', 'Removes obstacles'],
    }
};

export default function BookingPage() {
  const params = useParams();
  const id = params.id as string;
  const { toast } = useToast();

  const allRituals = Object.values(SUB_SUB_CATEGORIES.rituals || {}).flat();
  const pooja = allRituals.find((p) => p.id === id);

  const [date, setDate] = useState<Date | undefined>(undefined);
  const [location, setLocation] = useState<'home' | 'online' | 'temple'>('home');
  const [isBooked, setIsBooked] = useState(false);
  const [samagri, setSamagri] = useState<string[]>([]);
  const [duration, setDuration] = useState<string>('');
  const [loadingSamagri, setLoadingSamagri] = useState(true);
  const [loadingDuration, setLoadingDuration] = useState(true);

  useEffect(() => {
    // Set the initial date only on the client-side to avoid hydration mismatch
    setDate(new Date());

    if (pooja) {
      setLoadingSamagri(true);
      samagriAssistant({ ritualName: pooja.title })
        .then(response => {
          setSamagri(response.samagri);
        })
        .catch(error => {
          console.error("Error fetching samagri:", error);
          toast({
            variant: "destructive",
            title: "Error",
            description: "Could not load the required items for this pooja.",
          });
        })
        .finally(() => {
          setLoadingSamagri(false);
        });

      setLoadingDuration(true);
      pujaDurationAssistant({ ritualName: pooja.title })
        .then(response => {
            setDuration(response.duration);
        })
        .catch(error => {
            console.error("Error fetching duration:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not load the duration for this pooja.",
            });
        })
        .finally(() => {
            setLoadingDuration(false);
        });
    }
  }, [pooja?.title, toast]);

  if (!pooja) {
    notFound();
  }
  
  const details = poojaDetailsData[id] ?? { benefits: [] };

  const handleBooking = () => {
    toast({
        title: "Booking Confirmed!",
        description: `Your ${pooja.title} is scheduled for ${date ? format(date, "PPP") : ''}.`,
    });
    setIsBooked(true);
  }

  const handleAddKit = () => {
    toast({
        title: "Pooja Kit Added!",
        description: "The Special Pooja Kit has been added to your booking.",
    });
  }

  if (isBooked) {
    return (
        <div className="flex flex-col min-h-screen bg-background items-center justify-center text-center p-4">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <h1 className="text-3xl font-headline font-bold text-primary mb-2">Booking Confirmed!</h1>
            <p className="text-muted-foreground mb-6">
                Your {pooja.title} has been successfully booked for {date ? format(date, "PPP") : ''}. <br/>
                You will receive a confirmation email with all the details.
            </p>
            <Button asChild>
                <Link href="/">Return to Homepage</Link>
            </Button>
        </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/category/rituals">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to rituals</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <pooja.icon className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Book {pooja.title}
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6 space-y-8">
            {/* Pooja Header Card */}
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="text-2xl font-headline text-primary">{pooja.title}</CardTitle>
                        <span className="text-2xl font-bold text-foreground">{pooja.price}</span>
                    </div>
                    <CardDescription>An auspicious ritual for divine blessings.</CardDescription>
                </CardHeader>
            </Card>

            {/* Details Section */}
            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline"><Info className="h-5 w-5 text-primary"/>Description & Benefits</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-muted-foreground">A sacred ceremony performed to invoke divine blessings and achieve specific desires for peace, prosperity, and well-being.</p>
                            <ul className="list-disc list-inside space-y-1 text-sm">
                                {details.benefits.map((benefit: string) => <li key={benefit}>{benefit}</li>)}
                            </ul>
                            {loadingDuration ? (
                                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                                    <Loader2 className="h-4 w-4 animate-spin"/>
                                    <span>Estimating duration...</span>
                                </div>
                            ) : (
                                <Badge variant="outline"><Clock className="h-3 w-3 mr-1" />{duration}</Badge>
                            )}
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline"><Package className="h-5 w-5 text-primary"/>Samagri (Items)</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <p className="text-muted-foreground">The following items are required for the pooja. Our priest will bring all necessary samagri.</p>
                             <div className="flex flex-wrap gap-2">
                                {loadingSamagri ? (
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Loader2 className="h-4 w-4 animate-spin"/>
                                        <span>Loading items...</span>
                                    </div>
                                ) : (
                                    samagri.map((item: string, index: number) => <Badge key={`${item}-${index}`} variant="secondary">{item}</Badge>)
                                )}
                            </div>
                            <Button variant="outline" className="w-full mt-2" onClick={handleAddKit}>
                                <Sparkles className="mr-2 h-4 w-4"/>
                                Upsell: Add Special Pooja Kit
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Booking Section */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Schedule Your Pooja</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label className="font-semibold">Select Date</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                        "w-full justify-start text-left font-normal mt-2",
                                        !date && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                                    </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                    <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={setDate}
                                        initialFocus
                                    />
                                    </PopoverContent>
                                </Popover>
                            </div>
                             <div>
                                <Label className="font-semibold">Select Location</Label>
                                <RadioGroup defaultValue="home" value={location} onValueChange={(v) => setLocation(v as any)} className="mt-2 grid grid-cols-3 gap-4">
                                    <div>
                                        <RadioGroupItem value="home" id="home" className="peer sr-only" />
                                        <Label htmlFor="home" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                            <Home className="mb-3 h-6 w-6" />
                                            Home
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="online" id="online" className="peer sr-only" />
                                        <Label htmlFor="online" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                            <Video className="mb-3 h-6 w-6" />
                                            Online
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="temple" id="temple" className="peer sr-only" />
                                        <Label htmlFor="temple" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                            <Building className="mb-3 h-6 w-6" />
                                            Temple
                                        </Label>
                                    </div>
                                </RadioGroup>
                            </div>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Booking Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">{pooja.title}</span>
                                <span>{pooja.price}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>{pooja.price}</span>
                            </div>
                        </CardContent>
                        <CardFooter>
                           <Button onClick={handleBooking} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                Proceed to Payment
                           </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
