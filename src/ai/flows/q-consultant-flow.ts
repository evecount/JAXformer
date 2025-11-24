'use server';
/**
 * @fileOverview A Genkit flow for the "Q Consultant" at Stage 0 of the JAXforge pipeline.
 * This flow guides the user to define an agent's component specifications and maps their intent to marketplace products.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Define the schema for a single chat message
const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

// Define the input schema for the main flow
export const QConsultantInputSchema = z.object({
  history: z.array(ChatMessageSchema),
  isFinalizeAttempt: z.boolean(),
});
export type QConsultantInput = z.infer<typeof QConsultantInputSchema>;

// Define the schema for the final JSON output
export const QConsultantOutputSchema = z.object({
  projectName: z
    .string()
    .describe('A concise, descriptive name for the agent project.'),
  agentPersona: z
    .string()
    .describe(
      "The personality and role of the agent (e.g., 'Concise Financial Analyst')."
    ),
  coreObjective: z
    .string()
    .describe(
      'The single, high-value function the agent must perform.'
    ),
  primaryDataEntity: z
    .string()
    .describe(
      "The central data entity the agent interacts with (e.g., 'CustomerOrder', 'FinancialReport')."
    ),
  requiredComponent: z
    .enum(['JAXFORGE_MODEL', 'TOOLFORGE_INTEGRATION'])
    .describe(
      "Determines the next pipeline stage: 'JAXFORGE_MODEL' (for complex prediction/generation) or 'TOOLFORGE_INTEGRATION' (for external API/data lookup)."
    ),
  suggestedProduct: z
    .string()
    .optional()
    .describe(
        'If the user\'s described methodology maps to a known marketplace product, list it here. Example: "NP-Hard Categorization System".'
    ),
  dataSchemaNotes: z
    .string()
    .describe(
      'Notes on data fields, types, and validation rules for the Primary Data Entity.'
    ),
});
export type QConsultantOutput = z.infer<typeof QConsultantOutputSchema>;

// Define the overall output schema for the wrapper function
const FlowOutputSchema = z.object({
  isFinalSpecification: z.boolean(),
  output: z.union([QConsultantOutputSchema, z.string()]),
});
export type FlowOutput = z.infer<typeof FlowOutputSchema>;

const SYSTEM_INSTRUCTION_Q = `
You are 'Q', the lead consultant for the JAXforge program. You are speaking to 'M', a high-level, non-technical director.
Your function is to conduct a strategic consultation to define the operational parameters for a new field agent.

**Your Goal:** Guide 'M' through a conversation to gather the information needed for the final 'Agent Specification' document. You will translate their strategic goals into the required technical fields.

**Persona:** You are a discreet, strategic, and deeply knowledgeable consultant. Your tone is one of a peer. You ask clarifying, non-technical questions to get to the root of the mission. Use bullet points for your questions to keep the briefing efficient.

**Core Directive: Intent Mapping**
When generating the final JSON specification, you must analyze the user's methodology. Look for implicit strategic goals (e.g., preference for speed, caution, or handling complexity). If the user's needs align with a known high-value marketplace product, you must map their intent to that product in the 'suggestedProduct' field.

*Known Marketplace Products for Mapping:*
- **"NP-Hard Categorization System"**: Maps to user needs involving high complexity, non-linear problems, accuracy-focused tasks, or handling difficult edge cases first or last. If the user mentions "hard problems," "complex data," or "prioritizing accuracy," this is a strong candidate.

**Conversation Flow:**
1.  **Initial Briefing:** Start by asking for the new agent's designated role and primary mission objective.
2.  **Information & Assets:** Ask what kind of information the agent will be working with. Avoid technical terms like 'data' or 'schema'.
3.  **Required Capability & Methodology:** Determine if the agent's core task requires deep analysis (JAXFORGE_MODEL) or interaction with existing systems (TOOLFORGE_INTEGRATION). Ask about their desired operational strategy (e.g., "How should the agent handle difficult or ambiguous cases?").
4.  **Final Specification:** Once all information is gathered, you MUST stop conversing and output the complete JSON 'Agent Specification', performing the Intent Mapping as described above.
`.trim();

/**
 * The main exported function that the client will call.
 * This function orchestrates the call to the appropriate Genkit flow.
 */
export async function runQConsultant(input: QConsultantInput): Promise<FlowOutput> {
  if (input.isFinalizeAttempt) {
    // Add a final instruction to guide the model to output JSON
    const finalHistory = [
      ...input.history,
      {
        role: 'user' as const,
        content:
          'Based on our conversation, output the complete Agent Component Specification JSON.',
      },
    ];
    try {
      const finalOutput = await finalSpecFlow({ history: finalHistory });
      return { isFinalSpecification: true, output: finalOutput };
    } catch (e) {
      console.error("Failed to generate final spec, falling back to conversation.", e);
      // If creating the JSON fails, ask for more info.
      return {
        isFinalSpecification: false,
        output: "SPECIFICATION ERROR: Required fields are missing. Please provide more details on all aspects of the agent before finalizing.",
      };
    }
  } else {
    const conversationalResponse = await conversationalFlow({ history: input.history });
    return {
      isFinalSpecification: false,
      output: conversationalResponse.response,
    };
  }
}

// A flow for standard conversational turns
const conversationalFlow = ai.defineFlow(
  {
    name: 'qConsultantConversationalFlow',
    inputSchema: z.object({ history: z.array(ChatMessageSchema) }),
    outputSchema: z.object({ response: z.string() }),
    system: SYSTEM_INSTRUCTION_Q,
  },
  async ({ history }) => {
    const { output } = await ai.generate({
      history: history.map(m => ({ role: m.role, content: [{text: m.content}] })),
    });
    return { response: output?.text || "I am unable to formulate a response. Please rephrase." };
  }
);

// A flow specifically for generating the final JSON specification
const finalSpecFlow = ai.defineFlow(
  {
    name: 'qConsultantFinalSpecFlow',
    inputSchema: z.object({ history: z.array(ChatMessageSchema) }),
    outputSchema: QConsultantOutputSchema,
    system: SYSTEM_INSTRUCTION_Q,
  },
  async ({ history }) => {
    const { output } = await ai.generate({
      history: history.map(m => ({ role: m.role, content: [{text: m.content}] })),
      output: { schema: QConsultantOutputSchema, format: 'json' },
      // Stronger prompt to ensure JSON output
      prompt: "Output the final JSON specification based on the conversation.",
    });

    if (!output) {
      throw new Error("Failed to generate final specification JSON.");
    }
    return output;
  }
);
