
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flame, Sparkles, Sun, Moon, Wind, PlayCircle, Star } from "lucide-react";
import { yogaPractices } from "@/lib/data";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";

const PracticeCard = ({ practice, icon: Icon, timeOfDay }: { practice: any, icon: React.ElementType, timeOfDay: string }) => (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
        <div className="relative aspect-video">
            <Image src={practice.thumbnailUrl} alt={practice.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint="yoga meditation"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute top-2 left-2">
                <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">{practice.durationMin} min</Badge>
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <PlayCircle className="h-16 w-16 text-white/80" />
            </div>
        </div>
        <CardHeader>
            <div className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-primary" />
                <CardTitle className="font-headline text-lg">{timeOfDay}</CardTitle>
            </div>
            <CardDescription>{practice.title}</CardDescription>
        </CardHeader>
    </Card>
);


const StreakWidget = () => (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <Flame className="text-primary"/> Your Wellness Streak
            </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
            <div className="flex items-center justify-center gap-4">
                <span className="text-5xl font-bold">7</span>
                <span className="text-lg text-muted-foreground">Days</span>
            </div>
            <Progress value={7 / 21 * 100} />
            <p className="text-center text-sm text-muted-foreground">You're on your way to a 21-day badge!</p>
        </CardContent>
    </Card>
);

const PointsWidget = () => (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <Star className="text-accent" /> Karma Points
            </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
             <div className="flex items-center justify-center gap-4">
                <span className="text-5xl font-bold">1,250</span>
                <span className="text-lg text-muted-foreground">Points</span>
            </div>
            <Button variant="outline" className="w-full">Redeem Rewards</Button>
        </CardContent>
    </Card>
);

export default function TodayTab() {
    const morningPractice = yogaPractices.find(p => p.category === 'yoga');
    const middayPractice = yogaPractices.find(p => p.category === 'breathwork');
    const eveningPractice = yogaPractices.find(p => p.category === 'meditation');
    
    return (
        <div className="space-y-8">
            <section className="text-center bg-gradient-to-br from-primary/10 to-accent/10 p-6 rounded-lg">
                <h2 className="text-3xl font-headline font-bold">Namaste, Devotee!</h2>
                <p className="text-muted-foreground mt-2">Ready for your daily wellness practice? Consistency is the key to inner peace.</p>
            </section>
            
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StreakWidget />
                <PointsWidget />
            </section>
            
            <section className="space-y-6">
                <h3 className="text-2xl font-headline font-bold text-center">Today's Practices</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {morningPractice && <PracticeCard practice={morningPractice} icon={Sun} timeOfDay="Morning Yoga" />}
                    {middayPractice && <PracticeCard practice={middayPractice} icon={Wind} timeOfDay="Mid-day Breath" />}
                    {eveningPractice && <PracticeCard practice={eveningPractice} icon={Moon} timeOfDay="Evening Meditation" />}
                </div>
            </section>
        </div>
    );
}
