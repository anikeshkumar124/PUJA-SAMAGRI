
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle, Download, Share2, Utensils } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

interface AnnadanamDetails {
    templeName: string;
    amount: number;
    description: string;
    frequency: string;
    dedication: string;
    date: string;
}

export default function AnnadanamSuccessPage() {
    const [details, setDetails] = useState<AnnadanamDetails | null>(null);
    const router = useRouter();
    const { toast } = useToast();

    useEffect(() => {
        const storedDetails = sessionStorage.getItem('annadanamDetails');
        if (storedDetails) {
            setDetails(JSON.parse(storedDetails));
            sessionStorage.removeItem('annadanamDetails');
        } else {
            router.replace('/annadanam');
        }
    }, [router]);

    const handleShare = () => {
        toast({
            title: "Shared!",
            description: "Your Annadanam confirmation has been shared.",
        });
    }
    
    const handleDownload = () => {
         toast({
            title: "Downloaded!",
            description: "Your Annadanam certificate is downloading.",
        });
    }

    if (!details) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
                <div className="container flex h-16 items-center space-x-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/annadanam">
                            <ArrowLeft className="h-5 w-5" />
                            <span className="sr-only">Back to Annadanam</span>
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-headline font-bold text-foreground">
                        Donation Successful
                    </h1>
                </div>
            </header>

            <main className="flex-1 p-4">
                <div className="container py-6 max-w-2xl mx-auto">
                    <Card className="text-center">
                        <CardHeader>
                            <div className="flex flex-col items-center gap-4">
                                <CheckCircle className="h-16 w-16 text-green-500" />
                                <CardTitle className="text-3xl font-headline">Thank You for Your Generosity!</CardTitle>
                                <CardDescription className="text-lg">
                                    Your Annadanam at {details.templeName} will bring nourishment and blessings to many.
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4 text-left">
                           <Separator />
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Amount</span>
                                <span className="font-bold text-primary text-xl">₹{details.amount}</span>
                            </div>
                             <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Contribution</span>
                                <Badge variant="secondary" className="text-base">{details.description}</Badge>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Temple</span>
                                <span>{details.templeName}</span>
                            </div>
                             <div className="flex justify-between">
                                <span className="text-muted-foreground">Frequency</span>
                                <span>{details.frequency === 'monthly' ? 'Monthly' : 'One-Time'}</span>
                            </div>
                            {details.dedication && (
                                <div className="p-3 bg-muted/50 rounded-md">
                                    <p className="text-sm text-muted-foreground">Dedicated in the name of:</p>
                                    <p className="font-semibold text-center italic mt-1">"{details.dedication}"</p>
                                </div>
                            )}
                            <Separator />
                            <div className="flex gap-4 justify-center pt-4">
                                <Button variant="outline" onClick={handleDownload}>
                                    <Download className="mr-2 h-4 w-4"/>
                                    Download Certificate
                                </Button>
                                <Button onClick={handleShare}>
                                    <Share2 className="mr-2 h-4 w-4"/>
                                    Share
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                    <div className="text-center mt-6">
                        <Button variant="link" asChild>
                             <Link href="/category/donations">Explore more causes</Link>
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    );
}
