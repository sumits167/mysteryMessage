import { createRequesty } from '@requesty/ai-sdk';

export const customRequesty = createRequesty({
  apiKey: process.env.Ai_API_KEY,
});