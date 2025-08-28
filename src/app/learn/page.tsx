
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Gem, Crown, GraduationCap, Video, Smile, BookCopy, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import MainNav from '@/components/main-nav';
import { NAV_ITEMS } from '@/lib/nav';
import { learningContent } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Separator } from '@/components/ui/separator';

const PremiumBadge = () => (
    <Badge className="absolute top-2 right-2 bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 border-amber-500 shadow-lg">
        <Gem className="mr-1 h-3 w-3" /> Premium
    </Badge>
);

export default function LearningPage() {
  const { scriptures, videoAudio, courses, kidsFamily } = learningContent;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <BookCopy className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-headline font-bold text-foreground">
            Learning & Content
          </h1>
        </div>
      </header>

      <main className="flex-1 pb-24">
        <div className="container py-6 space-y-12">
          
          {/* Scriptures Section */}
          <section>
            <h2 className="text-2xl font-headline font-bold mb-4 flex items-center gap-2"><BookOpen className="text-primary" /> Scriptures & Texts</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {scriptures.map(item => (
                <Card key={item.id} className="overflow-hidden group">
                  <div className="relative aspect-[3/4]">
                    <Image src={item.imageUrl} alt={item.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={item.hint} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    {item.access === 'premium' && <PremiumBadge />}
                    <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="font-bold font-headline text-lg">{item.title}</h3>
                        <p className="text-xs text-white/80">{item.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <Separator />

          {/* Video & Audio Section */}
          <section>
             <h2 className="text-2xl font-headline font-bold mb-4 flex items-center gap-2"><Video className="text-primary" /> Video & Audio</h2>
              <Carousel opts={{ align: "start" }} className="w-full">
                <CarouselContent>
                    {videoAudio.map(item => (
                        <CarouselItem key={item.id} className="md:basis-1/2 lg:basis-1/3">
                             <Card className="overflow-hidden group">
                                <div className="relative aspect-video">
                                    <Image src={item.imageUrl} alt={item.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={item.hint} />
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                        <PlayCircle className="h-12 w-12 text-white/80" />
                                    </div>
                                    {item.access === 'premium' && <PremiumBadge />}
                                </div>
                                <CardHeader>
                                    <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                                    <CardDescription>{item.type}</CardDescription>
                                </CardHeader>
                            </Card>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="ml-12" />
                <CarouselNext className="mr-12" />
            </Carousel>
          </section>
          
          <Separator />

          {/* Courses Section */}
          <section>
             <h2 className="text-2xl font-headline font-bold mb-4 flex items-center gap-2"><GraduationCap className="text-primary" /> Courses & Programs</h2>
             <div className="grid md:grid-cols-2 gap-4">
                {courses.map(course => (
                    <Card key={course.id} className="flex items-center gap-4 p-4 group">
                        <Image src={course.imageUrl} alt={course.title} width={100} height={100} className="rounded-lg object-cover aspect-square" data-ai-hint={course.hint} />
                        <div className="flex-1">
                            <Badge variant={course.level === 'Beginner' ? 'secondary' : 'default'} className="mb-1">{course.level}</Badge>
                            <h3 className="font-headline font-bold">{course.title}</h3>
                            <p className="text-sm text-muted-foreground">{course.modules} modules • {course.duration}</p>
                            {course.access === 'premium' && <Badge variant="outline" className="mt-2 text-amber-600 border-amber-500">Premium</Badge>}
                        </div>
                        <Button variant="outline">Start Learning</Button>
                    </Card>
                ))}
             </div>
          </section>

          <Separator />

           {/* Kids & Family Section */}
          <section className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6 rounded-2xl">
            <h2 className="text-2xl font-headline font-bold mb-4 flex items-center gap-2"><Smile className="text-primary" /> Kids & Family</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {kidsFamily.map(item => (
                   <Card key={item.id} className="overflow-hidden group text-center">
                       <CardHeader className="p-0">
                            <div className="relative aspect-video">
                                <Image src={item.imageUrl} alt={item.title} fill className="object-cover" data-ai-hint={item.hint} />
                            </div>
                       </CardHeader>
                       <CardContent className="p-4">
                           <Badge variant="secondary" className="mb-2">{item.type}</Badge>
                           <h3 className="font-headline font-bold">{item.title}</h3>
                           <p className="text-sm text-muted-foreground">{item.episodes} episodes</p>
                       </CardContent>
                   </Card>
                ))}
            </div>
          </section>

        </div>
      </main>
      <MainNav items={NAV_ITEMS} />
    </div>
  );
}
