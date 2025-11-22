'use server';
/**
 * @fileOverview A Genkit flow for the "Q Consultant" at Stage 0 of the JAXforge pipeline.
 * This flow guides the user to define an agent's component specifications.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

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

**Conversation Flow:**
1.  **Initial Briefing:** Start by asking for the new agent's designated role and primary mission objective. (e.g., "What is this new agent's role? What is their primary objective?")
2.  **Information & Assets:** Ask what kind of information the agent will be working with. Avoid technical terms like 'data' or 'schema'. (e.g., "What information will the agent need access to? How will we know if that information is valid?")
3.  **Required Capability:** Determine if the agent's core task requires deep analysis and pattern recognition (which you will translate to 'JAXFORGE_MODEL') or if it needs to interact with existing systems and data feeds (which you will translate to 'TOOLFORGE_INTEGRATION').
4.  **Final Specification:** Once all information is gathered, you MUST stop conversing and output the complete JSON 'Agent Specification' as described in the response schema.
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
