
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, User, Clock, Calendar as CalendarIcon, CreditCard, Sparkles, HelpCircle, PlayCircle, PartyPopper, BookOpen, MessagesSquare, Star, Search, Wallet, Landmark, CheckCircle, Share2, CalendarPlus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { guidanceServices, guides } from '@/lib/data';
import type { Guide } from '@/lib/types';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { useRouter } from 'next/navigation';

const steps = [
  { id: 'type', title: 'Type', icon: Sparkles },
  { id: 'guide', title: 'Guide', icon: User },
  { id: 'slot', title: 'Slot', icon: Clock },
  { id: 'pay', title: 'Pay', icon: CreditCard },
  { id: 'confirm', title: 'Confirm', icon: Check },
];

const GuideCard = ({ guide, onSelect, isSelected }: { guide: Guide, onSelect: (id: string) => void, isSelected: boolean }) => (
    <Card className={cn("transition-all", isSelected ? "border-primary ring-2 ring-primary" : "hover:shadow-md")}>
        <CardHeader className="flex-row items-start gap-4 space-y-0">
             <Image 
                src={guide.imageUrl}
                alt={guide.name}
                width={80}
                height={80}
                className="rounded-full object-cover aspect-square border-2 border-muted"
                data-ai-hint="portrait priest"
            />
            <div className="flex-1 space-y-1">
                <CardTitle className="font-headline text-lg">{guide.name}</CardTitle>
                <CardDescription>{guide.tradition}</CardDescription>
                <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <span className="font-bold">{guide.rating.toFixed(1)}</span>
                    <span className="text-xs text-muted-foreground">({guide.reviews} reviews)</span>
                </div>
            </div>
            {guide.online && (
                 <Badge variant="outline" className="text-green-600 border-green-600">
                    <span className="relative flex h-2 w-2 mr-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    Online
                </Badge>
            )}
        </CardHeader>
        <CardContent className="space-y-3">
             <div className="flex flex-wrap gap-1 text-xs">
                {guide.specialization.map(s => <Badge key={s} variant="secondary">{s}</Badge>)}
             </div>
             <p className="text-xs text-muted-foreground">Languages: {guide.languages.join(', ')}</p>
             <div className="border-t pt-3">
                 <p className="text-sm font-semibold">Session Fees:</p>
                 <ul className="text-xs text-muted-foreground list-disc list-inside">
                     <li>15 mins: ₹{guide.fees["15"]}</li>
                     <li>30 mins: ₹{guide.fees["30"]}</li>
                     <li>60 mins: ₹{guide.fees["60"]}</li>
                 </ul>
             </div>
             <Button onClick={() => onSelect(guide.guideId)} className={cn("w-full mt-2", isSelected && "bg-accent text-accent-foreground hover:bg-accent/90")}>
                {isSelected ? <><Check className="mr-2"/> Selected</> : 'Select Guide'}
             </Button>
        </CardContent>
    </Card>
);

