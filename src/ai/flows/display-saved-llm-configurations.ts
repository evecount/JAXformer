'use server';
/**
 * @fileOverview Retrieves and formats saved LLM configurations from Firestore for display.
 * THIS FLOW IS DEPRECATED as data is now fetched directly on the client.
 *
 * - displaySavedLLMConfigurations - A function that retrieves and formats saved LLM configurations.
 * - DisplaySavedLLMConfigurationsOutput - The return type for the displaySavedLLMConfigurations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DisplaySavedLLMConfigurationsOutputSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    hyperparameters: z.string(),
  })
);

export type DisplaySavedLLMConfigurationsOutput = z.infer<
  typeof DisplaySavedLLMConfigurationsOutputSchema
>;

// This flow is no longer used by the client but is kept for potential server-side use cases.
export async function displaySavedLLMConfigurations(): Promise<DisplaySavedLLMConfigurationsOutput> {
  console.warn(
    'displaySavedLLMConfigurations flow is deprecated for client-side use.'
  );
  return [];
}

const displaySavedLLMConfigurationsFlow = ai.defineFlow(
  {
    name: 'displaySavedLLMConfigurationsFlow',
    outputSchema: DisplaySavedLLMConfigurationsOutputSchema,
  },
  async () => {
    // This logic is now handled on the client.
    // This flow would need admin SDK access to fetch data for users.
    // For now, it returns an empty array.
    return [];
  }
);
