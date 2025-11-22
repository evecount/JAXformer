'use server';
/**
 * @fileOverview A Genkit flow for handling chat messages from a Telegram bot.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TelegramChatInputSchema = z.object({
  message: z.string().describe('The user message from Telegram.'),
});
export type TelegramChatInput = z.infer<typeof TelegramChatInputSchema>;

const TelegramChatOutputSchema = z.object({
  response: z.string().describe('The AI-generated response to the user.'),
});
export type TelegramChatOutput = z.infer<typeof TelegramChatOutputSchema>;

export async function processTelegramMessage(
  input: TelegramChatInput
): Promise<TelegramChatOutput> {
  return telegramChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'telegramChatPrompt',
  input: { schema: TelegramChatInputSchema },
  output: { schema: TelegramChatOutputSchema },
  prompt: `You are a helpful and friendly tech support agent for JAXforge, a platform for building AI models. Your goal is to assist users with their questions about JAX, Flax, Transformers, and the JAXforge platform. Be concise and clear in your answers.

User question: {{{message}}}
`,
});

const telegramChatFlow = ai.defineFlow(
  {
    name: 'telegramChatFlow',
    inputSchema: TelegramChatInputSchema,
    outputSchema: TelegramChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
