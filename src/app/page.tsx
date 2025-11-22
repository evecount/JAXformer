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

function StageCard({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <Card className="border-dashed bg-muted">
      <CardHeader className="flex flex-row items-center gap-4">
        <div className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center bg-muted-foreground/10">
          <Icon className="w-6 h-6 text-muted-foreground" />
        </div>
        <div>
          <CardTitle className="text-lg">Coming Soon</CardTitle>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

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
              <CardTitle>Stage 0: Define Goal & Data</CardTitle>
              <CardDescription>
                This is the most critical stage. It's about defining the core
                business problem your agent will solve and outlining the
                necessary data it needs to succeed.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <StageCard icon={Target}>
                <CardDescription>
                  The Data Forge will allow you to connect to various data
                  sources like databases and object storage, and define the
                  specific problem your agent needs to address. The system will
                  act as a consultant, helping you craft the perfect
                  specification.
                </CardDescription>
                <p className="text-xs font-mono text-muted-foreground mt-4">
                  [Connect to `PostgreSQL` database: `prod_db`]
                  <br />
                  [Set Goal: "Analyze customer sentiment from `reviews` table"]
                </p>
              </StageCard>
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
