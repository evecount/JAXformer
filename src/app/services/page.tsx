import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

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

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <PricingCard
              title="The Forger"
              description="For the individual creator and enthusiast."
              price="$29"
              period="/month"
              features={[
                'Secure User Workspaces',
                'Visual Model Builder',
                'Dataset Management',
                'Access to Community Templates',
                'Pay-As-You-Go Compute Credits',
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
                'Higher Compute Credit Rate',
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
                'Inference API Hosting & Audits',
              ]}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
