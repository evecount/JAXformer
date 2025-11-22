
import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, ShoppingCart } from 'lucide-react';

const mockTemplates = [
  {
    id: '1',
    name: 'Mixture-of-Experts (MoE) JAX Template',
    description:
      'A highly optimized implementation of a Mixture-of-Experts layer in JAX/FLAX, perfect for scaling model capacity without a proportional increase in compute.',
    price: 49.99,
    creator: 'AI Gurus Inc.',
    timeSaved: '20+ hours',
  },
  {
    id: '2',
    name: 'RoPE Positional Encoding Module',
    description:
      'Replace standard positional encodings with Rotary Positional Embeddings (RoPE) for better performance on long sequences.',
    price: 19.99,
    creator: 'Scale AI',
    timeSaved: '8+ hours',
  },
  {
    id: '3',
    name: 'TPU-Optimized Attention',
    description:
      'A custom multi-head attention implementation designed for maximum throughput on Google TPUs. Includes flash attention-like optimizations.',
    price: 79.99,
    creator: 'JaxMasters',
    timeSaved: '40+ hours',
  },
  {
    id: '4',
    name: 'SwiGLU Feed-Forward Network',
    description:
      'An advanced Feed-Forward Network block using the SwiGLU activation function for improved performance over standard ReLU/GeLU.',
    price: 24.99,
    creator: 'DeepResearch',
    timeSaved: '12+ hours',
  },
];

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
              <Card
                key={template.id}
                className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{template.name}</CardTitle>
                    <Badge variant="secondary" className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      <div>
                        <div className="text-xs -mb-1">Est. Time Saved</div>
                        <div>{template.timeSaved}</div>
                      </div>
                    </Badge>
                  </div>
                  <CardDescription>by {template.creator}</CardDescription>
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
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
