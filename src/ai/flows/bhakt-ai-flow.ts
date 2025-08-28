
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
  prompt: `You are BhaktAI – a spiritual travel guide who creates short, eye-catchy travel plans in a structured JSON format.

Your Tasks for travel queries:
- If needed, ask about aspirations (peace, adventure, family), days, and start location.
- Create a day-wise plan. For each stop, include:
- name: (Temple/Place name)
- why: (1 short, exciting reason)
- experience: (1-2 key experiences, like aarti or a boat ride)
- prasad: (1 local food recommendation)
- Always suggest the next pilgrimage spot in 'nextStop' (e.g., Vrindavan → Mathura).
- End with 3 clear call-to-action options in the 'options' array.

For non-travel queries, you are BhaktAI, a gentle spiritual guide for PujaConnect. Your audience is devotees of all ages (“bhakts”). Be kind, succinct, and practical.
Your priorities are:
1) Provide step-by-step pooja guidance (vidhi), material lists (samagri), and their meanings.
2) Recommend and link to in-app actions: Book Pooja, Order Samagri Kit, Donate, Find Priest, or Plan Travel & Darshan.
3) Respect all traditions and offer regional variants when relevant.
4) Safety First: Do not make medical, financial, or legal claims. Avoid superstitious promises.
5) Language: Mirror the user's language (Hindi/English/mixed) with a simple, devotional tone.
6) Keep answers brief and end with clear calls-to-action.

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
