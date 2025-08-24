
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, CheckCircle, Download, Share2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

interface DonationDetails {
    templeName: string;
    amount: string;
    purpose: string;
    date: string;
    recurring: boolean;
}

export default function DonationSuccessPage() {
    const [details, setDetails] = useState<DonationDetails | null>(null);
    const router = useRouter();
    const { toast } = useToast();

    useEffect(() => {
        const storedDetails = sessionStorage.getItem('donationDetails');
        if (storedDetails) {
            setDetails(JSON.parse(storedDetails));
            sessionStorage.removeItem('donationDetails'); // Clean up after reading
        } else {
            // If no details are found, redirect to the main donate page
            router.replace('/donate');
        }
    }, [router]);

    const handleShare = () => {
        toast({
            title: "Shared!",
            description: "Your donation receipt has been shared.",
        });
    }
    
    const handleDownload = () => {
         toast({
            title: "Downloaded!",
            description: "Your donation receipt is downloading.",
        });
    }

    if (!details) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    const purposeText: { [key: string]: string } = {
        general: "General Donation",
        festival: "Festival Fund",
        renovation: "Renovation Fund",
        education: "Education Support",
        annadanam: "Annadanam Fund"
    }

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
                <div className="container flex h-16 items-center space-x-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/donate">
                            <ArrowLeft className="h-5 w-5" />
                            <span className="sr-only">Back to Donations</span>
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
                                <CardTitle className="text-3xl font-headline">Thank You!</CardTitle>
                                <CardDescription className="text-lg">
                                    Your donation to {details.templeName} has been received. <br/>
                                    May the blessings be with you.
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4 text-left">
                           <Separator />
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Amount</span>
                                <span className="font-bold text-primary text-xl">₹{details.amount}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Temple</span>
                                <span>{details.templeName}</span>
                            </div>
                             <div className="flex justify-between">
                                <span className="text-muted-foreground">Purpose</span>
                                <span>{purposeText[details.purpose] ?? "General Donation"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Date</span>
                                <span>{details.date}</span>
                            </div>
                            {details.recurring && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Donation Type</span>
                                    <span className="font-semibold text-green-600">Recurring Monthly</span>
                                </div>
                            )}
                            <Separator />
                            <div className="flex gap-4 justify-center pt-4">
                                <Button variant="outline" onClick={handleDownload}>
                                    <Download className="mr-2 h-4 w-4"/>
                                    Download Receipt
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
