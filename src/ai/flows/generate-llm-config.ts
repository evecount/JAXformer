'use server';
/**
 * @fileOverview LLM configuration generator AI agent.
 *
 * - generateLLMConfig - A function that generates LLM configurations based on a task description.
 * - GenerateLLMConfigInput - The input type for the generateLLMConfig function.
 * - GenerateLLMConfigOutput - The return type for the generateLLMConfig function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLLMConfigInputSchema = z.object({
  taskDescription: z.string().describe('The description of the task for which the LLM configuration is to be generated.'),
});
export type GenerateLLMConfigInput = z.infer<typeof GenerateLLMConfigInputSchema>;

const GenerateLLMConfigOutputSchema = z.object({
  llmConfig: z.string().describe('The generated LLM configuration as a JSON string.'),
});
export type GenerateLLMConfigOutput = z.infer<typeof GenerateLLMConfigOutputSchema>;

export async function generateLLMConfig(input: GenerateLLMConfigInput): Promise<GenerateLLMConfigOutput> {
  return generateLLMConfigFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLLMConfigPrompt',
  input: {schema: GenerateLLMConfigInputSchema},
  output: {schema: GenerateLLMConfigOutputSchema},
  prompt: `You are an expert AI model configuration specialist. Based on the task description provided, you will generate an optimal LLM configuration as a JSON string.

Task Description: {{{taskDescription}}}

Please provide the LLM configuration as a JSON string:
`,
});

const generateLLMConfigFlow = ai.defineFlow(
  {
    name: 'generateLLMConfigFlow',
    inputSchema: GenerateLLMConfigInputSchema,
    outputSchema: GenerateLLMConfigOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
