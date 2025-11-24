'use client';

import { Header } from '@/components/header';
import { JaxCodeGenerator } from '@/components/jax-code-generator';
import { LLMConfigurator } from '@/components/llm-configurator';
import { TransformerArchitecture } from '@/components/transformer-architecture';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bot, Cog, Rocket, Wrench } from 'lucide-react';

function StageCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="border-dashed bg-muted/30">
      <CardHeader className="flex flex-row items-center gap-4">
        <div className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center bg-muted-foreground/10">
          <Icon className="w-6 h-6 text-muted-foreground" />
        </div>
        <div>
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default function PipelinePage() {
  return (
    <div className="flex flex-col w-full bg-background dark:bg-slate-950">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              The Forge Pipeline
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              An end-to-end workflow for creating bespoke AI. Move from a raw
              concept to a fully-formed, deployable agent.
            </p>
          </div>

          <Tabs defaultValue="stage-1" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto md:h-16">
              <TabsTrigger value="stage-1" className="md:h-14 md:text-base py-2">
                <Cog className="mr-2" /> JAXforge
              </TabsTrigger>
              <TabsTrigger value="stage-2" className="md:h-14 md:text-base py-2">
                <Wrench className="mr-2" /> ToolForge
              </TabsTrigger>
              <TabsTrigger value="stage-3" className="md:h-14 md:text-base py-2">
                <Bot className="mr-2" /> AgentForge
              </TabsTrigger>
              <TabsTrigger value="stage-4" className="md:h-14 md:text-base py-2">
                <Rocket className="mr-2" /> DeployForge
              </TabsTrigger>
            </TabsList>

            <TabsContent value="stage-1" className="mt-6">
              <div className="space-y-6">
                <Card className="p-6">
                  <CardHeader>
                    <CardTitle>Stage 1: Forge JAX Model (JAXforge)</CardTitle>
                    <CardDescription>
                      This is the JAXforge. Generate high-performance JAX/FLAX
                      code, configure hyperparameters, and understand the model
                      architecture.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <JaxCodeGenerator />
                  </CardContent>
                </Card>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <LLMConfigurator />
                  <TransformerArchitecture />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="stage-2" className="mt-6">
              <Card className="p-6">
                <CardHeader>
                  <CardTitle>Stage 2: Forge Agent Tools (ToolForge)</CardTitle>
                  <CardDescription>
                    This is where you give an agent its capabilities. Wrap core
                    models and external APIs into secure, callable tools.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <StageCard
                    icon={Wrench}
                    title="Coming Soon: The ToolForge UI"
                  >
                    <CardDescription>
                      The ToolForge will allow you to wrap any
                      capability—from your JAX model to a third-party API—into a
                      secure tool that your agent can intelligently decide to
                      use.
                    </CardDescription>
                    <p className="text-xs font-mono text-muted-foreground mt-4">
                      [Agent decides to call `calculate_market_value`]
                      <br />
                      [Agent executes tool with arguments: &#123;company:
                      "Example Inc"&#125;]
                    </p>
                  </StageCard>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="stage-3" className="mt-6">
              <Card className="p-6">
                <CardHeader>
                  <CardTitle>Stage 3: Forge Agent (AgentForge)</CardTitle>
                  <CardDescription>
                    This is the final assembly line. Define the agent's persona
                    and goals, then equip it with the tools it needs to succeed.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <StageCard icon={Bot} title="Coming Soon: The AgentForge UI">
                    <CardDescription>
                      The AgentForge is the final assembly line. Define your
                      agent's purpose and personality, grant it the tools it
                      needs, and prepare it for deployment as an interactive
                      application or a secure API.
                    </CardDescription>
                    <p className="text-xs font-mono text-muted-foreground mt-4">
                      System Prompt: "You are 'Axel', a friendly fitness
                      coach..."
                      <br />
                      Equipped Tools: [`generateWorkoutPlan`, `findExerciseVideo`]
                    </p>
                  </StageCard>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="stage-4" className="mt-6">
              <Card className="p-6">
                <CardHeader>
                  <CardTitle>Stage 4: Deploy & Monitor (DeployForge)</CardTitle>
                  <CardDescription>
                    The final step is to push your fully-formed agent to
                    production and observe its performance in the real world.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <StageCard
                    icon={Rocket}
                    title="Coming Soon: The DeployForge UI"
                  >
                    <CardDescription>
                      The DeployForge will provide one-click deployment to a
                      scalable, secure environment, complete with logging,
                      monitoring, and performance dashboards for your live agent.
                    </CardDescription>
                    <p className="text-xs font-mono text-muted-foreground mt-4">
                      [Deploying agent 'Axel' to `prod` environment...]
                      <br />
                      [Live dashboard: 99.8% success rate on `generateWorkoutPlan`
                      tool]
                    </p>
                  </StageCard>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
