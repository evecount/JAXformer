import { config } from 'dotenv';
config();

import '@/ai/flows/generate-llm-config.ts';
import '@/ai/flows/generate-jax-code.ts';
import '@/ai/flows/display-saved-llm-configurations.ts';
import '@/ai/flows/support-chat-flow.ts';
import '@/ai/flows/q-consultant-flow.ts';
import '@/ai/flows/forge-tool-flow.ts';
import '@/ai/flows/agent-chat-flow.ts';
