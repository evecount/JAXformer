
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


export default function AboutPage() {
  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Our Philosophy</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              The Indie Outfitter for AI
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              We're not a factory for mass-produced agents; we're the specialist workshop where you equip your AI for its mission. We are the Q to your Bond.
            </p>
          </div>

          <Separator className="my-8" />
            <p className="lead mb-8 text-lg">
                An agent's success depends on the quality of its tools. Our Forge Pipeline is a structured workflow designed to help you create, refine, and deploy specialized capabilities. You bring the agent; we provide the forge to craft its gear.
            </p>

          <Section title="The 5 Stages of Arming an Agent">
            <div className="space-y-6">
                <StageCard 
                    icon={<Target className="w-10 h-10 text-primary"/>}
                    title="Stage 0: Mission Briefing"
                    description="Every mission starts with a clear objective. This stage acts as a mission planner, helping you define the agent's goal and the data it will need to succeed."
                />
                 <StageCard 
                    icon={<Cog className="w-10 h-10 text-chart-1"/>}
                    title="Stage 1: JAXforge (Engine Crafting)"
                    description="Every great gadget needs a powerful core. This stage forges the high-performance JAX model—the computational engine that drives the agent's intelligence."
                />
                 <StageCard 
                    icon={<Wrench className="w-10 h-10 text-accent"/>}
                    title="Stage 2: ToolForge (Gadget Creation)"
                    description="An engine is useless without a device. This is where you wrap your models and other capabilities into secure, callable 'tools' that an agent can intelligently decide to use on its mission."
                />
                <StageCard 
                    icon={<Bot className="w-10 h-10 text-chart-3"/>}
                    title="Stage 3: AgentForge (Final Assembly)"
                    description="This is the final assembly. You define the agent's persona and directives, then equip it with the newly forged tools it needs to accomplish its objectives."
                />
                <StageCard 
                    icon={<Rocket className="w-10 h-10 text-chart-4"/>}
                    title="Stage 4: DeployForge (Field Deployment)"
                    description="A tool is only useful in the field. This final stage provides one-click deployment, getting your newly equipped agent out into the world where it can execute its mission."
                />
            </div>
          </Section>
        </article>
      </main>
    </div>
  );
}
