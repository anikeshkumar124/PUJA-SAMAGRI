
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    ArrowLeft, 
    Calendar as CalendarIcon, 
    Sunrise, 
    Sunset, 
    Moon, 
    Sun, 
    Sparkles, 
    AlertTriangle, 
    Star, 
    CheckCircle, 
    XCircle,
    BookOpen,
    Loader2
} from 'lucide-react';
import { format } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { panchangAssistant } from '@/app/actions';
import type { PanchangAssistantOutput } from '@/ai/flows/panchang-assistant';
import { useToast } from '@/hooks/use-toast';


const InfoCard = ({ icon: Icon, title, value, colorClass }: { icon: React.ElementType, title: string, value: string, colorClass?: string }) => (
    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
        <Icon className={cn("h-6 w-6 text-primary", colorClass)} />
        <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="font-semibold">{value}</p>
        </div>
    </div>
);

export default function PanchangPage() {
    const [date, setDate] = useState<Date | undefined>(new Date());
    const [panchangData, setPanchangData] = useState<PanchangAssistantOutput | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        const fetchPanchang = async () => {
            if (!date) return;
            setLoading(true);
            setError(null);
            try {
                const dateString = format(date, 'yyyy-MM-dd');
                const response = await panchangAssistant({ date: dateString });
                setPanchangData(response);
            } catch (err) {
                console.error("Failed to fetch Panchang data:", err);
                setError("Could not load Panchang for this date. Please try again.");
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "Failed to fetch Panchang data.",
                });
            } finally {
                setLoading(false);
            }
        };

        fetchPanchang();
    }, [date, toast]);

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
                <div className="container flex h-16 items-center space-x-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/category/festivals">
                            <ArrowLeft className="h-5 w-5" />
                            <span className="sr-only">Back</span>
                        </Link>
                    </Button>
                    <div className="flex items-center space-x-2">
                        <CalendarIcon className="h-8 w-8 text-primary" />
                        <h1 className="text-2xl font-headline font-bold text-foreground">
                            Daily Panchang
                        </h1>
                    </div>
                </div>
            </header>
            
            <main className="flex-1 p-4">
                <div className="container py-6 max-w-4xl mx-auto space-y-6">
                    {/* Date Selector */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Select a Date</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "w-full justify-start text-left font-normal text-lg h-12",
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
                                    disabled={(d) => d > new Date(new Date().setFullYear(new Date().getFullYear() + 1)) || d < new Date("1900-01-01")}
                                />
                                </PopoverContent>
                            </Popover>
                        </CardContent>
                    </Card>

                    {loading ? (
                         <div className="flex flex-col items-center justify-center text-center py-20">
                            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                            <p className="text-lg font-semibold text-muted-foreground">Fetching Pandit Ji's guidance for the day...</p>
                        </div>
                    ) : error ? (
                        <Card className="text-center py-12 bg-destructive/10 border-destructive">
                             <CardContent className="space-y-4">
                                <XCircle className="h-12 w-12 text-destructive mx-auto"/>
                                <h3 className="text-xl font-bold text-destructive-foreground">{error}</h3>
                             </CardContent>
                        </Card>
                    ) : panchangData && (
                    <>
                        {/* Pandit's Guidance */}
                        <Card className="bg-gradient-to-br from-primary/10 to-transparent">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 font-headline text-primary"><BookOpen className="h-5 w-5"/>Pandit Ji's Guidance for the Day</CardTitle>
                                <CardDescription>{panchangData.dateInfo.samvat}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="italic text-center">"{panchangData.guidance.summary}"</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="font-semibold flex items-center gap-2 mb-2"><CheckCircle className="h-5 w-5 text-green-600"/>What to Do</h4>
                                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                            {panchangData.guidance.dos.map((item, i) => <li key={i}>{item}</li>)}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold flex items-center gap-2 mb-2"><XCircle className="h-5 w-5 text-destructive"/>What to Avoid</h4>
                                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                            {panchangData.guidance.donts.map((item, i) => <li key={i}>{item}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        
                        {/* Timings */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline">Key Timings</CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <InfoCard icon={Sunrise} title="Sunrise" value={panchangData.timings.sunrise} colorClass="text-orange-500" />
                                <InfoCard icon={Sunset} title="Sunset" value={panchangData.timings.sunset} colorClass="text-red-500" />
                                <InfoCard icon={Moon} title="Moonrise" value={panchangData.timings.moonrise} colorClass="text-blue-400" />
                                <InfoCard icon={Moon} title="Moonset" value={panchangData.timings.moonset} colorClass="text-slate-600" />
                            </CardContent>
                        </Card>

                        {/* Daily Panchang Details */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline">Panchang Details</CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <InfoCard icon={CalendarIcon} title="Tithi" value={panchangData.panchangDetails.tithi} />
                            <InfoCard icon={Star} title="Nakshatra" value={panchangData.panchangDetails.nakshatra} />
                            <InfoCard icon={Sparkles} title="Yoga" value={panchangData.panchangDetails.yoga} />
                            <InfoCard icon={Sparkles} title="Karana" value={panchangData.panchangDetails.karana} />
                            </CardContent>
                        </Card>

                        {/* Inauspicious Times */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline flex items-center gap-2"><AlertTriangle className="text-destructive"/>Inauspicious Times (Ashubh Kaal)</CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <InfoCard icon={AlertTriangle} title="Rahu Kaal" value={panchangData.muhurat.rahuKaal} colorClass="text-destructive" />
                                <InfoCard icon={AlertTriangle} title="Yamaganda" value={panchangData.muhurat.yamaganda} colorClass="text-destructive" />
                                <InfoCard icon={AlertTriangle} title="Gulika Kaal" value={panchangData.muhurat.gulikaKaal} colorClass="text-destructive" />
                            </CardContent>
                        </Card>

                        {/* Auspicious Times */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline flex items-center gap-2"><Sparkles className="text-green-600"/>Auspicious Times (Shubh Muhurat)</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <InfoCard icon={Sparkles} title="Abhijit Muhurat" value={panchangData.muhurat.abhijit} colorClass="text-green-600" />
                                <Separator />
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {panchangData.muhurat.shubh.map(m => (
                                        <InfoCard key={m.activity} icon={CheckCircle} title={m.activity} value={m.time} colorClass="text-green-600" />
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                        
                        {/* Planetary Positions */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline">Planetary Positions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <InfoCard icon={Moon} title="Moon Rashi" value={panchangData.planetaryPositions.moonRashi} />
                                    <InfoCard icon={Sun} title="Sun Rashi" value={panchangData.planetaryPositions.sunRashi} />
                                </div>
                            </CardContent>
                        </Card>
                    </>
                    )}
                </div>
            </main>
        </div>
    );
}
