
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
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Innovation</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Precision Engineering, Not Mass Production
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Using a pre-built library is like buying a family sedan. Building from scratch with JAX is like engineering a Porsche GT3: you gain the control to innovate and optimize for peak performance on a specific track.
            </p>
          </div>

          <Separator className="my-8" />

          <Section title="Swap Components, Find Your Edge">
            <p>
              A from-scratch implementation makes it easy to experiment with the latest architectural advancements. You can swap out components to test their impact on performance and accuracy, just like a race team testing new parts.
            </p>
            <ul className="list-inside list-disc space-y-2 mt-4 text-muted-foreground">
                <li className="flex items-start"><Check className="w-5 h-5 mr-2 mt-1 text-green-500" /><span>Replace standard Positional Encoding with Rotary Positional Embeddings (RoPE) for better long-sequence handling.</span></li>
                <li className="flex items-start"><Check className="w-5 h-5 mr-2 mt-1 text-green-500" /><span>Swap the FFN's GELU activation function for the more modern SwiGLU to improve efficiency.</span></li>
                <li className="flex items-start"><Check className="w-5 h-5 mr-2 mt-1 text-green-500" /><span>Experiment with different normalization layers like RMSNorm instead of LayerNorm to reduce computational overhead.</span></li>
            </ul>
          </Section>

          <Section title="Fine-Tuning for the Hardware Track">
            <p>
              As the AI Builder module in our app demonstrates, choosing hyperparameters like `d_model` and `n_heads` is a deeply technical decision. But true performance comes from tuning your model to the metal.
            </p>
            <Card className="mt-4 bg-muted/30">
                <CardHeader>
                    <CardTitle className="text-lg">Hardware-Specific Optimization</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">By building the model yourself, you learn *why* certain choices are better for specific hardware. Choosing a head dimension (`d_k`) that is a multiple of 64 or 128 leads to faster memory access and more efficient computation on TPUs. This is the equivalent of adjusting your car's suspension for a specific racetrack—it's a level of control that's critical for production-grade performance and something you can't get from an off-the-lot model.</p>
                </CardContent>
            </Card>
          </Section>
        </article>
      </main>
    </div>
  );
}
