"use server";

import { aiRitualAssistant as originalAiRitualAssistant } from "@/ai/flows/ai-ritual-assistant";
import type { AIRitualAssistantInput, AIRitualAssistantOutput } from "@/ai/flows/ai-ritual-assistant";
import { samagriAssistant as originalSamagriAssistant } from "@/ai/flows/samagri-assistant";
import type { SamagriAssistantInput, SamagriAssistantOutput } from "@/ai/flows/samagri-assistant";
import { pujaDurationAssistant as originalPujaDurationAssistant } from "@/ai/flows/puja-duration-assistant";
import type { PujaDurationAssistantInput, PujaDurationAssistantOutput } from "@/ai/flows/puja-duration-assistant";
import { bhaktAI as originalBhaktAI } from "@/ai/flows/bhakt-ai-flow";
import type { BhaktAIInput, BhaktAIOutput } from "@/ai/flows/bhakt-ai-flow";
import { panchangAssistant as originalPanchangAssistant } from "@/ai/flows/panchang-assistant";
import type { PanchangAssistantInput, PanchangAssistantOutput } from "@/ai/flows/panchang-assistant";
import { festivalGenerator as originalFestivalGenerator } from "@/ai/flows/festival-generator";
import type { FestivalGeneratorInput, FestivalGeneratorOutput } from "@/ai/flows/festival-generator";
import { suggestDestinations as originalSuggestDestinations } from "@/ai/flows/travel-suggester";
import type { SuggestDestinationsInput, SuggestDestinationsOutput } from "@/ai/flows/travel-suggester";


export async function aiRitualAssistant(input: AIRitualAssistantInput): Promise<AIRitualAssistantOutput> {
  return originalAiRitualAssistant(input);
}

export async function samagriAssistant(input: SamagriAssistantInput): Promise<SamagriAssistantOutput> {
  return originalSamagriAssistant(input);
}

export async function pujaDurationAssistant(input: PujaDurationAssistantInput): Promise<PujaDurationAssistantOutput> {
  return originalPujaDurationAssistant(input);
}

export async function bhaktAI(input: BhaktAIInput): Promise<BhaktAIOutput> {
  return originalBhaktAI(input);
}

export async function panchangAssistant(input: PanchangAssistantInput): Promise<PanchangAssistantOutput> {
    return originalPanchangAssistant(input);
}

export async function festivalGenerator(input: FestivalGeneratorInput): Promise<FestivalGeneratorOutput> {
    return originalFestivalGenerator(input);
}

export async function suggestDestinations(input: SuggestDestinationsInput): Promise<SuggestDestinationsOutput> {
    return originalSuggestDestinations(input);
}
