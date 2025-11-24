'use server';
/**
 * @fileOverview A Genkit flow to forge an AI agent tool from a natural language description.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const ForgeToolInputSchema = z.object({
  description: z
    .string()
    .describe('A natural language description of what the tool should do.'),
});
export type ForgeToolInput = z.infer<typeof ForgeToolInputSchema>;

const ToolParameterSchema = z.object({
  name: z.string().describe('The parameter name.'),
  description: z.string().describe('A description of the parameter.'),
  type: z.string().describe("The parameter's data type (e.g., 'string')."),
});

const FunctionDeclarationSchema = z.object({
  name: z.string().describe('The name of the function.'),
  description: z.string().describe('A description of what the function does.'),
  parameters: z
    .array(ToolParameterSchema)
    .describe('The list of parameters for the function.'),
});

export const ForgeToolOutputSchema = z.object({
  functionDeclaration: FunctionDeclarationSchema.describe(
    "The Gemini function declaration (JSON schema) for the tool, which tells the LLM how and when to call it."
  ),
  runnableCode: z
    .string()
    .describe("The runnable JavaScript code for the tool's execution."),
});
export type ForgeToolOutput = z.infer<typeof ForgeToolOutputSchema>;

export async function forgeTool(
  input: ForgeToolInput
): Promise<ForgeToolOutput> {
  return forgeToolFlow(input);
}

const forgeToolFlow = ai.defineFlow(
  {
    name: 'forgeToolFlow',
    inputSchema: ForgeToolInputSchema,
    outputSchema: ForgeToolOutputSchema,
  },
  async (input) => {
    const prompt = `
      You are an expert AI agent tool builder. Your task is to take a user's natural language description of a tool and generate two critical components:
      1. A Gemini Function Declaration: This is a JSON object that defines the tool's signature (name, description, parameters) so the LLM knows how to use it.
      2. Runnable JavaScript Code: A simple, dependency-free JavaScript function that performs the desired action.

      **User's Tool Description:**
      "{{description}}"

      **Constraint Checklist & Output Format:**
      - The function name must be in camelCase.
      - Parameter names must be in camelCase.
      - The runnable code should be a single JavaScript function.
      - Do not include any comments or explanations in the code itself.
      - The code must be executable in a standard, sandboxed Node.js environment.
      - Ensure the output is a valid JSON object matching the requested schema.
    `;

    const { output } = await ai.generate({
      prompt: prompt.replace('{{description}}', input.description),
      output: {
        schema: ForgeToolOutputSchema,
        format: 'json',
      },
    });

    if (!output) {
      throw new Error('Failed to generate tool components.');
    }
    return output;
  }
);
