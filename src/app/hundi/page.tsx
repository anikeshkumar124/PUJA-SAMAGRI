
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Gem, Minus, Plus, Sparkles, HandCoins, Check, User, Mic, Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { temples } from '@/lib/data';
import type { Temple } from '@/lib/types';
import { cn } from '@/lib/utils';

const quickAmounts = ['51', '101', '251', '501', '1100'];

export default function HundiPage() {
    const [selectedTemple, setSelectedTemple] = useState<Temple | null>(temples[0]);
    const [amount, setAmount] = useState('101');
    const [customAmount, setCustomAmount] = useState('');
    const [isAnonymous, setIsAnonymous] = useState(false);
    const [sankalp, setSankalp] = useState('');
    const [addons, setAddons] = useState({ prasad: false, archana: false });

    const router = useRouter();
    const { toast } = useToast();

    const handleOfferingSubmit = () => {
        if (!selectedTemple) {
            toast({
                variant: 'destructive',
                title: 'No Temple Selected',
                description: 'Please select a temple for your offering.',
            });
            return;
        }

        const finalAmount = amount === 'custom' ? parseInt(customAmount) : parseInt(amount);

        if (!finalAmount || finalAmount <= 0) {
            toast({
                variant: 'destructive',
                title: 'Invalid Amount',
                description: 'Please select or enter a valid offering amount.',
            });
            return;
        }

        let totalAmount = finalAmount;
        if (addons.prasad) totalAmount += 251; // Mock price
        if (addons.archana) totalAmount += 501; // Mock price

        const hundiDetails = {
            templeName: selectedTemple.name,
            offeringAmount: finalAmount,
            totalAmount: totalAmount,
            isAnonymous: isAnonymous,
            sankalp: sankalp,
            addons: addons,
            date: new Date().toLocaleDateString(),
        };
        
        sessionStorage.setItem('hundiDetails', JSON.stringify(hundiDetails));
        
        toast({
            title: "Processing Offering...",
            description: `Your offering of ₹${totalAmount} is being processed.`,
        });

        router.push('/hundi/success');
    };

    const totalAmount = (amount === 'custom' ? parseInt(customAmount) || 0 : parseInt(amount) || 0) 
                        + (addons.prasad ? 251 : 0) 
                        + (addons.archana ? 501 : 0);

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
                        <Gem className="h-8 w-8 text-primary" />
                        <h1 className="text-2xl font-headline font-bold text-foreground">
                            Virtual Hundi (Offerings)
                        </h1>
                    </div>
                </div>
            </header>

            <main className="flex-1 p-4">
                <div className="container py-6 max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-8 items-start">
                        {/* Left Side - Temple Selection */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-headline font-bold">1. Select a Temple</h2>
                             <div className="grid grid-cols-1 gap-4">
                                {temples.map(temple => (
                                    <Card 
                                        key={temple.id} 
                                        onClick={() => setSelectedTemple(temple)}
                                        className={cn(
                                            "cursor-pointer transition-all",
                                            selectedTemple?.id === temple.id ? "border-primary ring-2 ring-primary" : "hover:shadow-md"
                                        )}
                                    >
                                        <CardContent className="p-4 flex items-center gap-4">
                                            <Image 
                                                src={temple.imageUrl}
                                                alt={temple.name}
                                                width={80}
                                                height={80}
                                                className="rounded-lg object-cover aspect-square"
                                                data-ai-hint="temple india"
                                            />
                                            <div className="flex-1">
                                                <p className="font-bold font-headline">{temple.name}</p>
                                                <p className="text-sm text-muted-foreground">{temple.location}</p>
                                            </div>
                                            {selectedTemple?.id === temple.id && <Check className="h-6 w-6 text-primary" />}
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        {/* Right Side - Offering Details */}
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="font-headline text-xl">2. Enter Offering Details</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div>
                                        <Label className="font-semibold">Offering Amount (₹)</Label>
                                        <RadioGroup value={amount} onValueChange={setAmount} className="mt-2 grid grid-cols-3 gap-2">
                                            {quickAmounts.map(amt => (
                                                <Label key={amt} htmlFor={`amt-${amt}`} className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-3 text-sm hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                                    <RadioGroupItem value={amt} id={`amt-${amt}`} className="peer sr-only" />
                                                    ₹{amt}
                                                </Label>
                                            ))}
                                            <Label htmlFor="custom" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-3 text-sm hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                                <RadioGroupItem value="custom" id="custom" className="peer sr-only" />
                                                Custom
                                            </Label>
                                        </RadioGroup>
                                        {amount === 'custom' && (
                                            <Input 
                                                type="number" 
                                                placeholder="Enter custom amount"
                                                value={customAmount}
                                                onChange={e => setCustomAmount(e.target.value)}
                                                className="mt-2"
                                            />
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between rounded-lg border p-3">
                                        <div>
                                            <Label htmlFor="anonymous-offering" className="font-semibold">Anonymous Offering</Label>
                                            <p className="text-xs text-muted-foreground">Your name will not be displayed.</p>
                                        </div>
                                        <Switch
                                            id="anonymous-offering"
                                            checked={isAnonymous}
                                            onCheckedChange={setIsAnonymous}
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="sankalp" className="font-semibold">Sankalp / Message (Optional)</Label>
                                        <Textarea 
                                            id="sankalp"
                                            placeholder="e.g., For my family's well-being..."
                                            value={sankalp}
                                            onChange={e => setSankalp(e.target.value)}
                                            className="mt-2"
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                             <Card>
                                <CardHeader>
                                    <CardTitle className="font-headline text-xl">3. Add-ons</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                     <div className={cn("flex items-center justify-between rounded-lg border p-3 transition-colors", addons.prasad && "border-primary")}>
                                        <div className="flex items-center gap-3">
                                            <HandCoins className="h-5 w-5 text-primary" />
                                            <div>
                                                <Label htmlFor="prasad-delivery" className="font-semibold">Prasad Delivery (+₹251)</Label>
                                                <p className="text-xs text-muted-foreground">Get blessed prasad at your doorstep.</p>
                                            </div>
                                        </div>
                                        <Switch
                                            id="prasad-delivery"
                                            checked={addons.prasad}
                                            onCheckedChange={checked => setAddons(a => ({...a, prasad: checked}))}
                                        />
                                    </div>
                                     <div className={cn("flex items-center justify-between rounded-lg border p-3 transition-colors", addons.archana && "border-primary")}>
                                        <div className="flex items-center gap-3">
                                            <Mic className="h-5 w-5 text-primary" />
                                            <div>
                                                <Label htmlFor="archana" className="font-semibold">Name & Gotra Archana (+₹501)</Label>
                                                <p className="text-xs text-muted-foreground">Pooja in your name at the temple.</p>
                                            </div>
                                        </div>
                                        <Switch
                                            id="archana"
                                            checked={addons.archana}
                                            onCheckedChange={checked => setAddons(a => ({...a, archana: checked}))}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card>
                                <CardHeader>
                                    <CardTitle className="font-headline text-lg">Total Amount</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-3xl font-bold text-center text-primary">
                                        ₹{totalAmount.toLocaleString()}
                                    </p>
                                </CardContent>
                            </Card>

                            <Button onClick={handleOfferingSubmit} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6">
                                Proceed to Offer
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

    