"use client";

import { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2, Sparkles } from 'lucide-react';
import type { AIRitualAssistantOutput } from "@/ai/flows/ai-ritual-assistant";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { aiRitualAssistant } from '@/app/actions';

const formSchema = z.object({
  ritualName: z.string().min(3, {
    message: "Ritual name must be at least 3 characters.",
  }),
  userContext: z.string().optional(),
});

export default function RitualsTab() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIRitualAssistantOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ritualName: "",
      userContext: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const response = await aiRitualAssistant(values);
      setResult(response);
    } catch (error) {
      console.error("Error calling AI Ritual Assistant:", error);
      // You could use a toast notification here to show the error
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold">AI Ritual Assistant</h2>
        <p className="text-muted-foreground mt-2">
          Get personalized, step-by-step guidance for any pooja or ritual.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Describe Your Ritual</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="ritualName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ritual or Pooja Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Ganesh Pooja, Griha Pravesh" {...field} />
                    </FormControl>
                    <FormDescription>
                      What is the name of the ritual you want to perform?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userContext"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Any Specific Intention? (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., For a new car, for my child's birthday"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Provide any context to help the assistant tailor the guidance.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Get Guidance
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {result && (
        <Card className="mt-6 animate-in fade-in">
          <CardHeader>
            <CardTitle className="font-headline text-primary">Your Ritual Guidance</CardTitle>
            <CardDescription>Follow these steps for {form.getValues('ritualName')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-2 font-headline">Steps:</h3>
              <ol className="list-decimal list-inside space-y-4">
                {result.steps.map((step) => (
                  <li key={step.stepNumber} className="pl-2">
                    <span className="font-semibold">{`Step ${step.stepNumber}:`}</span> {step.instruction}
                  </li>
                ))}
              </ol>
            </div>
            
            {result.mantra && (
              <div>
                <h3 className="font-bold text-lg mb-2 font-headline">Mantra:</h3>
                <p className="italic text-primary bg-primary/10 p-4 rounded-md">{result.mantra}</p>
              </div>
            )}
            
            {result.additionalNotes && (
               <div>
                <h3 className="font-bold text-lg mb-2 font-headline">Additional Notes:</h3>
                <p className="text-muted-foreground">{result.additionalNotes}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </section>
  );
}
