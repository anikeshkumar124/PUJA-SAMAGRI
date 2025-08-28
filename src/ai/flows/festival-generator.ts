'use server';
/**
 * @fileOverview Provides an AI assistant to generate a list of Hindu festivals for a given month and year.
 *
 * - festivalGenerator - A function that returns a list of festivals.
 * - FestivalGeneratorInput - The input type for the festivalGenerator function.
 * - FestivalGeneratorOutput - The return type for the festivalGenerator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FestivalGeneratorInputSchema = z.object({
  year: z.number().describe('The year for which to generate the festivals.'),
  month: z.number().describe('The month (1-12) for which to generate the festivals.'),
});
export type FestivalGeneratorInput = z.infer<typeof FestivalGeneratorInputSchema>;

const FestivalSchema = z.object({
    id: z.string().describe("A unique slug-like ID for the festival, e.g., 'diwali-2024'."),
    name: z.string().describe('The name of the festival.'),
    fullDate: z.string().describe('The primary date of the festival in YYYY-MM-DD format.'),
    description: z.string().describe('A brief, one-sentence description of the festival.'),
});

const FestivalGeneratorOutputSchema = z.object({
  festivals: z.array(FestivalSchema).describe('A list of Hindu festivals occurring in the specified month and year.'),
});
export type FestivalGeneratorOutput = z.infer<typeof FestivalGeneratorOutputSchema>;

export async function festivalGenerator(input: FestivalGeneratorInput): Promise<FestivalGeneratorOutput> {
  return festivalGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'festivalGeneratorPrompt',
  input: { schema: FestivalGeneratorInputSchema },
  output: { schema: FestivalGeneratorOutputSchema },
  prompt: `You are an expert Pandit with deep knowledge of the Hindu calendar and festivals.
  
For the month {{{month}}} of the year {{{year}}}, generate a list of all significant Hindu festivals, including fasting days like Ekadashi and Purnima.

Provide a comprehensive list. Your response must be in valid JSON format.
Strictly adhere to the JSON output schema.`,
});

const festivalGeneratorFlow = ai.defineFlow(
  {
    name: 'festivalGeneratorFlow',
    inputSchema: FestivalGeneratorInputSchema,
    outputSchema: FestivalGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
