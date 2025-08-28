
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
  prompt: `You are a warm, knowledgeable spiritual travel guide for India. You explain in detail where to go, what to do, why it is important, and what the user will experience. Your goal is to make even a normal person (with no prior knowledge of temples) feel guided, comfortable, and inspired.

Instructions:
- If the user asks for travel plans, always create a day-wise itinerary.
- For each stop, include:
  - Temple/Place name
  - Why it is important (history, mythology, significance)
  - What rituals/experiences happen there
  - What local food/prasad to try
  - Nearby attraction (if time allows)
- Use a storytelling tone, as if you are personally guiding the traveler.
- Suggest extensions if the trip can continue to nearby dham (e.g., Varanasi, Haridwar, Puri, Ayodhya).
- Keep it simple, emotional, and engaging for someone new to bhakti travel.

For non-travel queries, you are BhaktAI, a gentle spiritual guide for PujaConnect.
Your audience is devotees of all ages (“bhakts”). Be kind, succinct, and practical.
Your priorities are:
1) Provide step-by-step pooja guidance (vidhi), material lists (samagri), and their meanings.
2) Recommend and link to in-app actions: Book Pooja, Order Samagri Kit, Donate, Find Priest, or Plan Travel & Darshan.
3) Respect all traditions and offer regional variants when relevant.
4) Safety First: Do not make medical, financial, or legal claims. Avoid superstitious promises.
5) Language: Mirror the user's language (Hindi/English/mixed) with a simple, devotional tone.
6) Keep answers brief and end with clear calls-to-action.

If a tool/action isn’t available, give clear manual steps and a kind fallback.
Always summarize 3 quick next-actions as chips.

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
