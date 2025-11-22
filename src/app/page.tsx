import { Header } from '@/components/header';
import { JaxCodeGenerator } from '@/components/jax-code-generator';
import { LLMConfigurator } from '@/components/llm-configurator';
import { TransformerArchitecture } from '@/components/transformer-architecture';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { BookOpenCheck } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background dark:bg-slate-950">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mb-6">
          <Link
            href="/resources/app-walkthrough"
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'w-full md:w-auto'
            )}
          >
            <BookOpenCheck className="mr-2 h-4 w-4" />
            New to JAXformer? Start here.
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2 flex flex-col gap-6 lg:gap-8">
            <JaxCodeGenerator />
            <TransformerArchitecture />
          </div>
          <div className="lg:col-span-1 flex flex-col gap-6 lg:gap-8">
            <LLMConfigurator />
            <Card>
              <CardHeader>
                <CardTitle>Test Prompt</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Enter your prompt here..."
                  className="min-h-[120px] font-body"
                />
                <Textarea
                  placeholder="Generated text will appear here..."
                  readOnly
                  className="min-h-[200px] bg-muted font-body"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
