'use client';

import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, ShoppingCart, Code } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { Template } from '@/services/template-service';
import { collection } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

function TemplateCard({ template }: { template: Template }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{template.name}</CardTitle>
              {template.timeSaved && (
                 <Badge
                    variant="secondary"
                    className="flex items-center gap-1.5"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <div>
                      <div className="text-xs -mb-1">Est. Time Saved</div>
                      <div>{template.timeSaved}</div>
                    </div>
                  </Badge>
              )}
            </div>
            <CardDescription>by {template.creatorId}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">
              {template.description}
            </p>
          </CardContent>
          <CardFooter className="flex items-center justify-between mt-auto bg-muted/50 p-4">
            <p className="text-2xl font-bold">${template.price}</p>
            <Button>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
          </CardFooter>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Code className="w-6 h-6" /> {template.name}
          </DialogTitle>
          <DialogDescription>by {template.creatorId}</DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-sm text-muted-foreground">{template.description}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Installation</h3>
            <pre className="code-block">
              <code>{`# Add this to your dependencies\n'${template.name.toLowerCase().replace(/\s/g, '-')}'`}</code>
            </pre>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Example Usage</h3>
            <pre className="code-block">
              <code>{template.jaxCode}</code>
            </pre>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function TemplateSkeleton() {
    return (
        <Card className="flex flex-col overflow-hidden shadow-lg">
            <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/4 mt-2" />
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
            </CardContent>
            <CardFooter className="flex items-center justify-between mt-auto bg-muted/50 p-4">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-10 w-32" />
            </CardFooter>
        </Card>
    )
}

export default function MarketplacePage() {
  const firestore = useFirestore();
  const templatesQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'templates') : null),
    [firestore]
  );
  const { data: templates, isLoading } = useCollection<Template>(templatesQuery);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Template Marketplace
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Accelerate your development with battle-tested JAX/FLAX code
              templates from the community.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {isLoading ? (
                <>
                    <TemplateSkeleton />
                    <TemplateSkeleton />
                    <TemplateSkeleton />
                </>
            ) : (
                 templates?.map((template) => (
                    <TemplateCard key={template.id} template={template} />
                ))
            )}
            {
                !isLoading && templates?.length === 0 && (
                    <p className="text-center text-muted-foreground col-span-3">No templates available yet. Be the first to contribute!</p>
                )
            }
          </div>
        </div>
      </main>
    </div>
  );
}
