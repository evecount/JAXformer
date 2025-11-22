import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check } from 'lucide-react';

const FeatureListItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-center gap-2">
    <Check className="h-4 w-4 text-green-500" />
    <span className="text-muted-foreground">{children}</span>
  </li>
);

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background dark:bg-slate-950">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Build, Train, and Deploy JAX Models
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete ecosystem for the high-performance machine learning
              community. Explore our services designed for individuals, teams,
              and enterprises.
            </p>
          </div>

          <div className="grid gap-8">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-3xl">
                    Core Platform Subscription
                  </CardTitle>
                  <Badge color="cyan">POPULAR</Badge>
                </div>
                <CardDescription>
                  Your personal, secure, and scalable environment for LLM
                  development.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="rounded-lg border bg-card/50 p-4 shadow-sm">
                    <h3 className="font-semibold">Secure User Workspaces</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Authorized sign-on and private workspaces to keep your
                      projects safe.
                    </p>
                  </div>
                  <div className="rounded-lg border bg-card/50 p-4 shadow-sm">
                    <h3 className="font-semibold">Intuitive Model Builder</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Visually construct and configure your transformer models
                      from the ground up.
                    </p>
                  </div>
                  <div className="rounded-lg border bg-card/50 p-4 shadow-sm">
                    <h3 className="font-semibold">Dataset Management</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Upload, store, and manage your private datasets for model
                      training.
                    </p>
                  </div>
                  <div className="rounded-lg border bg-card/50 p-4 shadow-sm">
                    <h3 className="font-semibold">Pre-Baked Model Access</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Get started quickly by using one of our foundational,
                      pre-trained models.
                    </p>
                  </div>
                  <div className="rounded-lg border bg-card/50 p-4 shadow-sm">
                    <h3 className="font-semibold">Model Sharing</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Share your creations with the community on a dedicated subdomain.
                    </p>
                  </div>
                  <div className="rounded-lg border bg-card/50 p-4 shadow-sm">
                    <h3 className="font-semibold">Pay-As-You-Go Compute</h3>
                     <p className="text-sm text-muted-foreground mt-2">
                      Access powerful TPU/GPU resources. Only pay for what you use.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-8 md:grid-cols-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Community & Training</CardTitle>
                  <CardDescription>
                    Engage with the community and accelerate your learning curve.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Hackathons & Live Events</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Compete, collaborate, and learn at our online and in-person events.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Commissioned Workshops</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Book our experts for private, tailored training sessions for your organization.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Online Learning Modules</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Access a library of tutorials and courses, from JAX fundamentals to advanced optimization.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Enterprise Solutions</CardTitle>
                  <CardDescription>
                    Scalable, secure solutions for professional teams.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Private Cloud Deployments</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Isolated environments with SSO, dedicated compute, and advanced security features.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Inference API Hosting</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      We handle the infrastructure, so you can focus on your application.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Expert Model Audits</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Commission our team to review and optimize your existing JAX/FLAX models for peak performance.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
