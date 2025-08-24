
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Heart, Shield, Home } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { goshalas } from '@/lib/data';

const sevaPackages = [
    { id: 'fodder', label: 'Daily Fodder', amount: 300, icon: Home, description: "Provide nutritious food for one cow for a day." },
    { id: 'medical', label: 'Medical Care', amount: 1000, icon: Shield, description: "Sponsor vet services and medicines for a cow in need." },
    { id: 'adopt', label: 'Adopt a Cow', amount: 2100, icon: Heart, description: "Support a cow for a month with all-inclusive care." },
];

const featuredGoshala = goshalas[0];

export default function GauSevaPage() {
    const [selectedPackage, setSelectedPackage] = useState('fodder');
    const [customAmount, setCustomAmount] = useState('');
    const [dedication, setDedication] = useState('');
    const router = useRouter();
    const { toast } = useToast();

    const handleDonationSubmit = () => {
        let finalAmount = 0;
        let description = '';

        if (selectedPackage === 'custom') {
            finalAmount = parseInt(customAmount);
            description = `Custom Gau Grass Fund Donation`;
        } else {
            const pkg = sevaPackages.find(p => p.id === selectedPackage);
            if (pkg) {
                finalAmount = pkg.amount;
                description = pkg.label;
            }
        }

        if (!finalAmount || finalAmount <= 0) {
            toast({
                variant: 'destructive',
                title: 'Invalid Amount',
                description: 'Please select a package or enter a valid custom amount.',
            });
            return;
        }

        const sevaDetails = {
            goshalaName: featuredGoshala.name,
            amount: finalAmount,
            sevaType: description,
            dedication: dedication,
            date: new Date().toLocaleDateString(),
        };
        
        sessionStorage.setItem('gauSevaDetails', JSON.stringify(sevaDetails));
        
        toast({
            title: "Processing Seva...",
            description: `Your contribution of ₹${finalAmount} is being processed.`,
        });

        router.push('/gau-seva/success');
    };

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
                        <Heart className="h-8 w-8 text-primary" />
                        <h1 className="text-2xl font-headline font-bold text-foreground">
                            Gau Seva (Cow Protection)
                        </h1>
                    </div>
                </div>
            </header>

            <main className="flex-1 p-4">
                <div className="container py-6 max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-8 items-start">
                        {/* Left Side - Goshala Info */}
                        <div className="space-y-4">
                            <Card>
                                <CardHeader className="p-0">
                                    <div className="relative w-full aspect-video">
                                        <Image
                                            src={featuredGoshala.imageUrl}
                                            alt={featuredGoshala.name}
                                            fill
                                            className="object-cover rounded-t-lg"
                                            data-ai-hint="cow shelter india"
                                        />
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    <CardTitle className="font-headline text-lg">Seva at {featuredGoshala.name}</CardTitle>
                                    <CardDescription>{featuredGoshala.location}</CardDescription>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        Your seva will provide care, shelter, and nourishment to {featuredGoshala.cows} cows at this goshala.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Side - Seva Form */}
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="font-headline text-xl">Choose Your Seva</CardTitle>
                                    <CardDescription>Select a seva package or contribute a custom amount.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <RadioGroup value={selectedPackage} onValueChange={setSelectedPackage} className="grid grid-cols-1 gap-4">
                                        {sevaPackages.map(pkg => (
                                            <Label key={pkg.id} htmlFor={`pkg-${pkg.id}`} className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                                <div className="flex items-center gap-4">
                                                    <pkg.icon className="h-6 w-6 text-primary" />
                                                    <div>
                                                        <span className="font-semibold">{pkg.label}</span>
                                                        <p className="text-sm text-muted-foreground">{pkg.description}</p>
                                                    </div>
                                                </div>
                                                <span className="font-bold text-lg">₹{pkg.amount}</span>
                                                <RadioGroupItem value={pkg.id} id={`pkg-${pkg.id}`} className="peer sr-only" />
                                            </Label>
                                        ))}
                                    </RadioGroup>
                                    
                                    <div>
                                        <RadioGroup value={selectedPackage} onValueChange={setSelectedPackage}>
                                            <div className="flex items-center space-x-2 mt-4">
                                                <RadioGroupItem value="custom" id="custom" />
                                                <Label htmlFor="custom">Gau Grass Fund (Custom Amount)</Label>
                                            </div>
                                        </RadioGroup>
                                        {selectedPackage === 'custom' && (
                                            <Input 
                                                type="number" 
                                                placeholder="Enter amount (₹)" 
                                                value={customAmount}
                                                onChange={(e) => setCustomAmount(e.target.value)}
                                                className="mt-2"
                                            />
                                        )}
                                    </div>

                                     <div>
                                        <Label htmlFor="dedication" className="font-semibold mt-4 block">Special Dedication (Optional)</Label>
                                        <Textarea
                                            id="dedication"
                                            placeholder="e.g., For my family's well-being..."
                                            value={dedication}
                                            onChange={(e) => setDedication(e.target.value)}
                                            className="mt-2"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Button onClick={handleDonationSubmit} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6">
                                Proceed with Seva
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
