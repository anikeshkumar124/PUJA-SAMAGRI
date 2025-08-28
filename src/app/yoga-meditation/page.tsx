
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sprout } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TodayTab from '@/components/yoga/today-tab';
import CoursesTab from '@/components/yoga/courses-tab';
import LiveTab from '@/components/yoga/live-tab';
import RetreatsTab from '@/components/yoga/retreats-tab';
import ToolsTab from '@/components/yoga/tools-tab';


export default function YogaMeditationPage() {
    const [activeTab, setActiveTab] = useState('today');
    
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to Home</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Sprout className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Yoga & Meditation
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-sm border-b">
                <TabsList className="container grid w-full grid-cols-5 h-12 rounded-none bg-transparent border-0 p-0">
                    <TabsTrigger value="today" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent">Today</TabsTrigger>
                    <TabsTrigger value="courses" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent">Courses</TabsTrigger>
                    <TabsTrigger value="live" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent">Live</TabsTrigger>
                    <TabsTrigger value="retreats" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent">Retreats</TabsTrigger>
                    <TabsTrigger value="tools" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent">Tools</TabsTrigger>
                </TabsList>
            </div>
          
            <div className="container py-6">
                <TabsContent value="today">
                    <TodayTab />
                </TabsContent>
                <TabsContent value="courses">
                    <CoursesTab />
                </TabsContent>
                <TabsContent value="live">
                    <LiveTab />
                </TabsContent>
                <TabsContent value="retreats">
                    <RetreatsTab />
                </TabsContent>
                <TabsContent value="tools">
                    <ToolsTab />
                </TabsContent>
            </div>
        </Tabs>
      </main>
    </div>
  );
}
