
"use client";

import type { BhaktAIOutput } from "@/ai/flows/bhakt-ai-flow";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, Star, Utensils, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface JourneyDisplayProps {
  response: BhaktAIOutput;
  onBack: () => void;
}

const StopDisplay = ({ stop }: { stop: BhaktAIOutput['dayParts'][0]['stops'][0] }) => {
    return (
        <div className="border-b border-gray-200 pb-6 mb-6">
            <h3 className="text-xl font-bold font-headline mb-2">{stop.stopTitle}</h3>
            {stop.bestTime && <p className="text-sm text-muted-foreground mb-3">Best Time: {stop.bestTime}</p>}
            
            <p className="mb-4">{stop.experience}</p>

            {stop.proTip && (
                <div className="my-4 p-4 bg-amber-50 border-l-4 border-amber-400">
                    <h4 className="font-bold flex items-center gap-2 mb-2"><Star className="h-5 w-5 text-amber-500"/>Pandit Ji's Pro Tip</h4>
                    <p className="text-sm text-amber-900">{stop.proTip}</p>
                </div>
            )}

            {stop.localExperience && (
                 <div className="my-4 p-4 bg-teal-50 border-l-4 border-teal-400">
                    <h4 className="font-bold flex items-center gap-2 mb-2"><Utensils className="h-5 w-5 text-teal-500"/>Local Experience</h4>
                    <p className="text-sm text-teal-900">{stop.localExperience}</p>
                </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-4">
                {stop.dos && stop.dos.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="font-semibold flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600"/>Do's</h4>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            {stop.dos.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                )}
                {stop.donts && stop.donts.length > 0 && (
                    <div className="space-y-2">
                         <h4 className="font-semibold flex items-center gap-2"><XCircle className="h-4 w-4 text-red-600"/>Don'ts</h4>
                         <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            {stop.donts.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};


export default function JourneyDisplay({ response, onBack }: JourneyDisplayProps) {
    const { toast } = useToast();

    const handleShare = () => {
        navigator.clipboard.writeText(`Check out this spiritual journey I planned with PujaConnect: ${response.title}`);
        toast({
            title: "Copied to clipboard!",
            description: "You can now share this journey.",
        });
    };

    return (
        <div className="fixed inset-0 bg-background z-50 flex flex-col">
            <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur-sm">
                <div className="container flex h-16 items-center justify-between">
                    <Button variant="ghost" size="icon" onClick={onBack}>
                        <ArrowLeft className="h-5 w-5" />
                        <span className="sr-only">Back</span>
                    </Button>
                    <h1 className="text-lg font-headline font-bold text-foreground truncate px-4">
                        Your Spiritual Journey
                    </h1>
                    <Button variant="ghost" size="icon" onClick={handleShare}>
                        <Share2 className="h-5 w-5" />
                        <span className="sr-only">Share</span>
                    </Button>
                </div>
            </header>
            
            <main className="flex-1 overflow-y-auto">
                <div className="container py-8 md:py-12 max-w-4xl mx-auto px-5 md:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline mb-6 text-center">{response.title}</h2>

                    <div className="space-y-10">
                        {response.dayParts.map((part, index) => (
                            <section key={index}>
                                <h3 className="text-2xl font-bold text-primary font-headline mb-6">{part.title}</h3>
                                <div className="space-y-6">
                                    {part.stops.map((stop, stopIndex) => (
                                        <StopDisplay key={stopIndex} stop={stop} />
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>

                    {response.finalReflection && (
                        <section className="mt-12 p-6 bg-muted rounded-lg">
                            <h3 className="text-2xl font-bold font-headline mb-4">{response.finalReflection.title}</h3>
                            <div className="space-y-2 text-muted-foreground">
                                {response.finalReflection.notes.map((note, i) => <p key={i}>- {note}</p>)}
                            </div>
                        </section>
                    )}
                </div>
            </main>
        </div>
    );
}
