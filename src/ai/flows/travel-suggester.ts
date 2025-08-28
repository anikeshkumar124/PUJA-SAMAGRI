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
  // To avoid hitting rate limits on the generative API for a simple suggestion feature,
  // we will perform a local filter instead.
  if (!input.query) {
    return { suggestions: [] };
  }

  const lowerCaseQuery = input.query.toLowerCase();
  const filtered = travelPackages
    .filter(p => 
        p.name.toLowerCase().includes(lowerCaseQuery) ||
        p.destination.toLowerCase().includes(lowerCaseQuery)
    )
    .map(p => p.name)
    .slice(0, 5);
    
  return { suggestions: filtered };
}
