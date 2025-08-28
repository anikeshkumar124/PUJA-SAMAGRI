'use server';
/**
 * @fileOverview Provides an AI assistant to generate a detailed daily Panchang.
 *
 * - panchangAssistant - A function that returns a detailed Panchang for a given date.
 * - PanchangAssistantInput - The input type for the panchangAssistant function.
 * - PanchangAssistantOutput - The return type for the panchangAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PanchangAssistantInputSchema = z.object({
  date: z.string().describe('The date for which to generate the Panchang, in YYYY-MM-DD format.'),
});
export type PanchangAssistantInput = z.infer<typeof PanchangAssistantInputSchema>;

const PanchangAssistantOutputSchema = z.object({
  dateInfo: z.object({
    gregorian: z.string().describe('The Gregorian date, e.g., "August 27, 2024".'),
    hindu: z.string().describe('The Hindu date details, e.g., "Bhadrapada, Shukla Paksha, Ashtami".'),
    samvat: z.string().describe('The Hindu year, e.g., "Vikram Samvat 2081".'),
  }),
  timings: z.object({
    sunrise: z.string().describe('Sunrise time, e.g., "06:05 AM".'),
    sunset: z.string().describe('Sunset time, e.g., "06:45 PM".'),
    moonrise: z.string().describe('Moonrise time, e.g., "01:15 PM".'),
    moonset: z.string().describe('Moonset time, e.g., "12:30 AM (Next Day)".'),
  }),
  panchangDetails: z.object({
    tithi: z.string().describe('Tithi with its duration, e.g., "Ashtami upto 09:20 PM".'),
    nakshatra: z.string().describe('Nakshatra with its duration, e.g., "Mula upto 07:50 AM, then Purva Ashadha".'),
    yoga: z.string().describe('Yoga with its duration, e.g., "Vishkambha upto 11:34 AM".'),
    karana: z.string().describe('Karana with its duration, e.g., "Bava upto 10:10 AM, then Balava".'),
  }),
  muhurat: z.object({
    abhijit: z.string().describe('Abhijit Muhurat time range, e.g., "11:55 AM - 12:45 PM".'),
    rahuKaal: z.string().describe('Rahu Kaal time range, e.g., "10:45 AM - 12:20 PM".'),
    yamaganda: z.string().describe('Yamaganda Kaal time range, e.g., "03:30 PM - 05:05 PM".'),
    gulikaKaal: z.string().describe('Gulika Kaal time range, e.g., "07:40 AM - 09:15 AM".'),
    shubh: z.array(z.object({
        activity: z.string().describe('Auspicious activity.'),
        time: z.string().describe('Auspicious time range for the activity.'),
    })).describe('List of auspicious activities and their timings.'),
    ashubh: z.array(z.object({
        activity: z.string().describe('Inauspicious activity.'),
        time: z.string().describe('Inauspicious time range for the activity.'),
    })).describe('List of inauspicious activities and their timings.'),
  }),
  planetaryPositions: z.object({
    moonRashi: z.string().describe('The Rashi of the Moon, e.g., "Dhanu (Sagittarius)".'),
    sunRashi: z.string().describe('The Rashi of the Sun, e.g., "Simha (Leo)".'),
  }),
  guidance: z.object({
    summary: z.string().describe('A one or two-paragraph summary of the day from a Pandit\'s perspective.'),
    dos: z.array(z.string()).describe('A list of recommended activities for the day.'),
    donts: z.array(z.string()).describe('A list of activities to avoid for the day.'),
  }),
});

export type PanchangAssistantOutput = z.infer<typeof PanchangAssistantOutputSchema>;

export async function panchangAssistant(input: PanchangAssistantInput): Promise<PanchangAssistantOutput> {
  return panchangAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'panchangAssistantPrompt',
  input: { schema: PanchangAssistantInputSchema },
  output: { schema: PanchangAssistantOutputSchema },
  prompt: `You are an expert Pandit with over 30 years of experience in astrology and Hindu rituals.
  
For the date {{{date}}}, generate a detailed and accurate daily Panchang. Your response must be in valid JSON format and cover all the required sections.
Provide timings based on a standard location like Delhi, India.

Your explanation should be natural and spiritually guiding, as if you are advising a devotee.

Strictly adhere to the JSON output schema.`,
});

const panchangAssistantFlow = ai.defineFlow(
  {
    name: 'panchangAssistantFlow',
    inputSchema: PanchangAssistantInputSchema,
    outputSchema: PanchangAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
