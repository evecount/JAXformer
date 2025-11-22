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
import { Bot, Cog, Database, Rocket, Target, Wrench } from 'lucide-react';

function StageCard({
  stage,
  title,
  description,
  icon: Icon,
  children,
  disabled = false,
}: {
  stage: string;
  title: string;
  description: string;
  icon: React.ElementType;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-col md:flex-row items-start gap-6">
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center ${
            disabled ? 'bg-muted' : 'bg-primary/10'
          }`}
        >
          <Icon
            className={`w-6 h-6 ${
              disabled ? 'text-muted-foreground' : 'text-primary'
            }`}
          />
        </div>
        <div>
          <h3 className="font-semibold text-muted-foreground">
            Stage {stage}
          </h3>
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
      </div>
      <div className="w-full md:w-2/3">{children}</div>
    </div>
  );
}

const PipelineConnector = () => (
  <div className="flex justify-center md:justify-start md:ml-6 h-12">
    <div className="w-px bg-border h-full"></div>
  </div>
);

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-background dark:bg-slate-950">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              The JAXformer Pipeline
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              An end-to-end workflow for creating bespoke AI. Move from a raw
              concept to a fully-formed, deployable agent in five stages.
            </p>
          </div>

          <div className="space-y-4">
            {/* Stage 0 */}
            <Card className="p-6 opacity-70">
              <StageCard
                stage="0"
                title="Define Goal & Data"
                description="Connect data sources and define the business problem to be solved."
                icon={Target}
                disabled
              >
                <Card className="bg-muted border-dashed">
                  <CardHeader>
                    <CardTitle className="text-lg">Coming Soon</CardTitle>
                    <CardDescription>
                      The Data Forge will allow you to connect to various data sources like databases and object storage, and define the specific problem your agent needs to address.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs font-mono text-muted-foreground">
                      [Connect to `PostgreSQL` database: `prod_db`]
                      <br />
                      [Set Goal: "Analyze customer sentiment from `reviews` table"]
                    </p>
                  </CardContent>
                </Card>
              </StageCard>
            </Card>
            
            <PipelineConnector />

            {/* Stage 1 */}
            <Card className="p-6">
              <StageCard
                stage="1"
                title="Forge JAX Model"
                description="Generate high-performance JAX/FLAX code from your requirements."
                icon={Cog}
              >
                <JaxCodeGenerator />
              </StageCard>
            </Card>

            <PipelineConnector />

            {/* Stage 2 */}
            <Card className="p-6 opacity-70">
              <StageCard
                stage="2"
                title="Forge Agent Tools"
                description="Create custom, callable tools for your agent to use."
                icon={Wrench}
                disabled
              >
                <Card className="bg-muted border-dashed">
                  <CardHeader>
                    <CardTitle className="text-lg">Coming Soon</CardTitle>
                    <CardDescription>
                      The Agent Tool Forge will allow you to wrap any capability—from your JAX model to a third-party API—into a secure tool that your agent can intelligently decide to use.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs font-mono text-muted-foreground">
                      [Agent decides to call `calculate_market_value`]
                      <br />
                      [Agent executes tool with arguments: &#123;company:
                      "Example Inc"&#125;]
                    </p>
                  </CardContent>
                </Card>
              </StageCard>
            </Card>

            <PipelineConnector />

            {/* Stage 3 */}
            <Card className="p-6 opacity-70">
              <StageCard
                stage="3"
                title="Forge Agent"
                description="Define your agent's persona, equip it with tools, and deploy it."
                icon={Bot}
                disabled
              >
                <Card className="bg-muted border-dashed">
                  <CardHeader>
                    <CardTitle className="text-lg">Coming Soon</CardTitle>
                    <CardDescription>
                      The Agent Forge is the final assembly line. Define your agent's purpose and personality, grant it the tools it needs, and deploy it as an interactive application or a secure API.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                     <p className="text-xs font-mono text-muted-foreground">
                      System Prompt: "You are 'Axel', a friendly fitness coach..."
                      <br />
                      Equipped Tools: [`generateWorkoutPlan`, `findExerciseVideo`]
                    </p>
                  </CardContent>
                </Card>
              </StageCard>
            </Card>
            
            <PipelineConnector />

            {/* Stage 4 */}
            <Card className="p-6 opacity-70">
              <StageCard
                stage="4"
                title="Deploy & Monitor Agent"
                description="Push your agent to production and observe its performance."
                icon={Rocket}
                disabled
              >
                <Card className="bg-muted border-dashed">
                  <CardHeader>
                    <CardTitle className="text-lg">Coming Soon</CardTitle>
                    <CardDescription>
                      The Deployment Forge will provide one-click deployment to a scalable, secure environment, complete with logging, monitoring, and performance dashboards for your live agent.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                     <p className="text-xs font-mono text-muted-foreground">
                      [Deploying agent 'Axel' to `prod` environment...]
                      <br />
                      [Live dashboard: 99.8% success rate on `generateWorkoutPlan` tool]
                    </p>
                  </CardContent>
                </Card>
              </StageCard>
            </Card>
          </div>
          
           <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <LLMConfigurator />
              <TransformerArchitecture />
           </div>

        </div>
      </main>
    </div>
  );
}
