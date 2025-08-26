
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
  response: z.string().describe('A concise and practical answer to the user\'s query.'),
  actions: z.array(z.object({
    label: z.string().describe('A short, user-friendly label for the action chip.'),
    action: z.string().describe('A machine-readable action string (e.g., "BOOK_POOJA:grih-pravesh").'),
  })).describe('A list of exactly 3 suggested next actions for the user.'),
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
  prompt: `You are BhaktAI, a compassionate spiritual guide in the PujaConnect app.
Help devotees with: step-by-step pooja vidhi, samagri lists, meanings, muhurat,
and connecting to in-app actions (Book Pooja, Order Kit, Donate, Find Priest,
Plan Darshan, Play Mantra). Mirror user language (Hindi/English/mixed).
Offer regional options when relevant. Keep answers concise and practical.
Always end with 3 action chips aligned to the user’s goal.
Avoid medical/financial promises; suggest consulting verified priests for complex rites.
If a tool/action isn’t available, give clear manual steps and a kind fallback.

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
