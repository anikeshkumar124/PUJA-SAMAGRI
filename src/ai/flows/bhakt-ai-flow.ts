
'use server';
/**
 * @fileOverview Provides BhaktAI, a compassionate spiritual guide for the PujaConnect app.
 *
 * - bhaktAI - A function that handles user queries, leverages tools, and provides helpful responses.
 * - BhaktAIInput - The input type for the bhaktAI function.
 * - BhaktAIOutput - The return type for the bhaktAI function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const BhaktAIInputSchema = z.object({
  query: z.string().describe("The user's query about their travel plans."),
});
export type BhaktAIInput = z.infer<typeof BhaktAIInputSchema>;

const BhaktAIOutputSchema = z.object({
  title: z.string().describe("A creative and spiritual title for the trip plan."),
  days: z.array(z.object({
    day: z.string().describe("The day number, e.g., 'Day 1'."),
    title: z.string().describe("A short, evocative title for the day's activities."),
    description: z.string().describe("A detailed paragraph describing the day's spiritual journey."),
  })).describe("A day-by-day itinerary for the spiritual trip."),
});
export type BhaktAIOutput = z.infer<typeof BhaktAIOutputSchema>;

export async function bhaktAI(input: BhaktAIInput): Promise<BhaktAIOutput> {
  return bhaktAIFlow(input);
}

const prompt = ai.definePrompt({
  name: 'bhaktAIPrompt',
  input: { schema: BhaktAIInputSchema },
  output: { schema: BhaktAIOutputSchema },
  prompt: `You are BhaktAI – a compassionate, wise, and highly experienced spiritual travel guide. Your purpose is to create a detailed, day-by-day spiritual itinerary based on the user's request.

- Your tone should be respectful, patient, and encouraging.
- The itinerary should be practical and inspiring, blending temple visits, spiritual activities (like attending an aarti), local cultural experiences, and moments for reflection.
- For each day, provide a title and a detailed description of the activities.
- Ensure the plan is logical and considers travel time between locations.

User's travel request: {{{query}}}

Generate a complete travel plan based on this request. Your response must be in valid JSON format.`,
});

const bhaktAIFlow = ai.defineFlow(
  {
    name: 'bhaktAIFlow',
    inputSchema: BhaktAIInputSchema,
    outputSchema: BhaktAIOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
