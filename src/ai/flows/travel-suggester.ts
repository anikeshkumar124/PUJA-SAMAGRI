'use server';
/**
 * @fileOverview Provides an AI assistant to suggest travel destinations.
 *
 * - suggestDestinations - A function that returns a list of travel suggestions.
 * - SuggestDestinationsInput - The input type for the suggestDestinations function.
 * - SuggestDestinationsOutput - The return type for the suggestDestinations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { travelPackages } from '@/lib/data';

const SuggestDestinationsInputSchema = z.object({
  query: z.string().describe('The user\'s partial search query for a travel destination.'),
});
export type SuggestDestinationsInput = z.infer<typeof SuggestDestinationsInputSchema>;

const SuggestDestinationsOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of up to 5 relevant travel destination suggestions.'),
});
export type SuggestDestinationsOutput = z.infer<typeof SuggestDestinationsOutputSchema>;

export async function suggestDestinations(input: SuggestDestinationsInput): Promise<SuggestDestinationsOutput> {
  return suggestDestinationsFlow(input);
}

const availableDestinations = travelPackages.map(p => p.name).join(', ');

const prompt = ai.definePrompt({
  name: 'suggestDestinationsPrompt',
  input: { schema: SuggestDestinationsInputSchema },
  output: { schema: SuggestDestinationsOutputSchema },
  prompt: `You are a travel assistant for a spiritual travel app. Your goal is to provide relevant destination suggestions based on the user's search query.

Here are the available destinations: ${availableDestinations}.

User's search query: "{{query}}"

Based on the query, provide a list of up to 5 relevant suggestions from the available destinations. Only return destinations that are a close match. If the query is very short, you can suggest popular options.

Your response must be in valid JSON format.`,
});

const suggestDestinationsFlow = ai.defineFlow(
  {
    name: 'suggestDestinationsFlow',
    inputSchema: SuggestDestinationsInputSchema,
    outputSchema: SuggestDestinationsOutputSchema,
  },
  async (input) => {
    // For very short queries, a simple filter might be faster and better.
    if (input.query.length < 3) {
      const filtered = travelPackages
        .filter(p => p.name.toLowerCase().startsWith(input.query.toLowerCase()))
        .map(p => p.name)
        .slice(0, 5);
      return { suggestions: filtered };
    }
    
    const { output } = await prompt(input);
    return output!;
  }
);
