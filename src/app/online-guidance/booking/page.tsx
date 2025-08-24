
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, User, Clock, Calendar as CalendarIcon, CreditCard, Sparkles, HelpCircle, PlayCircle, PartyPopper, BookOpen, MessagesSquare } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const guidanceServices = [
    {
        id: 'pooja-walkthrough',
        icon: PlayCircle,
        title: "Pooja Walkthrough",
        description: "Live, step-by-step guidance."
    },
    {
        id: 'vidhi-doubts',
        icon: HelpCircle,
        title: "Vidhi Doubts",
        description: "Clarify rituals & mantras."
    },
    {
        id: 'festival-prep',
        icon: PartyPopper,
        title: "Festival Preparation",
        description: "Prepare for special occasions."
    },
    {
        id: 'mantra-help',
        icon: BookOpen,
        title: "Scripture & Mantra Help",
        description: "Recitation and meaning."
    },
    {
        id: 'general-qa',
        icon: MessagesSquare,
        title: "General Spiritual Q&A",
        description: "Seek guidance on any topic."
    }
];

const steps = [
  { id: 'type', title: 'Type', icon: Sparkles },
  { id: 'guide', title: 'Guide', icon: User },
  { id: 'slot', title: 'Slot', icon: Clock },
  { id: 'pay', title: 'Pay', icon: CreditCard },
  { id: 'confirm', title: 'Confirm', icon: Check },
];

export default function OnlineGuidanceBookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedType, setSelectedType] = useState('');
  const [description, setDescription] = useState('');

  const isStep1Valid = selectedType && description.length >= 10;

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
                    <div className="grid grid-cols-2 gap-4">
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
        return <Card><CardHeader><CardTitle>Step 2: Select Guide</CardTitle></CardHeader><CardContent><p>Guide selection UI will be here.</p></CardContent></Card>;
      // Add other cases for future steps
      default:
        return <Card><CardHeader><CardTitle>Coming Soon</CardTitle></CardHeader><CardContent><p>This step is under construction.</p></CardContent></Card>;
    }
  };
  
  const handleNext = () => {
    if(currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
        setCurrentStep(currentStep - 1);
    }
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
        <div className="container py-6 max-w-2xl mx-auto space-y-8">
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
                                "text-xs mt-2",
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
                {currentStep > 1 ? (
                    <Button variant="outline" onClick={handleBack}>Back</Button>
                ) : <div />}
                
                {currentStep < steps.length ? (
                    <Button onClick={handleNext} disabled={currentStep === 1 && !isStep1Valid}>
                        Continue
                    </Button>
                ) : (
                    <Button>Proceed to Payment</Button>
                )}
            </div>
        </div>
      </main>
    </div>
  );
}
