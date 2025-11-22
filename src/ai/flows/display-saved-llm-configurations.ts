'use server';
/**
 * @fileOverview Retrieves and formats saved LLM configurations from Firestore for display.
 *
 * - displaySavedLLMConfigurations - A function that retrieves and formats saved LLM configurations.
 * - DisplaySavedLLMConfigurationsOutput - The return type for the displaySavedLLMConfigurations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {getSavedLLMConfigurations} from '@/services/configuration-service';

const DisplaySavedLLMConfigurationsOutputSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    config: z.record(z.any()), // Assuming config is a JSON-like structure
  })
);

export type DisplaySavedLLMConfigurationsOutput = z.infer<typeof DisplaySavedLLMConfigurationsOutputSchema>;

export async function displaySavedLLMConfigurations(): Promise<DisplaySavedLLMConfigurationsOutput> {
  return displaySavedLLMConfigurationsFlow();
}

const displaySavedLLMConfigurationsFlow = ai.defineFlow(
  {
    name: 'displaySavedLLMConfigurationsFlow',
    outputSchema: DisplaySavedLLMConfigurationsOutputSchema,
  },
  async () => {
    const configurations = await getSavedLLMConfigurations();
    return configurations;
  }
);
