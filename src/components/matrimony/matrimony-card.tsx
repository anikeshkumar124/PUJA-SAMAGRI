
"use client";

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { MatrimonyProfile } from '@/lib/types';
import { CheckCircle, Leaf, MapPin, Sprout, University, X, Heart, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Icons } from '../icons';

interface MatrimonyCardProps {
  profile: MatrimonyProfile;
}

// Helper to calculate age from DOB
const getAge = (dateString: string) => {
    const today = new Date();
    const birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};

export default function MatrimonyCard({ profile }: MatrimonyCardProps) {
    const { toast } = useToast();
    const { name, dob, heightCm, city, education, profession, diet, templeGoing, yoga, photos, verified } = profile.profile;
    const age = getAge(dob);

    const handleAction = (action: 'Like' | 'Pass') => {
        toast({
            title: `${action} Clicked`,
            description: `You have ${action.toLowerCase()}ed ${name}'s profile.`,
        });
    };

    return (
        <Card className="flex flex-col h-full overflow-hidden transition-shadow duration-300 hover:shadow-xl rounded-2xl">
            <CardHeader className="p-0">
                <div className="relative w-full aspect-[3/4]">
                    <Image
                        src={photos[0]}
                        alt={name}
                        fill
                        className="object-cover"
                        data-ai-hint="matrimony portrait"
                    />
                    {verified.id && (
                        <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-blue-500/90 text-white text-xs font-semibold px-2 py-1 rounded-full">
                            <CheckCircle className="h-3 w-3" />
                            Verified
                        </div>
                    )}
                </div>
            </CardHeader>
            <CardContent className="pt-4 flex-grow space-y-3 text-sm">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-headline font-bold">{name}, {age}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{city}</span>
                    </div>
                </div>
                <p className="text-muted-foreground">{heightCm}cm • {profession}</p>
                 <div className="flex flex-wrap gap-2 pt-1">
                    {diet === 'Vegetarian' && <Badge variant="outline" className="border-green-500 text-green-700"><Leaf className="h-3 w-3 mr-1"/>Vegetarian</Badge>}
                    {yoga && <Badge variant="outline" className="border-purple-500 text-purple-700"><Icons.yoga className="h-3 w-3 mr-1"/>Yoga</Badge>}
                    {templeGoing && <Badge variant="outline" className="border-amber-500 text-amber-700"><Icons.temple className="h-3 w-3 mr-1"/>Spiritual</Badge>}
                 </div>
            </CardContent>
            <CardFooter className="p-3 flex gap-3">
                <Button variant="outline" size="icon" className="h-14 w-14 rounded-full border-2 border-red-300 text-red-500 hover:bg-red-50 hover:text-red-600" onClick={() => handleAction('Pass')}>
                    <X className="h-8 w-8" />
                </Button>
                 <Button variant="outline" size="icon" className="h-14 w-14 rounded-full border-2 border-green-300 text-green-500 hover:bg-green-50 hover:text-green-600" onClick={() => handleAction('Like')}>
                    <Heart className="h-7 w-7" />
                </Button>
                <Button variant="outline" size="icon" className="h-14 w-14 rounded-full border-2 border-blue-300 text-blue-500 hover:bg-blue-50 hover:text-blue-600 ml-auto">
                    <Star className="h-7 w-7" />
                </Button>
            </CardFooter>
        </Card>
    );
}
