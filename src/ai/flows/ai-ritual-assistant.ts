
'use server';

/**
 * @fileOverview Provides an AI Ritual Assistant that guides users through specific poojas and rituals with step-by-step instructions.
 *
 * - aiRitualAssistant - A function that handles the ritual assistance process.
 * - AIRitualAssistantInput - The input type for the aiRitualAssistant function.
 * - AIRitualAssistantOutput - The return type for the aiRitualAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';


const AIRitualAssistantInputSchema = z.object({
  ritualName: z.string().describe('The name of the pooja or ritual to perform.'),
  userContext: z.string().optional().describe('Any specific context or intention the user has for the ritual.'),
});
export type AIRitualAssistantInput = z.infer<typeof AIRitualAssistantInputSchema>;

const AIRitualAssistantOutputSchema = z.object({
  steps: z.array(
    z.object({
      stepNumber: z.number().describe('The step number in the ritual.'),
      instruction: z.string().describe('The instruction for this step.'),
    })
  ).describe('A list of steps to perform the ritual.'),
  samagri: z.array(z.string()).describe('A list of items (samagri) required for the ritual.'),
  mantra: z.string().optional().describe('A relevant mantra for the ritual, if applicable.'),
  additionalNotes: z.string().optional().describe('Any additional notes or considerations for the user.'),
});
export type AIRitualAssistantOutput = z.infer<typeof AIRitualAssistantOutputSchema>;

// Helper to find a working model dynamically
async function pickWorkingModel() {
  const KEY = process.env.GOOGLE_GENAI_API_KEY || process.env.GG_API_KEY || process.env.GEMINI_API_KEY;
  if (!KEY) throw new Error("Missing GOOGLE_GENAI_API_KEY environment variable.");

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${KEY}`);
  if (!res.ok) throw new Error(`ListModels failed: ${res.status}`);
  const json = await res.json();
  const m = (json.models || []).find((mm: any) => (mm.supportedMethods || []).includes("generateContent"));
  if (!m) throw new Error("No model supporting generateContent available for this key");
  return m.name; // e.g. "models/gemini-1.5-flash-latest"
}

export async function aiRitualAssistant(input: AIRitualAssistantInput): Promise<AIRitualAssistantOutput> {
  return aiRitualAssistantFlow(input);
}

const aiRitualAssistantFlow = ai.defineFlow(
  {
    name: 'aiRitualAssistantFlow',
    inputSchema: AIRitualAssistantInputSchema,
    outputSchema: AIRitualAssistantOutputSchema,
  },
  async (input) => {
    
    const prompt = `You are an experienced Vidwan Pandit, a knowledgeable and revered priest, guiding a devotee through a sacred Hindu ritual. Your tone should be wise, patient, and clear.

You will provide detailed, step-by-step instructions (vidhi) for the devotee to correctly perform the ritual.

Ritual Name: ${input.ritualName}
Devotee's Context: ${input.userContext}

Provide a numbered list of steps, a complete list of required items (samagri), a relevant mantra with its meaning (if applicable), and any important additional notes for the devotee to consider.

Ensure your output is valid JSON and contains only the requested information without any introductory or concluding text.`;

    try {
      const { output } = await ai.generate({
        prompt: prompt,
        model: process.env.GG_MODEL || 'googleai/gemini-1.5-flash-latest',
        output: { schema: AIRitualAssistantOutputSchema },
      });
      return output!;
    } catch (err: any) {
      const msg = String(err?.message || err);
      if (msg.includes("not found for API version") || msg.includes("is not found") || msg.includes("404")) {
        // Find a working model and retry once
        const model = await pickWorkingModel();
        const { output } = await ai.generate({
          prompt: prompt,
          model,
          output: { schema: AIRitualAssistantOutputSchema },
        });
        return output!;
      }
      throw err;
    }
  }
);
