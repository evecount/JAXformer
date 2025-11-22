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
import { Skeleton } from '@/components/ui/skeleton';

// Mocked data for templates
const mockTemplates = [
    {
        id: 'moe-template',
        name: 'Mixture-of-Experts (MoE) JAX Template',
        creatorId: 'JAXformer Labs',
        description: 'A highly optimized implementation of a Mixture-of-Experts layer in JAX/FLAX, perfect for scaling model capacity efficiently. Increase parameters without a proportional compute increase.',
        price: 99,
        timeSaved: '40+ hours',
        jaxCode: `from flax import linen as nn
# ... (Example implementation of MoE layer) ...`
    },
    {
        id: 'rope-template',
        name: 'RoPE Positional Encoding Module',
        creatorId: 'Community Contributor',
        description: 'Replace standard positional encodings with Rotary Positional Embeddings (RoPE) for better performance on long sequences. The new standard in many leading LLMs.',
        price: 29,
        timeSaved: '10+ hours',
        jaxCode: `def apply_rotary_pos_emb(x, freqs):
# ... (Example implementation of RoPE) ...`
    },
    {
        id: 'tpu-attention-template',
        name: 'TPU-Optimized Attention & SwiGLU FFN',
        creatorId: 'Performance Gurus',
        description: 'A custom multi-head attention and SwiGLU FFN block designed for maximum throughput on Google TPUs. A drop-in replacement for faster and more accurate model computation.',
        price: 49,
        timeSaved: '20+ hours',
        jaxCode: `class OptimizedAttention(nn.Module):
# ... (Example implementation of TPU-optimized attention) ...`
    }
];

function TemplateCard({ template }: { template: (typeof mockTemplates)[0] }) {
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

export default function MarketplacePage() {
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
            {mockTemplates.map((template) => (
                <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
