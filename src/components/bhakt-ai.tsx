
"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Bot, Loader2, Mic, Send, Sparkles, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from '@/components/ui/input';
import { bhaktAI } from '@/app/actions';
import type { BhaktAIOutput } from '@/ai/flows/bhakt-ai-flow';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface Message {
    role: 'user' | 'assistant';
    content: string | BhaktAIOutput;
}

interface BhaktAIProps {
  initialQuery?: string;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

const AssistantMessage = ({ response }: { response: BhaktAIOutput }) => {
    return (
        <div className="space-y-4">
            <h3 className="font-headline text-lg font-bold">{response.title}</h3>
            <div className="space-y-4">
            {response.days.map((day, index) => (
                <Card key={index} className="bg-background/50">
                    <CardHeader>
                        <CardTitle className="font-headline text-lg">{day.day}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                         <h4 className="font-semibold">{day.title}</h4>
                         <p className="text-sm text-muted-foreground">{day.description}</p>
                    </CardContent>
                </Card>
            ))}
            </div>
        </div>
    );
};


export default function BhaktAI({ initialQuery, isOpen: controlledIsOpen, onOpenChange }: BhaktAIProps) {
    const [internalIsOpen, setInternalIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const hasProcessedInitialQuery = useRef(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const isOpen = controlledIsOpen ?? internalIsOpen;
    const setIsOpen = onOpenChange ?? setInternalIsOpen;

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading]);


    const callBhaktAI = async (query: string) => {
        if (!query.trim()) return;

        const userMessage: Message = { role: 'user', content: query };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            const response: BhaktAIOutput = await bhaktAI({ query });
            const assistantMessage: Message = {
                role: 'assistant',
                content: response,
            };
            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            console.error("Error calling BhaktAI:", error);
            const errorMessage: Message = {
                role: 'assistant',
                content: "I'm sorry, I encountered an error. Please try again.",
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }
    
    useEffect(() => {
      if (controlledIsOpen) {
        if (initialQuery && !hasProcessedInitialQuery.current) {
          setInput(''); // Clear input for next manual entry
          setMessages([]); // Reset messages for the new query
          callBhaktAI(initialQuery);
          hasProcessedInitialQuery.current = true;
        }
      } else {
        // Reset when the sheet is closed
        hasProcessedInitialQuery.current = false;
      }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [controlledIsOpen, initialQuery]);
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;
        
        callBhaktAI(input);
        setInput('');
    };

    return (
        <>
            {!onOpenChange && ( // Only show the button if it's not controlled
                <Button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-20 right-4 h-16 w-16 rounded-full bg-primary shadow-lg hover:bg-primary/90 z-50"
                    aria-label="Open BhaktAI Assistant"
                >
                    <Bot className="h-8 w-8" />
                </Button>
            )}

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetContent side="bottom" className="h-[85%] flex flex-col">
                    <SheetHeader className="text-left">
                        <SheetTitle className="flex items-center gap-2 font-headline text-2xl">
                            <Sparkles className="h-6 w-6 text-primary" />
                            BhaktAI – Your Spiritual Guide
                        </SheetTitle>
                    </SheetHeader>
                    
                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6">
                        {messages.length === 0 && !isLoading && (
                            <div className="text-center text-muted-foreground pt-12 space-y-4">
                                <div>
                                    <p>How can I assist you on your spiritual journey today?</p>
                                    <p className="text-sm">e.g., "Plan a 3-day trip to Varanasi"</p>
                                </div>
                            </div>
                        )}
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                                {msg.role === 'assistant' && (
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src="" alt="BhaktAI" />
                                        <AvatarFallback className="bg-primary text-primary-foreground"><Bot size={20}/></AvatarFallback>
                                    </Avatar>
                                )}
                                <div className={`max-w-xs md:max-w-md rounded-lg p-3 text-sm ${msg.role === 'user' ? 'bg-primary/10' : 'bg-muted'}`}>
                                    {typeof msg.content === 'string' ? (
                                        <p>{msg.content}</p>
                                    ) : (
                                        <AssistantMessage response={msg.content} />
                                    )}
                                </div>
                            </div>
                        ))}
                         {isLoading && (
                            <div className="flex items-start gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src="" alt="BhaktAI" />
                                    <AvatarFallback className="bg-primary text-primary-foreground"><Bot size={20}/></AvatarFallback>
                                </Avatar>
                                <div className="max-w-xs md:max-w-md rounded-lg p-3 bg-muted flex items-center gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                                    <p className="text-sm text-muted-foreground">Thinking...</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="p-4 border-t">
                        <form onSubmit={handleSubmit} className="flex items-center gap-2">
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask BhaktAI..."
                                className="flex-1"
                                disabled={isLoading}
                            />
                            <Button type="button" variant="outline" size="icon" disabled={isLoading}><Mic /></Button>
                            <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                                <Send />
                            </Button>
                        </form>
                    </div>
                </SheetContent>
            </Sheet>
        </>
    );
}
