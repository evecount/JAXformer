
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
    {children}
  </section>
);

export default function JaxPerformancePage() {
  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Performance</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              JAX: The High-Performance Engine
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Think of it this way: if a standard ML library is a reliable family car, JAX is the engine for a track-focused supercar. It's built for one thing: maximum performance at scale.
            </p>
          </div>

          <Separator className="my-8" />

          <Section title="TPU Optimization">
            <p>
              JAX and its compiler, XLA, are natively optimized for Google's Tensor Processing Units (TPUs). LLMs are extremely matrix-intensive, and JAX ensures these operations run at near-theoretical speed, which is crucial for training large models efficiently.
            </p>
          </Section>

          <Section title="Functional Purity & Program Transformations">
            <p>
              JAX enforces pure functions (functions without side effects). This predictable structure allows for a set of powerful program transformations that are key to its performance.
            </p>
            <div className="mt-6 space-y-4">
                <Card>
                    <CardHeader>
                        <CardTitle>JIT (Just-In-Time Compilation)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Compiles your Python/JAX code into highly efficient, device-specific machine code. This is what the `Run Forward Pass (JAX.jit)` button in the main application simulates.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>vmap (Vectorization)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Automatically parallelizes an operation across an array axis. For example, it allows you to apply the Feed-Forward Network to every token in a batch simultaneously, rather than one by one.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>pmap (Parallel Map) / SPMD</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">The key to multi-accelerator training. It handles model sharding and data parallelism across multiple devices (GPUs or TPUs), which is essential for scaling a massive Transformer.</p>
                    </CardContent>
                </Card>
            </div>
          </Section>
        </article>
      </main>
    </div>
  );
}
