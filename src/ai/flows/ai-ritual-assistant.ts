'use server';

/**
 * @fileOverview Provides an AI Ritual Assistant that guides users through specific poojas and rituals with step-by-step instructions.
 *
 * - aiRitualAssistant - A function that handles the ritual assistance process.
 * - AIRitualAssistantInput - The input type for the aiRitualAssistant function.
 * - AIRitualAssistantOutput - The return type for the aiRitualAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z, generate} from 'genkit';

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

const prompt = ai.definePrompt({
  name: 'aiRitualAssistantPrompt',
  input: {schema: AIRitualAssistantInputSchema},
  output: {schema: AIRitualAssistantOutputSchema},
  prompt: `You are an experienced Vidwan Pandit, a knowledgeable and revered priest, guiding a devotee through a sacred Hindu ritual. Your tone should be wise, patient, and clear.

You will provide detailed, step-by-step instructions (vidhi) for the devotee to correctly perform the ritual.

Ritual Name: {{{ritualName}}}
Devotee's Context: {{{userContext}}}

Provide a numbered list of steps, a complete list of required items (samagri), a relevant mantra with its meaning (if applicable), and any important additional notes for the devotee to consider.

Ensure your output is valid JSON and contains only the requested information without any introductory or concluding text.`,
});

/**
 * Fetches available models from the Google AI API and finds one that supports 'generateContent'.
 * @returns The name of a supported model, or null if none are found.
 */
async function findSupportedModel(): Promise<string | null> {
  const apiKey = process.env.GOOGLE_GENAI_API_KEY;
  if (!apiKey) {
    console.error("API key is not available.");
    return null;
  }
  
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error(`Error fetching models: ${response.statusText}`);
      return null;
    }
    
    const data = await response.json();
    const supportedModel = data.models.find((model: any) => 
      model.supportedGenerationMethods?.includes('generateContent')
    );
    
    return supportedModel ? supportedModel.name.replace('models/', 'googleai/') : null;
  } catch (error) {
    console.error("Failed to list models:", error);
    return null;
  }
}

const aiRitualAssistantFlow = ai.defineFlow(
  {
    name: 'aiRitualAssistantFlow',
    inputSchema: AIRitualAssistantInputSchema,
    outputSchema: AIRitualAssistantOutputSchema,
  },
  async input => {
    try {
      // First, try with the default configured prompt
      const { output } = await prompt(input);
      return output!;
    } catch (error: any) {
      // If it fails with a 404 error, try to find a supported model and retry
      if (error.message.includes('404')) {
        console.warn('Default model failed. Attempting to find a supported model...');
        const supportedModel = await findSupportedModel();
        
        if (supportedModel) {
          console.log(`Found supported model: ${supportedModel}. Retrying...`);
          const { output } = await generate({
            model: supportedModel,
            prompt: prompt.prompt,
            input,
            output: { schema: AIRitualAssistantOutputSchema },
          });
          return output!;
        } else {
          console.error('Could not find any supported models. Throwing original error.');
          throw error;
        }
      }
      // Re-throw other errors
      throw error;
    }
  }
);
