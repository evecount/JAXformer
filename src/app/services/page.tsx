
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Package, GraduationCap, Zap, Sparkles } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const PricingCard = ({
  title,
  description,
  price,
  period,
  features,
  isPopular = false,
}: {
  title: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
}) => (
  <Card
    className={`flex flex-col shadow-lg transition-transform duration-300 hover:scale-105 ${
      isPopular ? 'border-primary ring-2 ring-primary' : ''
    }`}
  >
    <CardHeader className="relative">
      {isPopular && (
        <Badge className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
          Popular
        </Badge>
      )}
      <CardTitle className="text-2xl">{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="flex-grow space-y-6">
      <div>
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-muted-foreground">{period}</span>
      </div>
      <ul className="space-y-3">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
            <span className="text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>
    </CardContent>
    <div className="p-6 pt-0 mt-auto">
      <Button className="w-full" variant={isPopular ? 'default' : 'outline'}>
        Get Started
      </Button>
    </div>
  </Card>
);

const OneTimePurchaseCard = ({
  title,
  description,
  price,
  icon: Icon,
}: {
  title:string;
  description:string;
  price:string;
  icon: React.ElementType
}) => (
    <Card className="flex flex-col shadow-lg transition-transform duration-300 hover:scale-105">
        <CardHeader>
        <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-primary/10">
                <Icon className="w-8 h-8 text-primary" />
            </div>
            <div>
                <CardTitle className="text-xl">{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </div>
        </div>
        </CardHeader>
        <CardFooter className="flex items-center justify-between mt-auto bg-muted/50 p-4">
            <p className="text-2xl font-bold">{price}</p>
            <Button>
                <Package className="mr-2 h-4 w-4" />
                Purchase
            </Button>
        </CardFooter>
    </Card>
)

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full bg-background dark:bg-slate-950">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Find Your Path on the Pipeline
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete ecosystem for the high-performance machine learning
              community. Explore our services designed for individuals, teams,
              and enterprises.
            </p>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-center mb-8">
              Subscription Tiers
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <PricingCard
                title="The Forger"
                description="For the individual creator and enthusiast."
                price="$29"
                period="/month"
                features={[
                  'Secure User Workspaces',
                  'Visual Model Builder',
                  'Access to Community Templates',
                  '50 Compute Credits/Month',
                ]}
              />
              <PricingCard
                title="The Alchemist"
                description="For the professional developer and small teams."
                price="$99"
                period="/month"
                isPopular={true}
                features={[
                  'All features from The Forger',
                  'Team Collaboration Tools',
                  'Advanced Model Analytics',
                  'Priority Access to New Architectures',
                  '250 Compute Credits/Month',
                ]}
              />
              <PricingCard
                title="The Architect"
                description="For enterprises requiring scale and support."
                price="Custom"
                period=""
                features={[
                  'All features from The Alchemist',
                  'Private Cloud or On-Prem Deployment',
                  'Single Sign-On (SSO) Integration',
                  'Dedicated Support & Expert Workshops',
                  'Custom Compute Credit Allocation',
                ]}
              />
            </div>
          </div>

          <Separator className="my-16" />

           <div className="mb-16">
             <h2 className="text-3xl font-bold tracking-tight text-center mb-8">
              One-Time Credit Packs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center mb-8">
              Just need to run a single job or test a new tool? Purchase a one-time credit pack.
            </p>
            <div className="grid gap-8 md:grid-cols-2 max-w-2xl mx-auto">
               <OneTimePurchaseCard
                    title="Compute Credit Pack"
                    description="A bundle of 100 credits for pay-as-you-go access to JAX training and tool execution."
                    price="$19"
                    icon={Zap}
                />
                 <OneTimePurchaseCard
                    title="Top-up Pack"
                    description="A larger bundle of 500 credits for more intensive, on-demand compute tasks."
                    price="$79"
                    icon={Sparkles}
                />
            </div>
          </div>


          <Separator className="my-16" />

          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-center mb-8">
              Workshops & Blueprints
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center mb-8">
              One-time purchases for focused, high-value educational content and practical code.
            </p>
            <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2 max-w-4xl mx-auto">
              <OneTimePurchaseCard
                title="JAXforge Builder Workshop"
                description="A comprehensive module on building a production-ready Transformer architecture from scratch with JAX."
                price="$99"
                icon={GraduationCap}
              />
              <OneTimePurchaseCard
                title="Agent Tool Forge Blueprint"
                description="Blueprint and runnable code for creating intelligent, secure LLM Agents with function calling and security."
                price="$79"
                icon={GraduationCap}
              />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