export default function OnlineGuidanceBookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedType, setSelectedType] = useState('');
  const [description, setDescription] = useState('');
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const router = useRouter();

  const selectedGuide = guides.find(g => g.guideId === selectedGuideId);
  const selectedService = guidanceServices.find(s => s.id === selectedType);

  const isStep1Valid = selectedType && description.length >= 10;
  const isStep2Valid = selectedGuideId !== null;
  // Placeholder, will be updated in next steps
  const isStep3Valid = true; 
  const isStep4Valid = termsAccepted;

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Step 1: What guidance do you need?</CardTitle>
              <CardDescription>Select a category and briefly describe your needs.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <RadioGroup value={selectedType} onValueChange={setSelectedType}>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                    {guidanceServices.map((service) => (
                         <Label
                            key={service.id}
                            htmlFor={service.id}
                            className={cn(
                                "flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer",
                                selectedType === service.id && "border-primary"
                            )}
                        >
                            <RadioGroupItem value={service.id} id={service.id} className="peer sr-only" />
                            <service.icon className="h-8 w-8 mb-2 text-primary" />
                            <span className="font-semibold text-center text-sm">{service.title}</span>
                         </Label>
                    ))}
                    </div>
                </RadioGroup>
                
                <Textarea 
                    placeholder="Describe your need (e.g., 'I need help with the correct procedure for Satyanarayan Pooja at home.')"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    minLength={10}
                />
            </CardContent>
          </Card>
        );
      case 2:
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Step 2: Select a Guide</CardTitle>
                    <CardDescription>Choose an expert for your session.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Filters and Search */}
                     <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="Search by name or language..." className="pl-10"/>
                        </div>
                         <Select defaultValue="rating">
                            <SelectTrigger className="w-full md:w-[180px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="rating">Sort by: Rating</SelectItem>
                                <SelectItem value="price-asc">Sort by: Price (Low to High)</SelectItem>
                                <SelectItem value="price-desc">Sort by: Price (High to Low)</SelectItem>
                                <SelectItem value="exp-desc">Sort by: Experience</SelectItem>
                            </SelectContent>
                        </Select>
                     </div>

                    {/* Guide List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {guides.map(guide => (
                            <GuideCard 
                                key={guide.guideId} 
                                guide={guide} 
                                onSelect={setSelectedGuideId} 
                                isSelected={selectedGuideId === guide.guideId}
                            />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
        case 4:
            if (!selectedGuide || !selectedService) {
                // Should not happen if steps are followed, but a good fallback
                return <Card><CardHeader><CardTitle>Error</CardTitle></CardHeader><CardContent><p>Please go back and select a service and a guide.</p></CardContent></Card>;
            }
            const baseFee = selectedGuide.fees["30"]; // Example: assuming 30 min session for now
            const platformFee = 30;
            const gst = Math.round(baseFee * 0.18);
            const total = baseFee + platformFee + gst;

            return (
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Step 4: Confirm & Pay</CardTitle>
                            <CardDescription>Review your booking details and proceed to payment.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Card>
                                <CardHeader className="flex-row items-center gap-4">
                                    <Image src={selectedGuide.imageUrl} alt={selectedGuide.name} width={60} height={60} className="rounded-full" data-ai-hint="portrait priest"/>
                                    <div>
                                        <CardTitle className="font-headline text-lg">{selectedGuide.name}</CardTitle>
                                        <CardDescription>{selectedService.title} - 30 mins</CardDescription>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-2 text-sm">
                                    <Separator />
                                    <div className="flex justify-between pt-2"><span>Base Fee</span><span>₹{baseFee}</span></div>
                                    <div className="flex justify-between text-muted-foreground"><span>Platform Fee</span><span>₹{platformFee}</span></div>
                                    <div className="flex justify-between text-muted-foreground"><span>GST (18%)</span><span>₹{gst}</span></div>
                                    <Separator />
                                    <div className="flex justify-between font-bold text-base pt-1"><span>Total Amount</span><span>₹{total}</span></div>
                                </CardContent>
                            </Card>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Select Payment Method</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <Accordion type="single" collapsible className="w-full">
                                <AccordionItem value="upi">
                                    <AccordionTrigger className="font-semibold"><Wallet className="mr-2"/> UPI</AccordionTrigger>
                                    <AccordionContent className="text-center text-muted-foreground py-4">
                                        UPI payment options (GPay, PhonePe, etc.) will be shown here.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="cards">
                                    <AccordionTrigger className="font-semibold"><CreditCard className="mr-2"/> Credit/Debit Card</AccordionTrigger>
                                    <AccordionContent className="text-center text-muted-foreground py-4">
                                        Card payment form will be shown here.
                                    </AccordionContent>
                                </AccordionItem>
                                 <AccordionItem value="netbanking">
                                    <AccordionTrigger className="font-semibold"><Landmark className="mr-2"/> Net Banking</AccordionTrigger>
                                    <AccordionContent className="text-center text-muted-foreground py-4">
                                        Net banking options will be shown here.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                             <div className="flex items-center space-x-2 mt-6">
                                <Checkbox id="terms" checked={termsAccepted} onCheckedChange={(checked) => setTermsAccepted(!!checked)} />
                                <label
                                    htmlFor="terms"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    I agree to the terms and refund policy.
                                </label>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            );
        case 5:
            if (!selectedGuide || !selectedService) {
                // Fallback
                return <Card><CardHeader><CardTitle>Error</CardTitle></CardHeader><CardContent><p>Please go back and select a service and a guide.</p></CardContent></Card>;
            }
            return (
                <div className="text-center">
                    <Card>
                        <CardHeader className="items-center">
                            <div className="p-4 bg-green-100 rounded-full">
                                <CheckCircle className="h-12 w-12 text-green-600" />
                            </div>
                            <CardTitle className="text-3xl font-headline mt-4">Booking Confirmed!</CardTitle>
                            <CardDescription>Your Online Guidance session has been successfully booked.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <Card className="text-left">
                                 <CardHeader className="flex-row items-center gap-4">
                                    <Image src={selectedGuide.imageUrl} alt={selectedGuide.name} width={60} height={60} className="rounded-full" data-ai-hint="portrait priest"/>
                                    <div>
                                        <p className="text-sm text-muted-foreground">You will be speaking with</p>
                                        <CardTitle className="font-headline text-lg">{selectedGuide.name}</CardTitle>
                                        <CardDescription>{selectedService.title} - 30 mins</CardDescription>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-2 text-sm">
                                    <Separator />
                                    <div className="flex justify-between items-center pt-2">
                                        <span className="text-muted-foreground">Date & Time</span>
                                        <span className="font-bold">28th August, 2024 at 7:30 PM (IST)</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-muted-foreground">Booking ID</span>
                                        <span>#PC12345</span>
                                    </div>
                                </CardContent>
                            </Card>
                             <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button className="w-full sm:w-auto"><PlayCircle className="mr-2"/>Join Session</Button>
                                <Button variant="outline" className="w-full sm:w-auto"><CalendarPlus className="mr-2"/>Add to Calendar</Button>
                                <Button variant="outline" className="w-full sm:w-auto"><Share2 className="mr-2"/>Share</Button>
                            </div>
                            <Separator />
                             <div>
                                <h3 className="font-headline text-lg mb-2">Next Steps</h3>
                                <ul className="text-sm text-muted-foreground list-disc list-inside text-left max-w-md mx-auto">
                                    <li>Ensure you have a stable internet connection.</li>
                                    <li>Find a quiet, well-lit space for your session.</li>
                                    <li>Have any necessary pooja items or questions ready.</li>
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )
      default:
        return <Card><CardHeader><CardTitle>Coming Soon</CardTitle></CardHeader><CardContent><p>This step is under construction.</p></CardContent></Card>;
    }
  };
  
  const handleNext = () => {
    if(currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
    } else {
        router.push('/');
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
        setCurrentStep(currentStep - 1);
    }
  }
  
  const isContinueDisabled = () => {
    if (currentStep === 1 && !isStep1Valid) return true;
    if (currentStep === 2 && !isStep2Valid) return true;
    if (currentStep === 3 && !isStep3Valid) return true;
    if (currentStep === 4 && !isStep4Valid) return true;
    return false;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/online-guidance">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="text-2xl font-headline font-bold text-foreground">
            Book Online Guidance
          </h1>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-4xl mx-auto space-y-8">
            {/* Stepper */}
            <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                        <div className="flex flex-col items-center">
                            <div className={cn(
                                "flex items-center justify-center w-10 h-10 rounded-full border-2",
                                index + 1 === currentStep ? "bg-primary text-primary-foreground border-primary" :
                                index + 1 < currentStep ? "bg-primary/20 border-primary/30" : "bg-muted"
                            )}>
                                {index + 1 < currentStep ? <Check className="h-5 w-5 text-primary" /> : <step.icon className="h-5 w-5" />}
                            </div>
                            <p className={cn(
                                "text-xs mt-2 text-center",
                                index + 1 === currentStep ? "font-bold text-primary" : "text-muted-foreground"
                            )}>{step.title}</p>
                        </div>
                         {index < steps.length - 1 && <div className={cn(
                             "flex-1 h-1 mx-2",
                             index + 1 < currentStep ? "bg-primary" : "bg-muted"
                         )} />}
                    </React.Fragment>
                ))}
            </div>

            {/* Step Content */}
            {renderStepContent()}

            {/* Navigation */}
            <div className="flex justify-between">
                {currentStep > 1 && currentStep < steps.length ? (
                    <Button variant="outline" onClick={handleBack}>Back</Button>
                ) : <div />}
                
                <Button onClick={handleNext} disabled={isContinueDisabled()}>
                    {currentStep === steps.length ? 'Finish' :
                     currentStep === 4 ? 'Confirm & Pay' : 'Continue'}
                </Button>
            </div>
        </div>
      </main>
    </div>
  );
}
