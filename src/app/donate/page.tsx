
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, HeartHandshake, Download, Share2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { temples } from '@/lib/data';
import type { Temple } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';


export default function DonatePage() {
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null);
  const [donationAmount, setDonationAmount] = useState('501');
  const [customAmount, setCustomAmount] = useState('');
  const [purpose, setPurpose] = useState('general');
  const [isRecurring, setIsRecurring] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleDonateNowClick = (temple: Temple) => {
    setSelectedTemple(temple);
  };

  const handleDonationSubmit = () => {
    if (!selectedTemple) return;

    const finalAmount = donationAmount === 'custom' ? customAmount : donationAmount;
    if (!finalAmount || parseInt(finalAmount) <= 0) {
      toast({
        variant: 'destructive',
        title: 'Invalid Amount',
        description: 'Please enter a valid donation amount.',
      });
      return;
    }
    
    // In a real app, this would redirect to a payment gateway.
    // Here we'll simulate a successful payment and redirect to a confirmation page.
    
    const donationDetails = {
        templeName: selectedTemple.name,
        amount: finalAmount,
        purpose: purpose,
        date: new Date().toLocaleDateString(),
        recurring: isRecurring,
    };
    
    sessionStorage.setItem('donationDetails', JSON.stringify(donationDetails));

    toast({
      title: "Processing Donation...",
      description: `Your donation of ₹${finalAmount} to ${selectedTemple.name} is being processed.`,
    });

    setSelectedTemple(null); // Close the dialog
    router.push('/donate/success');
  };

  return (
    <>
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
              <HeartHandshake className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-headline font-bold text-foreground">
                Donate to Temples
              </h1>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4">
          <div className="container py-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {temples.map((temple) => (
                <Card key={temple.id} className="flex flex-col">
                  <CardHeader className="p-0">
                    <div className="relative w-full aspect-video">
                      <Image
                        src={temple.imageUrl}
                        alt={temple.name}
                        fill
                        className="object-cover rounded-t-lg"
                        data-ai-hint="temple india"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4 flex-grow">
                    <CardTitle className="font-headline text-lg">{temple.name}</CardTitle>
                    <CardDescription>{temple.location}</CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Button onClick={() => handleDonateNowClick(temple)} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                      Donate Now
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>

      <Dialog open={!!selectedTemple} onOpenChange={(isOpen) => !isOpen && setSelectedTemple(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">Donate to {selectedTemple?.name}</DialogTitle>
            <DialogDescription>
              Your contribution will support the temple's activities and services.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div>
                <Label className="font-semibold">Select Amount (₹)</Label>
                <RadioGroup value={donationAmount} onValueChange={setDonationAmount} className="mt-2 grid grid-cols-2 gap-4">
                    {['251', '501', '1100', '2100'].map(amount => (
                        <Label key={amount} htmlFor={`amount-${amount}`} className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                            <RadioGroupItem value={amount} id={`amount-${amount}`} className="peer sr-only" />
                            ₹{amount}
                        </Label>
                    ))}
                </RadioGroup>
                <div className="mt-4">
                     <Label htmlFor="custom-amount" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                        <RadioGroupItem value="custom" id="custom-amount" className="peer sr-only" />
                        Custom Amount
                    </Label>
                    {donationAmount === 'custom' && (
                        <Input 
                            type="number" 
                            placeholder="Enter amount" 
                            value={customAmount}
                            onChange={(e) => setCustomAmount(e.target.value)}
                            className="mt-2"
                        />
                    )}
                </div>
            </div>
            <div>
              <Label htmlFor="purpose" className="font-semibold">Purpose / Cause</Label>
              <Select value={purpose} onValueChange={setPurpose}>
                <SelectTrigger id="purpose" className="w-full mt-2">
                  <SelectValue placeholder="Select a purpose" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Donation</SelectItem>
                  <SelectItem value="festival">Festival Fund</SelectItem>
                  <SelectItem value="renovation">Renovation</SelectItem>
                  <SelectItem value="education">Education Support</SelectItem>
                  <SelectItem value="annadanam">Annadanam</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
                <div>
                    <Label htmlFor="recurring-donation" className="font-semibold">Monthly Donation</Label>
                    <p className="text-xs text-muted-foreground">Support the temple every month.</p>
                </div>
                <Switch
                    id="recurring-donation"
                    checked={isRecurring}
                    onCheckedChange={setIsRecurring}
                />
            </div>
            <Separator />
             <Button onClick={handleDonationSubmit} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Proceed to Donate
             </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
