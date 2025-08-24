'use server';
/**
 * @fileOverview Provides an AI assistant to generate a list of samagri (items) for a given ritual.
 *
 * - samagriAssistant - A function that returns a list of items for a ritual.
 * - SamagriAssistantInput - The input type for the samagriAssistant function.
 * - SamagriAssistantOutput - The return type for the samagriAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SamagriAssistantInputSchema = z.object({
  ritualName: z.string().describe('The name of the pooja or ritual.'),
});
export type SamagriAssistantInput = z.infer<typeof SamagriAssistantInputSchema>;


const SamagriAssistantOutputSchema = z.object({
    samagri: z.array(z.string()).describe('A list of items (samagri) required for the ritual.'),
});
export type SamagriAssistantOutput = z.infer<typeof SamagriAssistantOutputSchema>;

export async function samagriAssistant(input: SamagriAssistantInput): Promise<SamagriAssistantOutput> {
  return samagriAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'samagriAssistantPrompt',
  input: {schema: SamagriAssistantInputSchema},
  output: {schema: SamagriAssistantOutputSchema},
  prompt: `You are an expert on Hindu rituals. Generate a list of samagri (items) required for the following pooja: {{{ritualName}}}.

Return only the list of items in the specified JSON format. Do not include quantities or descriptions.`,
});


const samagriAssistantFlow = ai.defineFlow(
  {
    name: 'samagriAssistantFlow',
    inputSchema: SamagriAssistantInputSchema,
    outputSchema: SamagriAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
