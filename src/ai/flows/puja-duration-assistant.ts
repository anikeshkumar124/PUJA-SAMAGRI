'use server';
/**
 * @fileOverview Provides an AI assistant to estimate the duration of a given ritual.
 *
 * - pujaDurationAssistant - A function that returns the estimated duration for a ritual.
 * - PujaDurationAssistantInput - The input type for the pujaDurationAssistant function.
 * - PujaDurationAssistantOutput - The return type for the pujaDurationAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PujaDurationAssistantInputSchema = z.object({
  ritualName: z.string().describe('The name of the pooja or ritual.'),
});
export type PujaDurationAssistantInput = z.infer<typeof PujaDurationAssistantInputSchema>;


const PujaDurationAssistantOutputSchema = z.object({
    duration: z.string().describe('The estimated duration of the ritual (e.g., "Approx. 1.5 hours").'),
});
export type PujaDurationAssistantOutput = z.infer<typeof PujaDurationAssistantOutputSchema>;

export async function pujaDurationAssistant(input: PujaDurationAssistantInput): Promise<PujaDurationAssistantOutput> {
  return pujaDurationAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pujaDurationAssistantPrompt',
  input: {schema: PujaDurationAssistantInputSchema},
  output: {schema: PujaDurationAssistantOutputSchema},
  prompt: `You are an experienced Brahmin pujari with deep knowledge of Hindu rituals. Estimate the duration for the following pooja: {{{ritualName}}}.

Provide a realistic time estimate an experienced pujari would give.

Return only the estimated duration in the specified JSON format. Do not include any other text. For example: "Approx. 2 hours".`,
});


const pujaDurationAssistantFlow = ai.defineFlow(
  {
    name: 'pujaDurationAssistantFlow',
    inputSchema: PujaDurationAssistantInputSchema,
    outputSchema: PujaDurationAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
