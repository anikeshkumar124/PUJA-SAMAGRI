
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle, Download, Share2, Gem, HandCoins, Mic } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

interface HundiDetails {
    templeName: string;
    offeringAmount: number;
    totalAmount: number;
    isAnonymous: boolean;
    sankalp: string;
    addons: { prasad: boolean; archana: boolean };
    date: string;
}

export default function HundiSuccessPage() {
    const [details, setDetails] = useState<HundiDetails | null>(null);
    const router = useRouter();
    const { toast } = useToast();

    useEffect(() => {
        const storedDetails = sessionStorage.getItem('hundiDetails');
        if (storedDetails) {
            setDetails(JSON.parse(storedDetails));
            sessionStorage.removeItem('hundiDetails');
        } else {
            router.replace('/hundi');
        }
    }, [router]);

    const handleShare = () => {
        toast({
            title: "Shared!",
            description: "Your Hundi offering receipt has been shared.",
        });
    }
    
    const handleDownload = () => {
         toast({
            title: "Downloaded!",
            description: "Your Hundi receipt is downloading.",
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
                        <Link href="/hundi">
                            <ArrowLeft className="h-5 w-5" />
                            <span className="sr-only">Back to Hundi</span>
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-headline font-bold text-foreground">
                        Offering Successful
                    </h1>
                </div>
            </header>

            <main className="flex-1 p-4">
                <div className="container py-6 max-w-2xl mx-auto">
                    <Card className="text-center">
                        <CardHeader>
                            <div className="flex flex-col items-center gap-4">
                                <CheckCircle className="h-16 w-16 text-green-500" />
                                <CardTitle className="text-3xl font-headline">Thank You for Your Offering!</CardTitle>
                                <CardDescription className="text-lg">
                                    Your contribution to {details.templeName} has been received.
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4 text-left">
                           <Separator />
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Total Amount</span>
                                <span className="font-bold text-primary text-xl">₹{details.totalAmount}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Temple</span>
                                <span>{details.templeName}</span>
                            </div>
                            {details.isAnonymous && (
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Offering Type</span>
                                    <Badge variant="secondary">Anonymous</Badge>
                                </div>
                            )}
                            {(details.addons.prasad || details.addons.archana) && (
                                <div>
                                    <p className="text-sm font-semibold mb-2">Included Add-ons:</p>
                                    <div className="space-y-2">
                                        {details.addons.prasad && <div className="flex items-center gap-2 text-sm"><HandCoins className="h-4 w-4 text-primary"/>Prasad Delivery</div>}
                                        {details.addons.archana && <div className="flex items-center gap-2 text-sm"><Mic className="h-4 w-4 text-primary"/>Name & Gotra Archana</div>}
                                    </div>
                                </div>
                            )}
                            {details.sankalp && (
                                <div className="p-3 bg-muted/50 rounded-md">
                                    <p className="text-sm text-muted-foreground">Your Sankalp / Message:</p>
                                    <p className="font-semibold text-center italic mt-1">"{details.sankalp}"</p>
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

    