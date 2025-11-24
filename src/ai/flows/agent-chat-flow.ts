'use server';
/**
 * @fileOverview A Genkit flow for a dynamic, tool-using agent.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import {
  defineTool,
  GENKIT_CLIENT_HEADER,
  getFlow,
  runFlow,
} from 'genkit/client';

// Define schemas for chat interaction
const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model', 'tool']),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export const AgentChatInputSchema = z.object({
  history: z.array(ChatMessageSchema),
  // The tool definition is passed as a JSON string to be parsed on the server
  toolDefinitionJson: z.string().optional(),
});
export type AgentChatInput = z.infer<typeof AgentChatInputSchema>;

export const AgentChatOutputSchema = z.object({
  message: ChatMessageSchema,
});
export type AgentChatOutput = z.infer<typeof AgentChatOutputSchema>;

export async function agentChat(
  input: AgentChatInput
): Promise<AgentChatOutput> {
  const agentChatFlow = getFlow('agentChatFlow');

  const result = await runFlow(agentChatFlow, input, {
    headers: { [GENKIT_CLIENT_HEADER]: 'agentChat' },
  });

  return {
    message: result.output!,
  };
}

/**
 * This is the core agentic flow. It dynamically creates a tool based on the
 * provided JSON definition and makes it available to the LLM.
 */
ai.defineFlow(
  {
    name: 'agentChatFlow',
    inputSchema: AgentChatInputSchema,
    outputSchema: ChatMessageSchema,
  },
  async (input) => {
    const tools = [];

    // Dynamically define and create the tool if provided
    if (input.toolDefinitionJson) {
      try {
        const toolDef = JSON.parse(input.toolDefinitionJson);

        const dynamicTool = defineTool(
          {
            name: toolDef.name,
            description: toolDef.description,
            inputSchema: z.object(
              Object.fromEntries(
                toolDef.parameters.map((p: any) => [
                  p.name,
                  z.string().describe(p.description),
                ])
              )
            ),
            outputSchema: z.any(),
          },
          async (toolInput) => {
            // In a real scenario, this would execute the sandboxed JS function.
            // For this simulation, we return a mock success result.
            console.log(`Executing tool ${toolDef.name} with input:`, toolInput);
            return {
              success: true,
              result: `Mock result for ${
                toolDef.name
              } with input: ${JSON.stringify(toolInput)}`,
            };
          }
        );
        tools.push(dynamicTool);
      } catch (e) {
        console.error('Failed to parse or define dynamic tool:', e);
        // Return an error message to the user in the chat
        return {
          role: 'model',
          content: 'Error: The provided tool definition is invalid.',
        };
      }
    }

    const { output } = await ai.generate({
      history: input.history.map((msg) => ({
        role: msg.role,
        content: [{ text: msg.content }],
      })),
      tools: tools,
      prompt: 'You are a helpful assistant. Use tools when necessary.',
    });

    // Handle tool requests from the model
    if (output?.content[0]?.toolRequest) {
      const toolRequest = output.content[0].toolRequest;
      // In this simple case, we just return the tool request as the message
      // A real implementation would execute the tool and return the result.
      return {
        role: 'tool',
        content: `Model wants to call tool: ${
          toolRequest.name
        } with arguments: ${JSON.stringify(toolRequest.input)}`,
      };
    }

    return {
      role: 'model',
      content: output?.text || 'I am unable to respond.',
    };
  }
);
