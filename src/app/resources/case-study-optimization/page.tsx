
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Target, FileText, BrainCircuit, LineChart } from 'lucide-react';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
    {children}
  </section>
);

const StepCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <Card>
    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
      {icon}
      <CardTitle className="text-lg">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

export default function CaseStudyOptimizationPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Case Study</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Optimizing a Transformer for a Niche Task
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              A practical, step-by-step example of using JAXformer to build and fine-tune a model for a specialized problem: analyzing legal documents.
            </p>
          </div>

          <Separator className="my-8" />

          <Section title="The Hypothetical Problem">
             <Card className="bg-primary/10 border-primary/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Target className="w-6 h-6 text-primary"/>Goal</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>We need to build a Transformer model capable of Named Entity Recognition (NER) on lengthy legal contracts. The model must identify entities like "Plaintiff," "Defendant," and "Jurisdiction" with high accuracy and process documents efficiently.</p>
                </CardContent>
            </Card>
          </Section>

          <Section title="Step-by-Step with JAXformer">
            <div className="space-y-6">
              <StepCard 
                icon={<FileText className="w-8 h-8 text-accent"/>}
                title="1. AI-Assisted Scaffolding"
                description="We start in the JAX Code Generator. Instead of a generic prompt, we get specific: 'Generate a JAX/FLAX RoBERTa-style encoder block optimized for long sequences.' The AI provides a starting point with Rotary Positional Embeddings (RoPE), which is better suited for long documents than standard positional encodings."
              />
              <StepCard 
                icon={<BrainCircuit className="w-8 h-8 text-chart-3"/>}
                title="2. Intelligent Hyperparameter Configuration"
                description="In the LLM Configurator's AI tab, we describe our task: 'A model for NER in legal texts. Prioritize accuracy and handling sequences up to 4096 tokens.' The AI suggests a higher d_model to capture complex legal jargon and a specific number of attention heads that balances performance and granularity."
              />
              <StepCard 
                icon={<LineChart className="w-8 h-8 text-primary"/>}
                title="3. Manual Fine-Tuning and Justification"
                description="The AI's suggestion is a great start. We then switch to the 'Manual' tab to make a final adjustment. We slightly reduce the number of heads, knowing this will increase the head dimension (d_k). This is a deliberate trade-off: a larger head dimension allows the model to capture more complex relationships within a single attention head, which is crucial for dense legal text. We save this final configuration to our workspace."
              />
            </div>
          </Section>
        </article>
      </main>
    </div>
  );
}
