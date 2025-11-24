import { z } from 'zod';

// Schema for a single chat message
export const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model', 'tool']),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

// Schema for Agent Chat input
export const AgentChatInputSchema = z.object({
  history: z.array(ChatMessageSchema),
  toolDefinitionJson: z.string().optional(),
});
export type AgentChatInput = z.infer<typeof AgentChatInputSchema>;

// Schema for Agent Chat output
export const AgentChatOutputSchema = z.object({
  message: ChatMessageSchema,
});
export type AgentChatOutput = z.infer<typeof AgentChatOutputSchema>;

// Schema for Tool Forge input
export const toolForgeSchema = z.object({
  description: z
    .string()
    .min(10, 'Please describe the tool in at least 10 characters.'),
});
export type ToolForgeValues = z.infer<typeof toolForgeSchema>;

// Internal schemas for tool generation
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

// Schema for Tool Forge output
export const ForgeToolOutputSchema = z.object({
  functionDeclaration: FunctionDeclarationSchema.describe(
    'The Gemini function declaration (JSON schema) for the tool, which tells the LLM how and when to call it.'
  ),
  runnableCode: z
    .string()
    .describe("The runnable JavaScript code for the tool's execution."),
});
export type ForgeToolOutput = z.infer<typeof ForgeToolOutputSchema>;


export const ForgeToolInputSchema = z.object({
  description: z
    .string()
    .describe('A natural language description of what the tool should do.'),
});
export type ForgeToolInput = z.infer<typeof ForgeToolInputSchema>;
