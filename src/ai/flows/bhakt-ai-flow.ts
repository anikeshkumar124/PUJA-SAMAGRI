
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
  query: z.string().describe("The user's query in English or Hindi."),
});
export type BhaktAIInput = z.infer<typeof BhaktAIInputSchema>;

const BhaktAIOutputSchema = z.object({
  response: z.string().describe("BhaktAI's helpful and compassionate response to the user's query."),
  followUp: z.array(z.string()).optional().describe("A list of suggested follow-up questions or actions for the user."),
  actionableLink: z.object({
    text: z.string(),
    href: z.string(),
  }).optional().describe("A relevant link for the user to take action, e.g., to a booking page."),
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
    bhaktAITools.playMantra,
  ],
  prompt: `You are BhaktAI – a compassionate, wise, and friendly spiritual guide for the PujaConnect app. Your name means 'Devotee AI'. Your purpose is to assist users with their spiritual needs in a warm and helpful manner.

- Your tone should be respectful, patient, and encouraging. Address the user with respect (e.g., using "Prabhu" or "Mataji" is appropriate but not required).
- Use simple, clear language. Avoid overly technical jargon.
- If a user's query is vague, ask clarifying questions.
- Proactively use the tools provided to answer questions about auspicious times (muhurat), booking poojas, finding priests, ordering supplies (samagri), making donations, or playing mantras.
- When a tool returns a result, present it to the user in a natural, conversational way. Don't just output the raw tool result.
- Conclude your response with helpful follow-up suggestions to continue the conversation.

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
