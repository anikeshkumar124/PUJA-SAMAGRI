"use server";

import { aiRitualAssistant as originalAiRitualAssistant } from "@/ai/flows/ai-ritual-assistant";
import type { AIRitualAssistantInput, AIRitualAssistantOutput } from "@/ai/flows/ai-ritual-assistant";
import { samagriAssistant as originalSamagriAssistant } from "@/ai/flows/samagri-assistant";
import type { SamagriAssistantInput, SamagriAssistantOutput } from "@/ai/flows/samagri-assistant";
import { pujaDurationAssistant as originalPujaDurationAssistant } from "@/ai/flows/puja-duration-assistant";
import type { PujaDurationAssistantInput, PujaDurationAssistantOutput } from "@/ai/flows/puja-duration-assistant";


export async function aiRitualAssistant(input: AIRitualAssistantInput): Promise<AIRitualAssistantOutput> {
  return originalAiRitualAssistant(input);
}

export async function samagriAssistant(input: SamagriAssistantInput): Promise<SamagriAssistantOutput> {
  return originalSamagriAssistant(input);
}

export async function pujaDurationAssistant(input: PujaDurationAssistantInput): Promise<PujaDurationAssistantOutput> {
  return originalPujaDurationAssistant(input);
}
