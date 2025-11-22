
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Target, Cog, Wrench, Bot, Rocket } from 'lucide-react';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
    {children}
  </section>
);

const StageCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
    <Card className="bg-muted/30">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
            {icon}
            <CardTitle className="text-xl">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
);


export default function WhyThePipelinePage() {
  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Pipeline Philosophy</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              The "Why" Behind the Forge Pipeline
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              JAXformer isn't just one tool; it's the first step in a complete journey. This guide explains the purpose of each stage in our agent creation pipeline.
            </p>
          </div>

          <Separator className="my-8" />
            <p className="lead mb-8 text-lg">
                Building a truly custom AI agent is a complex process that requires expertise across multiple domains, from data science to software engineering. Our pipeline abstracts this complexity into a series of logical stages, allowing you to focus on what you do best while leveraging AI to handle the rest.
            </p>

          <Section title="The Stages">
            <div className="space-y-6">
                <StageCard 
                    icon={<Target className="w-10 h-10 text-primary"/>}
                    title="Stage 0: Define Goal & Data"
                    description="This is the most critical stage. Before writing a single line of code, you must define the problem. What should the agent do? What data does it need? A well-defined goal is the foundation for a successful agent."
                />
                 <StageCard 
                    icon={<Cog className="w-10 h-10 text-chart-1"/>}
                    title="Stage 1: Forge JAX Model"
                    description="This is the JAXformer. Once the goal is clear, you need an 'engine'. This stage forges the high-performance JAX/FLAX model code—the core computational block that will power your agent's intelligence."
                />
                 <StageCard 
                    icon={<Wrench className="w-10 h-10 text-accent"/>}
                    title="Stage 2: Forge Agent Tools"
                    description="An engine is useless without a chassis. This stage is about taking your core model (and other capabilities, like APIs) and wrapping them into secure, callable 'tools' that an agent can understand and use."
                />
                <StageCard 
                    icon={<Bot className="w-10 h-10 text-chart-3"/>}
                    title="Stage 3: Forge Agent"
                    description="This is the final assembly. You give the agent a 'brain' and a 'personality' by defining its persona, core directives, and goals. Then, you equip it with the tools it needs to succeed."
                />
                <StageCard 
                    icon={<Rocket className="w-10 h-10 text-chart-4"/>}
                    title="Stage 4: Deploy & Monitor Agent"
                    description="An agent is only valuable when it's live. This final stage provides one-click deployment to a scalable environment, complete with the dashboards needed to monitor its performance and success in the real world."
                />
            </div>
          </Section>
        </article>
      </main>
    </div>
  );
}
