
'use server';
/**
 * @fileOverview Defines the tools available to the BhaktAI assistant.
 * These tools allow the AI to perform actions within the PujaConnect app.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const getMuhurat = ai.defineTool(
  {
    name: 'getMuhurat',
    description: 'Finds an auspicious time (shubh muhurat) for a specific event, date, and location.',
    inputSchema: z.object({
      event: z.string().describe("The event for which the muhurat is needed, e.g., 'Grih Pravesh', 'Car Purchase'."),
      date: z.string().describe("The desired date, e.g., 'tomorrow', 'next Sunday', '25th December 2024'."),
      location: z.string().optional().describe("The city for which to calculate the muhurat, e.g., 'Mumbai', 'Varanasi'."),
    }),
    outputSchema: z.string().describe("A confirmation message stating the best muhurat found, e.g., 'The best muhurat for Grih Pravesh in Mumbai tomorrow is between 9:15 AM and 10:45 AM.'"),
  },
  async (input) => {
    // In a real app, this would call a Panchang API.
    return `The most auspicious time for ${input.event} in ${input.location || 'your city'} on ${input.date} is between 9:15 AM and 10:45 AM.`;
  }
);

export const bookPooja = ai.defineTool(
  {
    name: 'bookPooja',
    description: 'Finds and prepares to book a specific pooja or ritual for the user.',
    inputSchema: z.object({
      poojaName: z.string().describe("The name of the pooja to book, e.g., 'Satyanarayan Katha', 'Rudrabhishek'."),
    }),
    outputSchema: z.string().describe("A confirmation that the pooja booking page is ready, e.g., 'I have opened the booking page for Satyanarayan Katha for you.'"),
  },
  async (input) => {
    // This would typically navigate the user to `/pooja/booking?poojaId=...`
    return `I have opened the booking page for ${input.poojaName} for you. Please confirm the details.`;
  }
);

export const orderSamagri = ai.defineTool(
  {
    name: 'orderSamagri',
    description: 'Finds a samagri (pooja supplies) kit for a specific ritual and adds it to the user\'s cart.',
    inputSchema: z.object({
      ritualName: z.string().describe("The ritual for which the samagri kit is needed, e.g., 'Diwali Pooja', 'Navratri Kit'."),
    }),
    outputSchema: z.string().describe("A confirmation that the samagri kit has been added to the cart, e.g., 'I have added the Diwali Pooja Kit to your cart.'"),
  },
  async (input) => {
    return `I've added the Samagri Kit for ${input.ritualName} to your cart. You can review it before checkout.`;
  }
);

export const findPriest = ai.defineTool(
  {
    name: 'findPriest',
    description: 'Finds available priests or experts based on language, location, or specialization.',
    inputSchema: z.object({
      language: z.string().optional().describe("The preferred language of the priest, e.g., 'Hindi', 'Tamil'."),
      location: z.string().optional().describe("The city where the priest is needed, e.g., 'Mumbai', 'Delhi'."),
      specialization: z.string().optional().describe("The priest's specialization, e.g., 'Vedic', 'Vastu'."),
    }),
    outputSchema: z.string().describe("A summary of the priests found, e.g., 'I found 3 Hindi-speaking priests available in Mumbai. I am showing them to you now.'"),
  },
  async (input) => {
    return `I found 3 ${input.language || ''} priests specializing in ${input.specialization || 'poojas'} available in ${input.location || 'your area'}. I am showing them to you now.`;
  }
);

export const donateToTemple = ai.defineTool(
  {
    name: 'donateToTemple',
    description: 'Initiates a donation to a specific temple or cause.',
    inputSchema: z.object({
      templeName: z.string().describe("The name of the temple to donate to, e.g., 'Kashi Vishwanath', 'Tirupati Balaji'."),
      amount: z.number().describe("The amount to donate."),
      cause: z.string().optional().describe("The specific cause for the donation, e.g., 'Annadanam', 'Gau Seva'."),
    }),
    outputSchema: z.string().describe("A confirmation that the donation page is ready, e.g., 'I have prepared a donation of ₹501 to Kashi Vishwanath for Annadanam.'"),
  },
  async (input) => {
    return `I have prepared a donation of ₹${input.amount} to ${input.templeName} for ${input.cause || 'the general fund'}. Please confirm to proceed.`;
  }
);

export const playMantra = ai.defineTool(
  {
    name: 'playMantra',
    description: 'Plays a specific mantra or chant.',
    inputSchema: z.object({
      mantraName: z.string().describe("The name of the mantra to play, e.g., 'Hanuman Chalisa', 'Gayatri Mantra'."),
    }),
    outputSchema: z.string().describe("A confirmation that the mantra is now playing, e.g., 'Playing Hanuman Chalisa for you now.'"),
  },
  async (input) => {
    return `Playing the ${input.mantraName} for you now.`;
  }
);
