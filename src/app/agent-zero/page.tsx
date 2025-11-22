'use client';

import { useState, useEffect, useRef } from 'react';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CodeBlock } from '@/components/code-block';
import { CheckCircle, Zap } from 'lucide-react';
import {
  QConsultantInput,
  QConsultantOutput,
  runQConsultant,
} from '@/ai/flows/q-consultant-flow';
import { cn } from '@/lib/utils';

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

const LoadingSpinner = () => (
  <div className="border-4 border-background/20 border-t-background rounded-full w-6 h-6 animate-spin"></div>
);

export default function AgentZeroPage() {
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [finalSpec, setFinalSpec] = useState<QConsultantOutput | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial greeting from Q
    const initialMessage = {
      role: 'model' as const,
      content:
        "Welcome. Let's define the operational parameters for your new agent. What is their primary role and objective?",
    };
    setHistory([initialMessage]);
  }, []);

  useEffect(() => {
    // Scroll to bottom of chat
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [history, isLoading]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading || finalSpec) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    const newHistory = [...history, userMessage];
    setHistory(newHistory);
    setInput('');
    setIsLoading(true);

    try {
      const result = await runQConsultant({
        history: newHistory,
        isFinalizeAttempt: [
          'finalize',
          'done',
          'contract',
          'finish',
          'complete',
        ].some((keyword) => input.toLowerCase().includes(keyword)),
      });

      if (result.isFinalSpecification) {
        setFinalSpec(result.output as QConsultantOutput);
        const finalMessage = {
          role: 'model' as const,
          content:
            'Specification delivered. Consultation complete. Proceed to Stage 1 or 2.',
        };
        setHistory((prev) => [...prev, finalMessage]);
      } else {
        const modelResponse: ChatMessage = {
          role: 'model',
          content: result.output as string,
        };
        setHistory((prev) => [...prev, modelResponse]);
      }
    } catch (error) {
      console.error('Error during consultation:', error);
      const errorMessage: ChatMessage = {
        role: 'model',
        content: `System Error: Unable to complete consultation. Please try again.`,
      };
      setHistory((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-100 dark:bg-slate-950">
      <Header />
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <header className="text-center">
            <h1 className="text-4xl font-extrabold text-primary">
              Stage 0: The Q Consultant
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              The first step of the JAXforge Pipeline. Define the problem and
              engineer the precise component specifications for your agent.
            </p>
          </header>

          <div className="rounded-2xl bg-card text-card-foreground shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2">
              <Zap className="w-6 h-6" />
              Problem Definition Dialogue
            </h2>
            <div
              ref={chatContainerRef}
              className="h-96 overflow-y-auto border border-primary/20 bg-background rounded-xl p-4 space-y-4 mb-4"
            >
              {history.map((msg, index) => (
                <div
                  key={index}
                  className={cn(
                    'p-3 rounded-2xl max-w-[85%] shadow-md',
                    msg.role === 'user'
                      ? 'bg-blue-100 dark:bg-blue-900/40 text-foreground ml-auto rounded-br-none'
                      : 'bg-muted text-muted-foreground mr-auto rounded-bl-none'
                  )}
                >
                  {msg.content}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center space-x-2 p-3 bg-muted text-muted-foreground mr-auto rounded-2xl max-w-[85%] shadow-md rounded-bl-none">
                  <LoadingSpinner />
                  <span>Q is calculating...</span>
                </div>
              )}
            </div>

            <div className="flex space-x-2">
              <Input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Start by stating your agent's core function..."
                className="flex-1 rounded-lg p-3 h-12 text-base"
                disabled={isLoading || !!finalSpec}
              />
              <Button
                onClick={handleSendMessage}
                className="h-12 px-6 font-semibold"
                disabled={isLoading || !!finalSpec}
              >
                Send
              </Button>
            </div>
          </div>

          {finalSpec && (
            <div className="rounded-2xl bg-card text-card-foreground shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2">
                <CheckCircle className="w-6 h-6" />
                Agent Component Specification (Output Contract)
              </h2>
              <p className="text-sm text-muted-foreground mb-3">
                This is the final JSON contract required to begin{' '}
                <strong>Stage 1: JAXforge</strong> or{' '}
                <strong>Stage 2: ToolForge</strong>.
              </p>
              <CodeBlock code={JSON.stringify(finalSpec, null, 2)} />
              <p className="mt-4 text-sm text-primary font-semibold">
                The Agent Component Specification is complete. The required
                component is: {finalSpec.requiredComponent}. You may now
                proceed to the next stage.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
