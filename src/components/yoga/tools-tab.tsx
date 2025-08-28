
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { meditationTools } from "@/lib/data";

export default function ToolsTab() {
    return (
        <div className="space-y-6">
            <h3 className="text-2xl font-headline font-bold text-center">Wellness Tools</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {meditationTools.map(tool => (
                    <Card key={tool.id} className="text-center">
                        <CardHeader className="items-center">
                            <div className="p-4 bg-primary/10 rounded-full">
                                <tool.icon className="h-8 w-8 text-primary"/>
                            </div>
                            <CardTitle className="font-headline pt-2">{tool.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription>{tool.description}</CardDescription>
                            <Button variant="outline" className="mt-4">Launch Tool</Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
