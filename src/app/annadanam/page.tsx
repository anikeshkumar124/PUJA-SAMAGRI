
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Pen, Heart, Calendar, User, Repeat } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { temples } from '@/lib/data';

const donationPackages = [
    { id: '10', label: 'Feed 10 people', amount: 500 },
    { id: '25', label: 'Feed 25 people', amount: 1250 },
    { id: '50', label: 'Feed 50 people', amount: 2500 },
    { id: '100', label: 'Feed 100 people', amount: 5000 },
];

const featuredTemple = temples[0]; // Using Kashi Vishwanath as the featured temple

export default function AnnadanamPage() {
    const [selectedPackage, setSelectedPackage] = useState('25');
    const [customAmount, setCustomAmount] = useState('');
    const [frequency, setFrequency] = useState('one-time');
    const [dedication, setDedication] = useState('');
    const router = useRouter();
    const { toast } = useToast();

    const handleDonationSubmit = () => {
        let finalAmount = 0;
        let description = '';

        if (selectedPackage === 'custom') {
            finalAmount = parseInt(customAmount);
            description = `Custom Annadanam Donation`;
        } else {
            const pkg = donationPackages.find(p => p.id === selectedPackage);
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

        const donationDetails = {
            templeName: featuredTemple.name,
            amount: finalAmount,
            description: description,
            frequency: frequency,
            dedication: dedication,
            date: new Date().toLocaleDateString(),
        };
        
        sessionStorage.setItem('annadanamDetails', JSON.stringify(donationDetails));
        
        toast({
            title: "Processing Annadanam...",
            description: `Your donation of ₹${finalAmount} is being processed.`,
        });

        router.push('/annadanam/success');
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
                        <Pen className="h-8 w-8 text-primary" />
                        <h1 className="text-2xl font-headline font-bold text-foreground">
                            Annadanam (Food Donation)
                        </h1>
                    </div>
                </div>
            </header>

            <main className="flex-1 p-4">
                <div className="container py-6 max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-8 items-start">
                        {/* Left Side - Temple Info & Image */}
                        <div className="space-y-4">
                            <Card>
                                <CardHeader className="p-0">
                                    <div className="relative w-full aspect-video">
                                        <Image
                                            src={featuredTemple.imageUrl}
                                            alt={featuredTemple.name}
                                            fill
                                            className="object-cover rounded-t-lg"
                                            data-ai-hint="temple india"
                                        />
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    <CardTitle className="font-headline text-lg">Annadanam at {featuredTemple.name}</CardTitle>
                                    <CardDescription>{featuredTemple.location}</CardDescription>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        Your generous donation will provide wholesome meals to devotees and those in need at this sacred place.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Side - Donation Form */}
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="font-headline text-xl">Choose Your Contribution</CardTitle>
                                    <CardDescription>Select a package or enter a custom amount to donate.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <RadioGroup value={selectedPackage} onValueChange={setSelectedPackage} className="grid grid-cols-2 gap-4">
                                        {donationPackages.map(pkg => (
                                            <Label key={pkg.id} htmlFor={`pkg-${pkg.id}`} className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                                <RadioGroupItem value={pkg.id} id={`pkg-${pkg.id}`} className="peer sr-only" />
                                                <span className="font-semibold">{pkg.label}</span>
                                                <span className="text-sm text-muted-foreground">₹{pkg.amount}</span>
                                            </Label>
                                        ))}
                                    </RadioGroup>
                                    
                                    <div>
                                        <RadioGroup value={selectedPackage} onValueChange={setSelectedPackage}>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="custom" id="custom" />
                                                <Label htmlFor="custom">Custom Amount</Label>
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
                                        <Label htmlFor="frequency" className="font-semibold">Frequency</Label>
                                        <Select value={frequency} onValueChange={setFrequency}>
                                            <SelectTrigger id="frequency" className="w-full mt-2">
                                                <SelectValue placeholder="Select frequency" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="one-time">
                                                    <div className="flex items-center gap-2"><Calendar className="h-4 w-4" />One-Time Donation</div>
                                                </SelectItem>
                                                <SelectItem value="monthly">
                                                     <div className="flex items-center gap-2"><Repeat className="h-4 w-4" />Monthly Donation</div>
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                     <div>
                                        <Label htmlFor="dedication" className="font-semibold">Special Dedication (Optional)</Label>
                                        <Textarea
                                            id="dedication"
                                            placeholder="e.g., In memory of..."
                                            value={dedication}
                                            onChange={(e) => setDedication(e.target.value)}
                                            className="mt-2"
                                        />
                                    </div>

                                </CardContent>
                            </Card>
                            
                            <Button onClick={handleDonationSubmit} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6">
                                Proceed to Donate
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
