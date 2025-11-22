import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <div className="my-4 rounded-md bg-slate-900 p-4 text-sm text-slate-100 font-mono overflow-x-auto">
    <code>{children}</code>
  </div>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
    {children}
  </section>
);

export default function ArchitecturalUnderstandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Architecture</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Deep Architectural Understanding
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Building from scratch forces you to understand the foundational math and data flow, which is often hidden away in high-level libraries.
            </p>
          </div>

          <Separator className="my-8" />

          <Section title="Attention Mechanics">
            <p>
              When you build a Transformer from the ground up, you directly implement the scaled dot-product attention formula. This provides a concrete understanding of how the Query, Key, and Value matrices interact and how the scaling factor `d_k` prevents vanishing gradients.
            </p>
            <CodeBlock>
              {'Attention(Q, K, V) = softmax( (Q * K^T) / sqrt(d_k) ) * V'}
            </CodeBlock>
          </Section>

          <Section title="The Importance of Tensor Shapes">
            <p>
              The Transformer is an exercise in managing tensor shapes. A typical tensor shape for a batch of sequences is `[Batch Size, Sequence Length, Model Dimension]`.
            </p>
             <p className="mt-4">
              Implementing the model yourself means you must meticulously track how these shapes are transformed as data flows through the embedding layer, multi-head attention blocks, and the final feed-forward network. This is a fundamental skill that the simulation steps in our application aim to visualize.
            </p>
          </Section>
        </article>
      </main>
    </div>
  );
}
