
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Handshake, Lightbulb, Users } from 'lucide-react';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
    {children}
  </section>
);

export default function TemplateMarketplacePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Community</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              The Template Marketplace: Monetize Your Expertise
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              The JAXformer platform isn't just a tool—it's a community. Our marketplace is where you can share your knowledge, contribute to the ecosystem, and earn revenue.
            </p>
          </div>

          <Separator className="my-8" />

          <Section title="A Flywheel of Innovation">
            <p>
              The Template Marketplace is built on a simple idea: the collective knowledge of our community is our greatest asset. By allowing power users to contribute and sell their optimized JAX code templates, we create a virtuous cycle.
            </p>
             <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="text-center">
                <CardHeader><Users className="w-10 h-10 mx-auto text-primary" /></CardHeader>
                <CardContent><p className="font-semibold">Users Build</p></CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader><Lightbulb className="w-10 h-10 mx-auto text-accent" /></CardHeader>
                <CardContent><p className="font-semibold">Experts Optimize</p></CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader><Handshake className="w-10 h-10 mx-auto text-chart-3" /></CardHeader>
                <CardContent><p className="font-semibold">Everyone Benefits</p></CardContent>
              </Card>
            </div>
          </Section>

          <Section title="How to Become a Contributor">
            <p>
              Do you have a knack for performance optimization? Have you created a novel attention mechanism or a highly efficient data loading pipeline in JAX? Share it with the world.
            </p>
            <Card className="mt-6 bg-muted/30">
                <CardHeader>
                    <CardTitle>What Makes a Great Template?</CardTitle>
                    <CardDescription>We look for templates that are well-documented, reusable, and offer a clear advantage over standard implementations.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h4 className="font-semibold">1. Performance</h4>
                        <p className="text-muted-foreground">Templates that are optimized for specific hardware (e.g., TPU-v5e) or that implement more efficient algorithms.</p>
                    </div>
                     <div>
                        <h4 className="font-semibold">2. Novelty</h4>
                        <p className="text-muted-foreground">Implementations of cutting-edge research papers or novel architectural components like Mixture-of-Experts layers.</p>
                    </div>
                     <div>
                        <h4 className="font-semibold">3. Clarity</h4>
                        <p className="text-muted-foreground">Clean, well-commented code that is easy for others to understand and integrate into their own projects.</p>
                    </div>
                </CardContent>
            </Card>
          </Section>
        </article>
      </main>
    </div>
  );
}
