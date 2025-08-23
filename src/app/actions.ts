"use server";

import { aiRitualAssistant as originalAiRitualAssistant } from "@/ai/flows/ai-ritual-assistant";
import type { AIRitualAssistantInput, AIRitualAssistantOutput } from "@/ai/flows/ai-ritual-assistant";

export async function aiRitualAssistant(input: AIRitualAssistantInput): Promise<AIRitualAssistantOutput> {
  return originalAiRitualAssistant(input);
}
