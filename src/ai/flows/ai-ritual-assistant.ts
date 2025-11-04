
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

/**
 * Dynamically finds a supported model that can generate content.
 * This makes the application resilient to model name changes or deprecations.
 * @returns {Promise<string>} The name of a supported model.
 * @throws {Error} If no supported model can be found.
 */
async function pickWorkingModel(): Promise<string> {
  const KEY = process.env.GG_API_KEY || process.env.GOOGLE_GENAI_API_KEY;
  if (!KEY) throw new Error("Missing GOOGLE_GENAI_API_KEY environment variable.");
  
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${KEY}`);
    if (!res.ok) {
        throw new Error(`Failed to list models: ${res.status} ${res.statusText}`);
    }
    const json = await res.json();
    
    const model = (json.models || []).find((m: any) => 
        (m.supportedGenerationMethods || []).includes("generateContent")
    );

    if (!model) throw new Error("No model supporting generateContent available for this API key.");
    
    console.log(`Dynamically selected model: ${model.name}`);
    return model.name; // e.g., "models/gemini-1.5-flash-latest"
  } catch(e) {
      console.error("Error dynamically picking a model, falling back to a default.", e);
      // Fallback to a generally available model if the discovery fails.
      return 'gemini-1.5-flash-latest';
  }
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
        const modelName = await pickWorkingModel();
        const { output } = await ai.generate({
            prompt: prompt,
            model: modelName, 
            output: { schema: AIRitualAssistantOutputSchema },
        });
        return output!;
    } catch (err: any) {
        const msg = String(err?.message || err);
        console.error("Initial model call failed:", msg);
        // If the error is a 404 or similar, retry once with a freshly discovered model.
        if (msg.includes("not found") || msg.includes("404")) {
            console.log("Retrying with a newly discovered model...");
            const modelName = await pickWorkingModel(); // Re-discover the model
            const { output } = await ai.generate({
                prompt: prompt,
                model: modelName,
                output: { schema: AIRitualAssistantOutputSchema },
            });
            return output!;
        }
        // If it's a different error, re-throw it.
        throw err;
    }
  }
);
