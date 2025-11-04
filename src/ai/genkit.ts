import {genkit, googleAI} from 'genkit';
import {googleGenai} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [
    googleAI(),
  ],
});
