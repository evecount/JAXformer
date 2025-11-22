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
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, ShoppingCart, Code, PlusCircle, ArrowRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useUser, useCollection, useMemoFirebase, WithId } from '@/firebase';
import { saveTemplate, Template } from '@/services/template-service';
import React from 'react';
import { collection } from 'firebase/firestore';
import Link from 'next/link';

const mockTemplates: WithId<Template>[] = [
  {
    id: 'mock-1',
    name: 'TPU-Optimized Attention',
    description: 'A highly optimized multi-head attention implementation designed for maximum throughput on Google TPUs.',
    creatorId: 'JaxProf',
    price: 49,
    timeSaved: '15+ hours',
    jaxCode: `import jax.numpy as jnp\nfrom flax import linen as nn\n\nclass OptimizedAttention(nn.Module):\n    num_heads: int\n    head_dim: int\n\n    @nn.compact\n    def __call__(self, x):\n        # Fused QKV projection for efficiency\n        qkv = nn.Dense(features=self.num_heads * self.head_dim * 3)(x)\n        # ... more optimized JAX code ...\n        return qkv # Placeholder`,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'mock-2',
    name: 'Mixture-of-Experts (MoE) Layer',
    description: 'A sparse MoE layer for JAX/FLAX that allows for a massive increase in model parameters with a minimal increase in computational cost.',
    creatorId: 'ExpertCoder',
    price: 99,
    timeSaved: '40+ hours',
    jaxCode: `import jax\nfrom flax import linen as nn\n\nclass MoELayer(nn.Module):\n    num_experts: int\n    top_k: int\n\n    @nn.compact\n    def __call__(self, x):\n        # Gating network to select best experts\n        gate = nn.Dense(features=self.num_experts)(x)\n        # ... expert selection and routing logic ...\n        return x # Placeholder`,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'mock-3',
    name: 'RoPE (Rotary Positional Embeddings)',
    description: 'An implementation of Rotary Positional Embeddings (RoPE) to improve long-sequence performance without absolute positional encodings.',
    creatorId: 'PositionMaster',
    price: 29,
    timeSaved: '10+ hours',
    jaxCode: `import jax.numpy as jnp\n\ndef apply_rotary_embeddings(x, freqs):\n    # Apply rotary embeddings to query and key matrices\n    # ... implementation of RoPE ...\n    return x_rotated # Placeholder`,
    createdAt: new Date().toISOString(),
  },
];


function TemplateCard({ template }: { template: WithId<Template> }) {
  const useTemplateLink = `/pipeline?templateName=${encodeURIComponent(template.name)}&templateDescription=${encodeURIComponent(template.description)}&templateCode=${encodeURIComponent(template.jaxCode)}`;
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
                  className="flex items-center gap-1.5 text-xs"
                >
                  <Clock className="h-3.5 w-3.5" />
                  <div className="text-right">
                    <div className="-mb-1 font-normal">Est. Time Saved</div>
                    <div className="font-bold">{template.timeSaved}</div>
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
            <Button asChild>
              <Link href={useTemplateLink}>
                Use Template <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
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
            <p className="text-sm text-muted-foreground">
              {template.description}
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Installation</h3>
            <pre className="code-block">
              <code>{`# Add this to your dependencies\n'${template.name
                .toLowerCase()
                .replace(/\s/g, '-')}'`}</code>
            </pre>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Example Usage</h3>
            <pre className="code-block">
              <code>{template.jaxCode}</code>
            </pre>
          </div>
        </div>
        <DialogFooter>
            <Button asChild size="lg">
                 <Link href={useTemplateLink}>
                    Use Template in JAXforge <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const templateFormSchema = z.object({
  name: z.string().min(10, 'Name must be at least 10 characters long.'),
  description: z
    .string()
    .min(20, 'Description must be at least 20 characters long.'),
  jaxCode: z.string().min(20, 'JAX code must be at least 20 characters long.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
  timeSaved: z.string().optional(),
});

type TemplateFormValues = z.infer<typeof templateFormSchema>;

function ContributeTemplateDialog() {
  const [open, setOpen] = React.useState(false);
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<TemplateFormValues>({
    resolver: zodResolver(templateFormSchema),
    defaultValues: {
      name: '',
      description: '',
      jaxCode: '',
      price: 0,
      timeSaved: '',
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: TemplateFormValues) {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'You must be signed in to contribute a template.',
      });
      return;
    }
    if (!firestore) return;
    try {
      saveTemplate(firestore, user.uid, values);
      toast({
        title: 'Template Submitted!',
        description:
          'Thank you for your contribution. Your template is now in the marketplace.',
      });
      form.reset();
      setOpen(false);
    } catch (error) {
      console.error('Error saving template:', error);
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description:
          'There was an error submitting your template. Please try again.',
      });
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Contribute Template
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Contribute a JAX Template</DialogTitle>
          <DialogDescription>
            Share your expertise with the community. Fill out the form below to
            add your template to the marketplace.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Template Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., TPU-Optimized Attention"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe what your template does and why it's valuable."
                      className="resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="jaxCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>JAX/FLAX Code</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste your full JAX/FLAX code snippet here."
                      className="font-code min-h-[150px] resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price ($)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 49" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="timeSaved"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Est. Time Saved</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 20+ hours" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <Button
                type="submit"
                disabled={isSubmitting || !user}
                className="w-full sm:w-auto"
              >
                {isSubmitting
                  ? 'Submitting...'
                  : 'Submit to Marketplace'}
              </Button>
            </DialogFooter>
            {!user && !isUserLoading && (
              <p className="text-xs text-center text-destructive">
                Please sign in to contribute a template.
              </p>
            )}
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export default function MarketplacePage() {
  const firestore = useFirestore();
  const templatesQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'templates') : null),
    [firestore]
  );
  const { data: templates, isLoading, error } = useCollection<Template>(templatesQuery);

  const displayTemplates = (!isLoading && templates?.length === 0) ? mockTemplates : templates;


  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 gap-4">
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Template Marketplace
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
                Accelerate your development with battle-tested JAX/FLAX code
                templates from the community.
              </p>
            </div>
            <div className="flex-shrink-0 text-center md:text-right">
              <ContributeTemplateDialog />
            </div>
          </div>

          {isLoading && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(3)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/4" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Skeleton className="h-8 w-1/4" />
                    <Skeleton className="h-10 w-2/4" />
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
          
          {!isLoading && !templates?.length && !mockTemplates?.length && (
            <div className="text-center py-12">
              <Code className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold">No Templates Yet</h3>
              <p className="text-muted-foreground mt-2">Be the first to contribute to the marketplace!</p>
            </div>
          )}

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayTemplates?.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

    