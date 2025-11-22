'use client';

import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Target } from 'lucide-react';


export default function Home() {
  return (
    <div className="flex flex-col w-full bg-background dark:bg-slate-950">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              The Agent Forge Pipeline
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              Start here to define your agent's purpose. A complete workflow
              for creating bespoke AI, from raw concept to a deployable agent.
            </p>
          </div>

          <Card className="p-6">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg flex-shrink-0 flex items-center justify-center bg-primary/10">
                    <Target className="w-8 h-8 text-primary" />
                </div>
                <div>
                    <CardTitle>Stage 0: Define Goal & Data</CardTitle>
                    <CardDescription>
                        This is the most critical stage. It's about defining the core
                        business problem your agent will solve and outlining the
                        necessary data it needs to succeed.
                    </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border-dashed border rounded-lg p-6 text-center bg-muted/50">
                <p className="text-muted-foreground">
                    This is your mission briefing. Before forging the engine (JAX model) or the tools, you must define the objective. For example: "Analyze customer sentiment from our database" or "Summarize inbound support tickets."
                </p>
                <p className="text-xs font-mono text-muted-foreground mt-4">
                  [Set Goal: "Find qualified sales leads from public data sources"]
                </p>
              </div>
              <div className="mt-8 flex justify-center">
                <Button asChild size="lg">
                  <Link href="/pipeline">
                    Begin Forging in the Pipeline
                    <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
