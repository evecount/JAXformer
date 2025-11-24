'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { forgeTool, ForgeToolOutput } from '@/ai/flows/forge-tool-flow';
import {
  agentChat,
  ChatMessage,
  AgentChatInput,
} from '@/ai/flows/agent-chat-flow';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CodeBlock } from '@/components/code-block';
import { cn } from '@/lib/utils';
import { Bot, Code, Hammer, Sparkles, User, FileJson, Play } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';

const toolForgeSchema = z.object({
  description: z
    .string()
    .min(10, 'Please describe the tool in at least 10 characters.'),
});
type ToolForgeValues = z.infer<typeof toolForgeSchema>;

const LoadingSpinner = () => (
  <div className="border-2 border-background/20 border-t-background rounded-full w-4 h-4 animate-spin"></div>
);

function Panel({
  title,
  icon,
  children,
  className,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  className?: string;
}) {
  const Icon = icon;
  return (
    <Card className={cn('flex flex-col', className)}>
      <CardHeader className="flex-row items-center gap-3 space-y-0 pb-4">
        <Icon className="w-6 h-6 text-primary" />
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        {children}
      </CardContent>
    </Card>
  );
}

export function ToolForge() {
  const [generatedComponents, setGeneratedComponents] =
    useState<ForgeToolOutput | null>(null);
  const [isForging, setIsForging] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isAgentReplying, setIsAgentReplying] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const form = useForm<ToolForgeValues>({
    resolver: zodResolver(toolForgeSchema),
    defaultValues: { description: '' },
  });

  useEffect(() => {
    // Scroll to bottom of chat
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory]);

  async function onForgeSubmit(values: ToolForgeValues) {
    setIsForging(true);
    setGeneratedComponents(null);
    setChatHistory([]);
    try {
      const result = await forgeTool(values);
      setGeneratedComponents(result);
    } catch (error) {
      console.error('Error forging tool:', error);
      toast({
        variant: 'destructive',
        title: 'Error Forging Tool',
        description:
          'There was an issue generating the tool components. Please try again.',
      });
    } finally {
      setIsForging(false);
    }
  }

  async function handleSendChatMessage() {
    if (!chatInput.trim() || isAgentReplying) return;

    const userMessage: ChatMessage = { role: 'user', content: chatInput };
    const newHistory = [...chatHistory, userMessage];
    setChatHistory(newHistory);
    setChatInput('');
    setIsAgentReplying(true);

    try {
      const input: AgentChatInput = {
        history: newHistory,
        toolDefinitionJson: generatedComponents
          ? JSON.stringify(generatedComponents.functionDeclaration)
          : undefined,
      };
      const result = await agentChat(input);
      setChatHistory((prev) => [...prev, result.message]);
    } catch (error) {
      console.error('Error in agent chat:', error);
      const errorMessage: ChatMessage = {
        role: 'model',
        content: 'Sorry, I encountered an error. Please try again.',
      };
      setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
      setIsAgentReplying(false);
    }
  }

  const isPlaygroundActive = generatedComponents !== null;

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <CardHeader>
          <CardTitle>Stage 2: Forge Agent Tools (ToolForge)</CardTitle>
          <CardDescription>
            This is where you give an agent its capabilities. Define a tool in
            natural language, and we'll generate the code and schema the agent
            needs to use it.
          </CardDescription>
        </CardHeader>
      </Card>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1: Define Tool */}
        <Panel title="Define New Agent Tool" icon={Hammer}>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onForgeSubmit)}
              className="space-y-4 flex flex-col flex-grow"
            >
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="flex flex-col flex-grow">
                    <FormLabel>Tool Description</FormLabel>
                    <FormControl className="flex-grow">
                      <Textarea
                        placeholder="e.g., 'A tool that calculates the total price of a list of items, including tax.'"
                        className="resize-none h-full"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isForging} className="w-full">
                {isForging ? (
                  <>
                    <LoadingSpinner /> Forging Tool...
                  </>
                ) : (
                  <>
                    <Sparkles /> Forge Tool
                  </>
                )}
              </Button>
            </form>
          </Form>
        </Panel>

        {/* Column 2: Blueprints */}
        <div className="space-y-6 flex flex-col">
          <Panel title="LLM Blueprint" icon={FileJson}>
            <div className="flex-grow p-1">
              {isForging ? (
                <Skeleton className="w-full h-full" />
              ) : generatedComponents ? (
                <CodeBlock
                  code={JSON.stringify(
                    generatedComponents.functionDeclaration,
                    null,
                    2
                  )}
                  className="text-xs h-full"
                />
              ) : (
                <div className="text-center text-sm text-muted-foreground p-4">
                  The Gemini function declaration (JSON schema) for your tool
                  will appear here.
                </div>
              )}
            </div>
          </Panel>
          <Panel title="Execution Blueprint" icon={Code}>
            <div className="flex-grow p-1">
              {isForging ? (
                <Skeleton className="w-full h-full" />
              ) : generatedComponents ? (
                <CodeBlock
                  code={generatedComponents.runnableCode}
                  className="text-xs h-full"
                />
              ) : (
                <div className="text-center text-sm text-muted-foreground p-4">
                  The runnable JavaScript code for your tool will appear here.
                </div>
              )}
            </div>
          </Panel>
        </div>

        {/* Column 3: Live Agent Playground */}
        <Panel title="Live Agent Playground" icon={Play}>
          <div
            className={cn(
              'flex flex-col h-full transition-opacity',
              !isPlaygroundActive && 'opacity-50 pointer-events-none'
            )}
          >
            <div
              ref={chatContainerRef}
              className="flex-grow h-64 max-h-[50vh] overflow-y-auto border bg-muted/30 rounded-md p-3 space-y-3 mb-4"
            >
              {chatHistory.length === 0 && (
                <div className="text-center text-sm text-muted-foreground h-full flex items-center justify-center">
                  Chat with the agent to see it use your new tool.
                </div>
              )}
              {chatHistory.map((msg, index) => (
                <div
                  key={index}
                  className={cn(
                    'p-2 rounded-lg max-w-[85%] text-sm shadow-sm',
                    msg.role === 'user' &&
                      'bg-blue-100 dark:bg-blue-900/40 text-foreground ml-auto',
                    msg.role === 'model' &&
                      'bg-card text-card-foreground mr-auto',
                    msg.role === 'tool' &&
                      'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 text-xs font-mono mr-auto w-full'
                  )}
                >
                  {msg.content}
                </div>
              ))}
              {isAgentReplying && (
                 <div className="flex items-center space-x-2 p-2 bg-card text-card-foreground mr-auto rounded-lg max-w-[85%] shadow-sm">
                  <LoadingSpinner />
                  <span className="text-sm">Agent is thinking...</span>
                </div>
              )}
            </div>
            <div className="flex space-x-2">
              <Input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendChatMessage()}
                placeholder="Ask the agent a question..."
                className="flex-1"
                disabled={!isPlaygroundActive || isAgentReplying}
              />
              <Button
                onClick={handleSendChatMessage}
                disabled={!isPlaygroundActive || isAgentReplying}
              >
                Send
              </Button>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
