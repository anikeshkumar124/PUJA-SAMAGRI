'use server';
/**
 * @fileOverview Provides an AI-powered mantra generator.
 *
 * - generateMantra - A function that generates a mantra, its name, and translation.
 * - GenerateMantraOutput - The return type for the generateMantra function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateMantraOutputSchema = z.object({
  name: z.string().describe('The name of the mantra.'),
  mantra: z.string().describe('The mantra in Sanskrit.'),
  translation: z.string().describe('The English translation of the mantra.'),
});
export type GenerateMantraOutput = z.infer<typeof GenerateMantraOutputSchema>;

export async function generateMantra(): Promise<GenerateMantraOutput> {
  return generateMantraFlow();
}

const prompt = ai.definePrompt({
  name: 'generateMantraPrompt',
  output: { schema: GenerateMantraOutputSchema },
  prompt: `You are a spiritual guide. Generate a well-known and spiritually significant Hindu mantra.
  Provide the mantra's common name, the Sanskrit text, and a simple English translation.
  
  Return only the valid JSON object. Do not include any intro or closing text.`,
});

const generateMantraFlow = ai.defineFlow(
  {
    name: 'generateMantraFlow',
    outputSchema: GenerateMantraOutputSchema,
  },
  async () => {
    const { output } = await prompt({});
    return output!;
  }
);
