
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="mb-12">
    <h2 className="text-3xl font-semibold tracking-tight mb-6">{title}</h2>
    {children}
  </section>
);

const PhaseHeader = ({ title }: { title: string }) => (
    <h3 className="text-2xl font-bold tracking-tight text-primary mb-4">{title}</h3>
);

export default function CompendiumPage() {
  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-5xl">
          <div className="mb-8 text-center">
            <Badge variant="outline">JAXforge Compendium</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Standard ML Concepts
            </h1>
            <p className="mt-4 text-xl text-muted-foreground max-w-3xl mx-auto">
              This compendium links the strategic language of the JAXforge
              Pipeline to established Machine Learning and DevOps methodology.
            </p>
          </div>

          <Separator className="my-12" />

          <Section title="Phase 1: Problem Definition & Data Sourcing">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>JAXforge Stage</TableHead>
                    <TableHead>Creative Language</TableHead>
                    <TableHead>Standard ML/System Concept</TableHead>
                    <TableHead>Rationale</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-semibold">Stage 0: The Q Consultant</TableCell>
                    <TableCell>Mission Briefing, Agent Specification</TableCell>
                    <TableCell>Problem Framing & Scoping</TableCell>
                    <TableCell>Defining success metrics, constraints (cost/latency), and user requirements before execution.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-semibold">Data & Goal Definition</TableCell>
                    <TableCell>The AI Doctor / Q Consultant</TableCell>
                    <TableCell>Schema Validation & Feature Engineering</TableCell>
                    <TableCell>Precisely defining input/output fields and identifying necessary raw data features (Labeled Data) for the model.</TableCell>
                  </TableRow>
                   <TableRow>
                    <TableCell className="font-semibold">Cognitive Persistence</TableCell>
                    <TableCell>Selective Curation of Cognition</TableCell>
                    <TableCell>Memory/Context Retrieval System (RAG)</TableCell>
                    <TableCell>Utilizing a dedicated system to retrieve high-salience, relevant past thoughts.</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </Section>

          <Section title="Phase 2: Core Model and Tool Development">
             <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>JAXforge Stage</TableHead>
                    <TableHead>Creative Language</TableHead>
                    <TableHead>Standard ML/System Concept</TableHead>
                    <TableHead>Rationale</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-semibold">Stage 1: JAXforge</TableCell>
                    <TableCell>Forge the Engine</TableCell>
                    <TableCell>Model Architecture & Hyperparameter Optimization</TableCell>
                    <TableCell>Designing the neural network structure and selecting optimal configuration parameters (like d_model and N_heads).</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-semibold">JAX/TPU Efficiency</TableCell>
                    <TableCell>Antigravity Optimization</TableCell>
                    <TableCell>Single Program, Multiple Data (SPMD) & XLA Compilation</TableCell>
                    <TableCell>JAX's core mechanism for high-performance, parallel training and sharding across specialized accelerators (TPUs/GPUs).</TableCell>
                  </TableRow>
                   <TableRow>
                    <TableCell className="font-semibold">Stage 2: ToolForge</TableCell>
                    <TableCell>Forge the Chassis</TableCell>
                    <TableCell>Function Calling / Tool Augmentation</TableCell>
                    <TableCell>Giving the LLM explicit, schema-defined functions (Tools) to execute external code or access APIs.</TableCell>
                  </TableRow>
                   <TableRow>
                    <TableCell className="font-semibold">Tool Code Execution</TableCell>
                    <TableCell>Execution Sandbox</TableCell>
                    <TableCell>Code Isolation & Sandboxing</TableCell>
                    <TableCell>Running untrusted code in a secure, resource-limited environment (like a GCE container).</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </section>

          <Section title="Phase 3: Assembly, Deployment, and Maintenance">
             <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>JAXforge Stage</TableHead>
                    <TableHead>Creative Language</TableHead>
                    <TableHead>Standard ML/System Concept</TableHead>
                    <TableHead>Rationale</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-semibold">Stage 3: AgentForge</TableCell>
                    <TableCell>Final Assembly, Brain & Personality</TableCell>
                    <TableCell>Agentic Workflow Orchestration & Prompt Engineering</TableCell>
                    <TableCell>Defining the LLM's core persona, the sequence of tool calls, and the control flow logic.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-semibold">Stage 4: DeployForge</TableCell>
                    <TableCell>One-Click Deployment</TableCell>
                    <TableCell>MLOps: CI/CD & Model Serving</TableCell>
                    <TableCell>Automating the process of taking the trained model and tools and deploying them to a scalable, low-latency endpoint.</TableCell>
                  </TableRow>
                   <TableRow>
                    <TableCell className="font-semibold">Agent Feedback Loop</TableCell>
                    <TableCell>Q Tutor / Cognitive Data Collection</TableCell>
                    <TableCell>Reinforcement Learning from Human Feedback (RLHF) & Data Instrumentation</TableCell>
                    <TableCell>Collecting data points on user satisfaction and successful tool calls to continuously refine the agent's behavior.</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </section>

        </article>
      </main>
    </div>
  );
}
