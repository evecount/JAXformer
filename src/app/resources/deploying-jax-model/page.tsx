
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Rocket, Server, Workflow } from 'lucide-react';

export default function DeployingJaxModelPage() {
  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Deployment</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              From Concept to API: Deploying Your JAX Model
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Bridge the gap between building a model in JAXforge and using it in a real-world application. This guide demystifies deployment.
            </p>
          </div>

          <Separator className="my-8" />

          <section className="mb-8">
            <h2 className="text-2xl font-semibold tracking-tight mb-4">The Deployment Challenge</h2>
            <p>
              You've generated the code, tweaked the hyperparameters, and understand the architecture. Now what? Getting a trained model from your development environment to a production-ready, scalable API can be a complex process involving infrastructure provisioning, dependency management, and performance monitoring.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold tracking-tight mb-4">JAXforge's Simplified Workflow</h2>
            <p>
              Our platform is designed to make this last step as seamless as the first. We handle the heavy lifting so you can focus on what matters: your model's logic.
            </p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><Workflow className="w-6 h-6 text-primary" /> One-Click Deployment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Once your model is trained, deploy it directly from your workspace. We automatically containerize your model, handle dependencies, and provision the necessary compute resources.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                     <CardTitle className="flex items-center gap-2 text-lg"><Server className="w-6 h-6 text-accent" /> Scalable Inference API</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Your deployed model is exposed via a secure, high-performance REST API. We manage autoscaling to handle traffic spikes, ensuring your application remains responsive and available.</p>
                </CardContent>
              </Card>
            </div>
          </section>
           <section className="mb-8">
            <h2 className="text-2xl font-semibold tracking-tight mb-4">The Path to Production</h2>
            <Card className="bg-muted/30">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl"><Rocket className="w-8 h-8 text-chart-3" />Your Journey with JAXforge</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                    <p>1. <span className="font-semibold">Build & Train:</span> Use the JAXforge UI to generate and refine your model architecture.</p>
                    <p>2. <span className="font-semibold">Save & Version:</span> Store your model configurations and training artifacts securely in your workspace.</p>
                    <p>3. <span className="font-semibold">Deploy:</span> With a single click, push your trained model to our managed inference service.</p>
                    <p>4. <span className="font-semibold">Integrate:</span> Use the provided API key to call your model from any application, website, or service.</p>
                </CardContent>
            </Card>
           </section>
        </article>
      </main>
    </div>
  );
}
