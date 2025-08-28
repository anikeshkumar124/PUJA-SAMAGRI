
"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { yogaCourses } from "@/lib/data";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { Gem, PlayCircle, Star } from "lucide-react";

const CourseCard = ({ course }: { course: any }) => (
    <Card className="flex flex-col h-full overflow-hidden group hover:shadow-lg transition-shadow">
        <CardHeader className="p-0">
            <div className="relative aspect-video">
                <Image src={course.imageUrl} alt={course.title} fill className="object-cover" data-ai-hint="yoga course"/>
                 {course.isPremium && (
                    <Badge className="absolute top-2 right-2 bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-900 border-amber-500 shadow-lg">
                        <Gem className="mr-1 h-3 w-3" /> Premium
                    </Badge>
                )}
            </div>
        </CardHeader>
        <CardContent className="pt-4 flex-grow">
            <Badge variant={course.level === 'Beginner' ? 'secondary' : 'default'} className="mb-2">{course.level}</Badge>
            <CardTitle className="font-headline text-lg">{course.title}</CardTitle>
            <CardDescription className="text-sm mt-1">
                {course.durationDays} Days • by {course.instructor.name}
            </CardDescription>
        </CardContent>
        <CardFooter>
            <Button className="w-full">
                <PlayCircle className="mr-2 h-4 w-4" />
                Start Course
            </Button>
        </CardFooter>
    </Card>
);

export default function CoursesTab() {
    return (
        <div className="space-y-8">
            <section>
                <h3 className="text-2xl font-headline font-bold mb-4">Beginner Courses</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {yogaCourses.filter(c => c.category === 'beginner').map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            </section>
             <section>
                <h3 className="text-2xl font-headline font-bold mb-4">Advanced Programs</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {yogaCourses.filter(c => c.category === 'advanced').map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            </section>
        </div>
    );
}
