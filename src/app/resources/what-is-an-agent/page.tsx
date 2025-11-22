import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Brain, Wrench, Zap } from 'lucide-react';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
    {children}
  </section>
);

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string; }) => (
    <Card className="bg-muted/30">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
            {icon}
            <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
)

export default function WhatIsAnAgentPage() {
  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Foundational Concepts</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              What is an AI Agent?
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              An introduction to AI Agents, their core components, and the common types you can build and enhance on the Forge pipeline.
            </p>
          </div>

          <Separator className="my-8" />

          <Section title="More Than a Chatbot">
            <p>
              While a chatbot responds to your questions, an **AI Agent** takes it a step further. An agent is a system designed to perceive its environment, reason about its goals, and take actions to achieve them. It's a doer, not just a talker.
            </p>
             <p className="mt-4 lead">
              Every agent, from simple to complex, has three fundamental parts: a **Brain (LLM)** for reasoning, **Perception** to understand its environment, and **Actions** to execute tasks.
            </p>
          </Section>


          <Section title="The Main Types of Agents">
            <p>
             Agents can be categorized by their capabilities. At JAXforge, we think about them in three stages of evolution.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6">
                <FeatureCard 
                    icon={<Zap className="w-8 h-8 text-primary"/>}
                    title="1. Simple Task Agents"
                    description="These are focused agents designed to do one thing exceptionally well. Think of a 'summarization agent' or a 'code translation agent'. They take a specific input and produce a specific output, using the LLM as their core engine."
                />
                 <FeatureCard 
                    icon={<Wrench className="w-8 h-8 text-accent"/>}
                    title="2. Tool-Using Agents"
                    description="This is where agents become truly powerful—and it's the heart of our Forge. These agents can decide when to use external 'tools' to get new information or perform actions. A tool could be anything from a Google Search API, a private database, or a custom JAX model. The agent isn't just reasoning; it's actively gathering and using resources."
                />
                 <FeatureCard 
                    icon={<Brain className="w-8 h-8 text-chart-3"/>}
                    title="3. Autonomous Agents"
                    description="This is the frontier. These agents operate with more independence to achieve high-level goals. They can manage their own memory (like our Cognitive Context service), break down large tasks into smaller steps, and learn from their interactions over time. They are less about a single command and more about an ongoing mission."
                />
            </div>
          </Section>

           <Section title="The JAXforge Philosophy">
             <p>
              We believe the most effective way to build powerful AI is to start with a solid foundation and add specialized capabilities. You can start with a simple agent and, through the Forge pipeline, equip it with the tools and memory it needs to become a sophisticated, autonomous system.
            </p>
           </Section>

        </article>
      </main>
    </div>
  );
}
