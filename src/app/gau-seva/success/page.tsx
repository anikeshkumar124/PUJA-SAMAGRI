
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle, Download, Share2, Heart } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

interface GauSevaDetails {
    goshalaName: string;
    amount: number;
    sevaType: string;
    dedication: string;
    date: string;
}

export default function GauSevaSuccessPage() {
    const [details, setDetails] = useState<GauSevaDetails | null>(null);
    const router = useRouter();
    const { toast } = useToast();

    useEffect(() => {
        const storedDetails = sessionStorage.getItem('gauSevaDetails');
        if (storedDetails) {
            setDetails(JSON.parse(storedDetails));
            sessionStorage.removeItem('gauSevaDetails');
        } else {
            router.replace('/gau-seva');
        }
    }, [router]);

    const handleShare = () => {
        toast({
            title: "Shared!",
            description: "Your Gau Seva certificate has been shared.",
        });
    }
    
    const handleDownload = () => {
         toast({
            title: "Downloaded!",
            description: "Your Gau Seva certificate is downloading.",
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
                        <Link href="/gau-seva">
                            <ArrowLeft className="h-5 w-5" />
                            <span className="sr-only">Back to Gau Seva</span>
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-headline font-bold text-foreground">
                        Seva Successful
                    </h1>
                </div>
            </header>

            <main className="flex-1 p-4">
                <div className="container py-6 max-w-2xl mx-auto">
                    <Card>
                        <CardHeader className="text-center">
                            <div className="flex flex-col items-center gap-4">
                                <CheckCircle className="h-16 w-16 text-green-500" />
                                <CardTitle className="text-3xl font-headline">Thank You for Your Seva!</CardTitle>
                                <CardDescription className="text-lg">
                                    Your contribution to {details.goshalaName} is a great act of kindness.
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           {/* Certificate Section */}
                           <div className="border-2 border-dashed border-primary rounded-lg p-4 bg-primary/5 text-center relative">
                                <Heart className="absolute top-4 right-4 h-8 w-8 text-primary/20" />
                                <Image 
                                    src="https://placehold.co/600x400.png"
                                    alt="Gau Mata"
                                    width={150}
                                    height={100}
                                    className="mx-auto rounded-md shadow-md mb-4"
                                    data-ai-hint="holy cow"
                                />
                                <h3 className="font-headline text-xl text-primary">Digital Gau Seva Certificate</h3>
                                <p className="text-muted-foreground text-sm">This certifies that a seva of</p>
                                <p className="font-bold text-2xl my-2">₹{details.amount}</p>
                                <p className="text-muted-foreground text-sm">has been made for the well-being of Gau Mata.</p>
                                {details.dedication && (
                                    <div className="mt-2 p-2 bg-muted/50 rounded-md">
                                        <p className="text-xs text-muted-foreground">In the name of:</p>
                                        <p className="font-semibold text-sm italic">"{details.dedication}"</p>
                                    </div>
                                )}
                           </div>
                           
                            <Separator />
                            <div className="text-left space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Seva Type</span>
                                    <Badge variant="secondary" className="text-base">{details.sevaType}</Badge>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Goshala</span>
                                    <span>{details.goshalaName}</span>
                                </div>
                            </div>
                            <Separator />
                            <div className="flex gap-4 justify-center pt-4">
                                <Button variant="outline" onClick={handleDownload}>
                                    <Download className="mr-2 h-4 w-4"/>
                                    Download Certificate
                                </Button>
                                <Button onClick={handleShare}>
                                    <Share2 className="mr-2 h-4 w-4"/>
                                    Share your Seva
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
