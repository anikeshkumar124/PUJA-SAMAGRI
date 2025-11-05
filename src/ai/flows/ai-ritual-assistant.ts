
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

const developerErrorMessage = `
❌ Invalid or missing Google GenAI API key.

Please follow these steps:
1. Make sure the "Generative Language API" (generativelanguage.googleapis.com) is enabled in your Google Cloud Console.
2. Go to "APIs & Services -> Credentials" and create a new API key.
3. Restrict the key to 'generativelanguage.googleapis.com'.
4. Create a file named '.env.local' in your project root.
5. Add the following line to your .env.local file:
   GOOGLE_GENAI_API_KEY=<YOUR_NEW_API_KEY>
6. Restart your development server.
`;

// server-only helpers (add near top of file)
async function listModelsForKey(key: string) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`);
  if (!res.ok) {
    if (res.status === 400) {
      console.error(developerErrorMessage);
      throw new Error(`API key not valid. Please pass a valid API key.`);
    }
    const txt = await res.text();
    throw new Error(`ListModels failed: ${res.status} ${txt}`);
  }
  return res.json();
}

function pickGenerateContentModel(models: any[]): string | null {
  for (const m of models) {
    const methods = m.supportedMethods || m.methods || [];
    if (methods.includes("generateContent")) return m.name;
  }
  return null;
}

async function pickWorkingModel() {
  const KEY =
    process.env.GOOGLE_GENAI_API_KEY ||
    process.env.GG_API_KEY ||
    process.env.GEMINI_API_KEY;

  if (!KEY) {
    console.error(developerErrorMessage);
    throw new Error("Missing Google GenAI API key. Please set GOOGLE_GENAI_API_KEY in .env.local");
  }

  console.log({
    has_GOOGLE_GENAI_API_KEY: !!process.env.GOOGLE_GENAI_API_KEY,
    has_GG_API_KEY: !!process.env.GG_API_KEY,
    has_GEMINI_API_KEY: !!process.env.GEMINI_API_KEY,
  });
  
  const json = await listModelsForKey(KEY);
  const modelName = pickGenerateContentModel(json.models || []);
  if (!modelName) throw new Error("No model supporting generateContent available for this key.");
  return modelName; // e.g. "models/gemini-2.5-flash"
}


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
      // First try with configured model (env override or default)
      const configuredModel = process.env.GG_MODEL || 'models/gemini-1.5-flash-latest'; // kept for backward-compat
      const modelToUse = configuredModel;
      const { output } = await ai.generate({
        prompt: prompt,
        model: modelToUse,
        output: { schema: AIRitualAssistantOutputSchema },
      });
      return output!;
    } catch (error: any) {
      const msg = String(error?.message || error);
      // If it's a model-not-found / 404, pick a working model and retry once
      if (msg.includes("not found") || msg.includes("not found for API version") || msg.includes("404") || msg.includes("Model") && msg.includes("not found")) {
        const workingModel = await pickWorkingModel();
        // Optionally set env for future runs (so you don't call ListModels every time)
        // process.env.GG_MODEL = workingModel; // uncomment if safe in your runtime
        const { output } = await ai.generate({
          prompt: prompt,
          model: workingModel,
          output: { schema: AIRitualAssistantOutputSchema },
        });
        return output!;
      }
      // otherwise rethrow
      throw error;
    }
  }
);
