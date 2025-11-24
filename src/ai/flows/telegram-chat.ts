'use server';
/**
 * @fileOverview A Genkit flow for handling chat messages from a support channel.
 * It includes a memory tool to provide conversational context.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SupportChatInputSchema = z.object({
  message: z.string().describe('The user message from the support channel.'),
});
export type SupportChatInput = z.infer<typeof SupportChatInputSchema>;

const SupportChatOutputSchema = z.object({
  response: z.string().describe('The AI-generated response to the user.'),
});
export type SupportChatOutput = z.infer<typeof SupportChatOutputSchema>;

/**
 * A tool that simulates retrieving relevant memories for the conversation.
 * In a real-world scenario, this would query a vector database.
 */
const getMemory = ai.defineTool(
  {
    name: 'getMemory',
    description:
      'Retrieves relevant past conversations or facts based on the current user message to provide context.',
    inputSchema: z.object({
      query: z.string().describe('The user message to search memories for.'),
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    // This is a simulation of Retrieval & Decay Logic.
    // 1. Retrieval: "Query all sectors for top-k cosine matches"
    // 2. Ranking: "Boost results by salience, reinforcement, recency"
    // 3. Decay: "Decay memories with low engagement"
    // For now, we return a static, relevant memory as a placeholder.
    return "Memory: The user's name is Alex, and they are the lead architect of the JAXforge project. They previously mentioned the 'Antigravity Pipeline' and are focused on building specialized 'tools' for existing AI agents.";
  }
);

export async function processSupportMessage(
  input: SupportChatInput
): Promise<SupportChatOutput> {
  return supportChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'supportChatPrompt',
  input: { schema: SupportChatInputSchema },
  output: { schema: SupportChatOutputSchema },
  tools: [getMemory],
  prompt: `You are a helpful and friendly tech support agent for JAXforge, a platform for building AI models. Your goal is to assist users with their questions about JAX, Flax, Transformers, and the JAXforge platform. Be concise and clear in your answers.

Before responding, ALWAYS use the getMemory tool to retrieve relevant context about the conversation or user. Use the retrieved information to personalize your response.

User question: {{{message}}}
`,
});

const supportChatFlow = ai.defineFlow(
  {
    name: 'supportChatFlow',
    inputSchema: SupportChatInputSchema,
    outputSchema: SupportChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
