
"use client";

import Link from 'next/link';
import { ArrowLeft, Video, PlayCircle, HelpCircle, PartyPopper, BookOpen, MessagesSquare } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const guidanceServices = [
    {
        icon: PlayCircle,
        title: "Pooja Walkthrough",
        description: "Live, step-by-step guidance from a priest while you perform your pooja at home."
    },
    {
        icon: HelpCircle,
        title: "Vidhi Doubts",
        description: "Clarify rituals, mantra pronunciation, and procedures with an experienced guide."
    },
    {
        icon: PartyPopper,
        title: "Festival Preparation",
        description: "Learn how to correctly perform rituals for Navratri, Diwali, and other festivals."
    },
    {
        icon: BookOpen,
        title: "Scripture & Mantra Help",
        description: "Get help with recitation, understanding meanings, and learning new shlokas."
    },
    {
        icon: MessagesSquare,
        title: "General Spiritual Q&A",
        description: "Seek guidance on spiritual matters, do's & don'ts, and righteous living."
    }
];


export default function OnlineGuidancePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/category/priests">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Video className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Online Guidance
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="container py-6 space-y-8">
            <div className="text-center">
                <h2 className="text-3xl font-headline font-bold">Live Priest Guidance on Video Call</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                    Get one-on-one video guidance from our expert priests for all your spiritual needs, right from the comfort of your home.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {guidanceServices.map((service, index) => (
                    <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                        <CardHeader className="items-center">
                             <div className="p-4 bg-primary/10 rounded-full">
                                <service.icon className="h-8 w-8 text-primary" />
                            </div>
                            <CardTitle className="font-headline pt-2">{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription>{service.description}</CardDescription>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="text-center pt-4">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                    <Link href="/online-guidance/booking">Find a Guide & Book a Session</Link>
                </Button>
            </div>
        </div>
      </main>
    </div>
  );
}
