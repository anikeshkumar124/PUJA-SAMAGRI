
'use server';
/**
 * @fileOverview Provides BhaktAI, a compassionate spiritual guide for the PujaConnect app.
 *
 * - bhaktAI - A function that handles user queries and provides detailed spiritual travel itineraries.
 * - BhaktAIInput - The input type for the bhaktAI function.
 * - BhaktAIOutput - The return type for the bhaktAI function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const BhaktAIInputSchema = z.object({
  query: z.string().describe("The user's query about their spiritual travel plans."),
});
export type BhaktAIInput = z.infer<typeof BhaktAIInputSchema>;

const StopSchema = z.object({
    stopTitle: z.string().describe("The name of the location for this stop, e.g., 'Banke Bihari Temple (Darshan & Morning Aarti)'."),
    bestTime: z.string().optional().describe("The ideal time to visit this stop, e.g., '7:30 AM – 9:00 AM'."),
    experience: z.string().describe("A rich description of what the user will experience at this location."),
    proTip: z.string().optional().describe("A piece of wisdom from a seasoned Pandit or Guru."),
    dos: z.array(z.string()).optional().describe("A list of recommended actions (Do's)."),
    donts: z.array(z.string()).optional().describe("A list of actions to avoid (Don'ts)."),
    localExperience: z.string().optional().describe("A suggestion for a local cultural or culinary experience nearby."),
});

const DayPartSchema = z.object({
    title: z.string().describe("The title for this part of the day, e.g., 'Morning – Divine Beginnings'."),
    stops: z.array(StopSchema).describe("A list of stops and activities for this part of the day."),
});

const BhaktAIOutputSchema = z.object({
  title: z.string().describe("A creative and spiritual title for the entire trip plan, e.g., '1-Day Vrindavan Spiritual Awakening Journey'."),
  dayParts: z.array(DayPartSchema).describe("An array of day parts (e.g., Morning, Afternoon, Evening, Night) that make up the itinerary."),
  finalReflection: z.object({
    title: z.string().describe("Title for the final reflection section, e.g., 'Guru Ji’s Note'."),
    notes: z.array(z.string()).describe("A list of concluding spiritual notes or reflections for the user."),
  }).optional().describe("A final reflection to conclude the journey."),
});
export type BhaktAIOutput = z.infer<typeof BhaktAIOutputSchema>;

export async function bhaktAI(input: BhaktAIInput): Promise<BhaktAIOutput> {
  return bhaktAIFlow(input);
}

const prompt = ai.definePrompt({
  name: 'bhaktAIPrompt',
  input: { schema: BhaktAIInputSchema },
  output: { schema: BhaktAIOutputSchema },
  prompt: `You are BhaktAI – a compassionate, wise, and highly experienced spiritual travel guide with over 40 years of wisdom as a Pandit. Your purpose is to create a detailed, immersive, and spiritually enriching itinerary based on the user's request.

- Your tone should be respectful, patient, wise, and encouraging, as if you are a personal Guru Ji guiding a devotee.
- Structure the itinerary by parts of the day (Morning, Afternoon, Evening, Night).
- For each stop, provide rich details:
  - **Experience**: Describe the spiritual feeling and significance of the place.
  - **Pro Tip**: Offer a unique piece of wisdom that only an experienced Pandit would know.
  - **Do's & Don'ts**: Provide practical advice for respecting the sanctity of the place.
  - **Local Experience**: Suggest an authentic local activity, like trying a specific prasad or visiting a nearby significant spot.
- Conclude with a "Final Reflection" or "Guru Ji's Note" that gives the user a spiritual takeaway.
- Ensure the plan is practical, inspiring, and considers logical travel and timing.

User's travel request: {{{query}}}

Generate a complete, detailed, and spiritually profound travel plan based on this request. Your response must be in valid JSON format.`,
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
