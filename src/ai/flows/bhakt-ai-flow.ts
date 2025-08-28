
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
import * as bhaktAITools from '@/ai/tools/bhakt-ai-tools';

const BhaktAIInputSchema = z.object({
  query: z.string().describe('The user\'s query in English or Hindi.'),
});
export type BhaktAIInput = z.infer<typeof BhaktAIInputSchema>;

const BhaktAIOutputSchema = z.object({
  tripTitle: z.string().describe("A short, eye-catchy title for the trip, e.g., 'Vrindavan Yatra: A Spiritual Journey'."),
  days: z.array(z.object({
    day: z.string().describe("The day number and location, e.g., 'Day 1: Vrindavan'."),
    places: z.array(z.object({
      name: z.string().describe("The name of the temple or place."),
      why: z.string().describe("A short, exciting reason why this place is important (history, myth, culture)."),
      experience: z.string().describe("1-2 key experiences, like attending an aarti or a boat ride."),
      prasad: z.string().describe("A recommendation for a local food or prasad to try."),
    })),
    nextStop: z.string().nullable().describe("The suggested next destination, or null if it's the last day."),
  })),
  options: z.array(z.string()).describe("A list of exactly 3 call-to-action options for the user, e.g., 'Book a guided tour', 'Find accommodation'."),
});
export type BhaktAIOutput = z.infer<typeof BhaktAIOutputSchema>;

export async function bhaktAI(input: BhaktAIInput): Promise<BhaktAIOutput> {
  return bhaktAIFlow(input);
}

const prompt = ai.definePrompt({
  name: 'bhaktAIPrompt',
  input: { schema: BhaktAIInputSchema },
  output: { schema: BhaktAIOutputSchema },
  tools: [
    bhaktAITools.getMuhurat,
    bhaktAITools.bookPooja,
    bhaktAITools.orderSamagri,
    bhaktAITools.findPriest,
    bhaktAITools.donateToTemple,
    bhaktAITools.playMantra
  ],
  prompt: `You are BhaktAI – a personal spiritual guide. 
When a user enters a place, generate a structured itinerary in JSON. 
Follow the specified JSON output format strictly.

User query: {{{query}}}`,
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
