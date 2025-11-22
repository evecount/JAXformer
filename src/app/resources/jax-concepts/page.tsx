import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <div className="my-4 rounded-md bg-slate-900 p-4 text-sm text-slate-100 font-mono overflow-x-auto">
    <code>{children}</code>
  </div>
);

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <section className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
        {children}
    </section>
)

export default function JaxConceptsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Core Concepts</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              JAX and Transformer LLM: Core Concepts
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              A summary of the key ideas behind building a Transformer LLM from
              scratch using JAX/FLAX, providing context for the live
              application.
            </p>
          </div>

          <Separator className="my-8" />

          <Section title="1. Why JAX? The High-Performance Advantage">
            <p>
              JAX is a high-performance numerical computing library designed for
              machine learning research and production. It focuses on
              functional purity to enable powerful program transformations,
              which are critical for scaling LLMs on TPUs and GPUs.
            </p>
            <ul className="list-disc space-y-4 pl-5 mt-4">
              <li>
                <strong>JIT (jax.jit):</strong> Just-In-Time compilation. Takes
                your Python function and compiles it into highly optimized,
                device-specific XLA code, drastically improving runtime speed.
              </li>
              <li>
                <strong>Vectorization (jax.vmap):</strong> Automatically
                batches operations. This is essential in a Transformer, for
                instance, applying the Feed-Forward Network to all tokens in a
                sequence simultaneously.
              </li>
              <li>
                <strong>Parallelism (jax.pmap / SPMD):</strong> Enables
                efficient sharding of models and data across multiple
                accelerators, allowing for the training of billion-parameter
                models.
              </li>
            </ul>
          </Section>

          <Section title="2. The Transformer Encoder Block (The Core)">
            <p>
              The Transformer architecture abandons recurrent neural networks
              (RNNs) entirely, relying only on self-attention and feed-forward
              layers.
            </p>
            <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
              <Card>
                <CardHeader className='pb-2'>
                  <CardTitle className='text-base'>Embedding</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Converts discrete tokens into dense vectors.
                  </CardDescription>
                </CardContent>
              </Card>
               <Card>
                <CardHeader className='pb-2'>
                  <CardTitle className='text-base'>Positional Encoding</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Injects sequence order information.
                  </CardDescription>
                </CardContent>
              </Card>
               <Card>
                <CardHeader className='pb-2'>
                  <CardTitle className='text-base'>Multi-Head Attention</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Weighs the importance of all other tokens.
                  </CardDescription>
                </CardContent>
              </Card>
               <Card>
                <CardHeader className='pb-2'>
                  <CardTitle className='text-base'>Position-wise FFN</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Refines each token's contextual representation.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
             <p>
              The two main challenges optimized by the AI builder are the choices for $d_{model}$ (Embedding Dimension) and $N_{heads}$ (Number of Heads). These must be balanced for task complexity and $d_k$ (head dimension) to ensure efficient sharding on a TPU.
            </p>
            <p className="mt-4">
              The Multi-Head Attention formula is:
            </p>
            <CodeBlock>
              {'Attention(Q, K, V) = softmax( (Q * K^T) / sqrt(d_k) ) * V'}
            </CodeBlock>
          </Section>

        </article>
      </main>
    </div>
  );
}
