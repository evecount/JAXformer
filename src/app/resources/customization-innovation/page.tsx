import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Check } from 'lucide-react';


const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
    {children}
  </section>
);

export default function CustomizationInnovationPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Innovation</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Customization and Innovation
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              When you build from scratch, you gain the control to innovate beyond standard models and optimize for your specific needs.
            </p>
          </div>

          <Separator className="my-8" />

          <Section title="Testing New Components">
            <p>
              A from-scratch implementation makes it easy to experiment with the latest architectural advancements. You can swap out components to test their impact on performance and accuracy.
            </p>
            <ul className="list-inside list-disc space-y-2 mt-4 text-muted-foreground">
                <li className="flex items-start"><Check className="w-5 h-5 mr-2 mt-1 text-green-500" /><span>Replace standard Positional Encoding with Rotary Positional Embeddings (RoPE).</span></li>
                <li className="flex items-start"><Check className="w-5 h-5 mr-2 mt-1 text-green-500" /><span>Swap the FFN's GELU activation function for the more modern SwiGLU.</span></li>
                <li className="flex items-start"><Check className="w-5 h-5 mr-2 mt-1 text-green-500" /><span>Experiment with different normalization layers like RMSNorm instead of LayerNorm.</span></li>
            </ul>
          </Section>

          <Section title="Fine-Tuning for Hardware">
            <p>
              As the AI Builder module in our app demonstrates, choosing hyperparameters like `d_model` (the model dimension) and `n_heads` (number of attention heads) is a deeply technical decision with significant performance implications.
            </p>
            <Card className="mt-4 bg-muted/30">
                <CardHeader>
                    <CardTitle className="text-lg">Hardware-Specific Optimization</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">By building the model yourself, you learn *why* certain choices are better for specific hardware. For example, choosing a head dimension (`d_k`) that is a power of 2 (like 64 or 128) leads to faster memory access and more efficient sharding on TPUs. This level of control is critical for production-grade performance.</p>
                </CardContent>
            </Card>
          </Section>
        </article>
      </main>
    </div>
  );
}
