
"use client";

import React from "react"; // safe to include even with the new JSX transform
import { useState } from "react";
import { ArrowLeft, User, Heart, Briefcase, Camera } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

const steps = [
  { id: 1, title: "Basics", icon: User },
  { id: 2, title: "Lifestyle", icon: Heart },
  { id: 3, title: "Career", icon: Briefcase },
  { id: 4, title: "Photos", icon: Camera },
];

interface MatrimonyProfileSetupProps {
    onProfileCreated: () => void;
}

export default function MatrimonyProfileSetup({ onProfileCreated }: MatrimonyProfileSetupProps) {
    const [currentStep, setCurrentStep] = useState(1);
    const { toast } = useToast();
    
    const handleNext = () => {
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1);
        } else {
            toast({
                title: "Profile Created!",
                description: "Welcome! You can now start discovering matches.",
            });
            onProfileCreated();
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };
    
    const progress = (currentStep / steps.length) * 100;

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
                <div className="container flex h-16 items-center space-x-4">
                    <Button variant="ghost" size="icon" onClick={handleBack} disabled={currentStep === 1}>
                        <ArrowLeft className="h-5 w-5" />
                        <span className="sr-only">Back</span>
                    </Button>
                    <h1 className="text-xl font-headline font-bold text-foreground">
                        Create Your Matrimony Profile
                    </h1>
                </div>
            </header>
            <main className="flex-1 flex flex-col items-center p-4">
                <div className="w-full max-w-lg space-y-6">
                    <div className="text-center">
                        <p className="text-sm text-muted-foreground">Step {currentStep} of {steps.length}: {steps[currentStep - 1].title}</p>
                        <Progress value={progress} className="mt-2"/>
                    </div>
                
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline">
                                <steps[currentStep-1].icon className="h-6 w-6 text-primary" />
                                {steps[currentStep-1].title} Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <p className="text-center text-muted-foreground p-8">
                                    This is a placeholder for the onboarding form fields for Step {currentStep}.
                                    A complete form with all necessary inputs would be built here.
                                </p>
                                <Label htmlFor={`field-${currentStep}`}>Sample Field</Label>
                                <Input id={`field-${currentStep}`} placeholder={`Enter your ${steps[currentStep - 1].title.toLowerCase()}...`} />
                            </div>
                        </CardContent>
                    </Card>

                    <Button size="lg" className="w-full" onClick={handleNext}>
                        {currentStep === steps.length ? 'Finish & Create Profile' : 'Save & Continue'}
                    </Button>
                </div>
            </main>
        </div>
    );
}
