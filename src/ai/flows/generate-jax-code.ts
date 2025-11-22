'use server';

/**
 * @fileOverview A flow to generate JAX/FLAX code for a transformer block.
 *
 * - generateJaxCode - A function that generates JAX/FLAX code for a transformer block.
 * - GenerateJaxCodeInput - The input type for the generateJaxCode function.
 * - GenerateJaxCodeOutput - The return type for the generateJaxCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateJaxCodeInputSchema = z.object({
  taskDescription: z
    .string()
    .describe('The description of the task for which the JAX/FLAX code should be generated.'),
});
export type GenerateJaxCodeInput = z.infer<typeof GenerateJaxCodeInputSchema>;

const GenerateJaxCodeOutputSchema = z.object({
  jaxCode: z
    .string()
    .describe('The generated JAX/FLAX code for the transformer block.'),
});
export type GenerateJaxCodeOutput = z.infer<typeof GenerateJaxCodeOutputSchema>;

export async function generateJaxCode(input: GenerateJaxCodeInput): Promise<GenerateJaxCodeOutput> {
  return generateJaxCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateJaxCodePrompt',
  input: {schema: GenerateJaxCodeInputSchema},
  output: {schema: GenerateJaxCodeOutputSchema},
  prompt: `You are an expert JAX/FLAX code generator for transformer models.

  Based on the task description, generate the JAX/FLAX code for a transformer block.

  Task Description: {{{taskDescription}}}
  `,
});

const generateJaxCodeFlow = ai.defineFlow(
  {
    name: 'generateJaxCodeFlow',
    inputSchema: GenerateJaxCodeInputSchema,
    outputSchema: GenerateJaxCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
