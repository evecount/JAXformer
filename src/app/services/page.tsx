import { Header } from '@/components/header';

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background dark:bg-slate-950">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold tracking-tight">Our Services</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide a suite of services to accelerate your JAX-based LLM
            development, from initial design to deployment and scaling.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
              <h3 className="text-2xl font-semibold">Pay-As-You-Go Compute</h3>
              <p className="mt-3 text-muted-foreground">
                Access powerful TPU/GPU resources for training and fine-tuning.
                Only pay for what you use with our flexible compute credit
                system.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
              <h3 className="text-2xl font-semibold">Inference API Hosting</h3>
              <p className="mt-3 text-muted-foreground">
                Deploy your trained models instantly with our managed inference
                API. We handle the infrastructure, so you can focus on your
                application.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
              <h3 className="text-2xl font-semibold">Enterprise Workspaces</h3>
              <p className="mt-3 text-muted-foreground">
                Secure, private environments for your team with SSO, dedicated
                compute, and advanced collaboration features.
              </p>d
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
