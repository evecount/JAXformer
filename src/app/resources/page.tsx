import { Header } from '@/components/header';

export default function ResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background dark:bg-slate-950">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold tracking-tight">Resources</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Your hub for JAX/FLAX knowledge, from beginner tutorials to advanced
            optimization techniques.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
              <h3 className="text-2xl font-semibold">
                JAX/LLM Certification
              </h3>
              <p className="mt-3 text-muted-foreground">
                Validate your skills with our industry-recognized certification
                program. Master the art of high-performance model building.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
              <h3 className="text-2xl font-semibold">
                Premium Template Marketplace
              </h3>
              <p className="mt-3 text-muted-foreground">
                Browse and purchase production-ready JAX code templates for
                complex architectures like Mixture-of-Experts, built by the
                community.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
