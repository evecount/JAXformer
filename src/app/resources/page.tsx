
import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { placeholderImages } from '@/lib/placeholder-images';

const articles = [
  {
    title: 'The "Why" Behind the Forge Pipeline',
    description: "Understand the strategic purpose of each stage, from defining a goal to deploying a complete agent.",
    href: '/resources/why-the-pipeline',
    image: placeholderImages.find((p) => p.id === 'pipeline-thumb'),
  },
  {
    title: 'App Walkthrough',
    description: 'Learn how to use the core features of the JAXforge application, from code generation to configuration management.',
    href: '/resources/app-walkthrough',
    image: placeholderImages.find((p) => p.id === 'app-walkthrough-thumb'),
  },
  {
    title: 'What is an AI Agent?',
    description: 'A foundational guide to AI agents, their core components, and the main types you can build.',
    href: '/resources/what-is-an-agent',
    image: placeholderImages.find((p) => p.id === 'what-is-an-agent-thumb'),
  },
   {
    title: 'The Unifying Principle: Core Pillars',
    description: 'The philosophical foundation of the JAXforge, explaining our approach to building intelligent systems.',
    href: '/resources/core-pillars',
    image: placeholderImages.find((p) => p.id === 'compendium-thumb'),
  },
  {
    title: 'JAX and Transformer LLM: Core Concepts',
    description:
      'Understand the key ideas behind JAX/FLAX and the Transformer architecture.',
    href: '/resources/jax-concepts',
    image: placeholderImages.find((p) => p.id === 'jax-concepts-thumb'),
  },
  {
    title: 'The Compendium: Standard ML Concepts',
    description: 'A Rosetta Stone that translates our pipeline language into standard machine learning and DevOps terminology.',
    href: '/resources/compendium',
    image: placeholderImages.find((p) => p.id === 'compendium-thumb'),
  },
  {
    title: 'JAX for Performance & Scale',
    description:
      "Discover why JAX is the go-to library for high-performance ML, from JIT compilation to massive-scale parallelism.",
    href: '/resources/jax-performance',
    image: placeholderImages.find((p) => p.id === 'jax-performance-thumb'),
  },
  {
    title: 'Deep Architectural Understanding',
    description:
      "Go beyond high-level libraries. Learn the Transformer's internal mechanics by building it from scratch.",
    href: '/resources/architectural-understanding',
    image: placeholderImages.find((p) => p.id === 'architectural-understanding-thumb'),
  },
  {
    title: 'Customization and Innovation',
    description:
      'Gain the control to innovate by swapping components and fine-tuning your architecture for specific hardware.',
    href: '/resources/customization-innovation',
    image: placeholderImages.find((p) => p.id === 'customization-innovation-thumb'),
  },
   {
    title: 'From Concept to API: Deploying Your JAX Model',
    description: "Bridge the gap between building a model and using it in a real-world application with our inference API hosting.",
    href: '/resources/deploying-jax-model',
    image: placeholderImages.find((p) => p.id === 'deploy-model-thumb'),
  },
  {
    title: 'The Template Marketplace: Monetize Your Expertise',
    description: "Learn how to contribute to the community and earn revenue by sharing your optimized JAX code templates.",
    href: '/resources/template-marketplace',
    image: placeholderImages.find((p) => p.id === 'marketplace-thumb'),
  },
  {
    title: 'Case Study: Optimizing a Transformer for a Niche Task',
    description: 'A practical, step-by-step example of using JAXforge to build and fine-tune a model for a specialized problem.',
    href: '/resources/case-study-optimization',
    image: placeholderImages.find((p) => p.id === 'case-study-thumb'),
  },
];

export default function ResourcesPage() {
  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Knowledge Hub
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Your central resource for JAX/FLAX knowledge, from beginner
              tutorials to advanced optimization techniques.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Card
                key={article.title}
                className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                <Link href={article.href} className="flex flex-col h-full">
                  <div className="relative h-48 w-full">
                    {article.image && (
                      <Image
                        src={article.image.imageUrl}
                        alt={article.description}
                        fill
                        className="object-cover"
                        data-ai-hint={article.image.imageHint}
                      />
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle>{article.title}</CardTitle>
                    <CardDescription>{article.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto flex justify-end">
                    <div className="flex items-center text-sm font-semibold text-primary">
                      Read more <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
