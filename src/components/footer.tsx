
import Link from 'next/link';
import { Icons } from './icons';

const resources = [
  { href: '/resources/why-the-pipeline', title: 'The "Why" Behind the Pipeline' },
  { href: '/resources/app-walkthrough', title: 'App Walkthrough' },
  { href: '/resources/what-is-an-agent', title: 'What is an AI Agent?' },
  { href: '/resources/core-pillars', title: 'Core Pillars' },
  { href: '/resources/jax-concepts', title: 'JAX & Transformer Concepts' },
  { href: '/resources/compendium', title: 'The Compendium' },
  { href: '/resources/jax-performance', title: 'JAX for Performance' },
  { href: '/resources/architectural-understanding', title: 'Architectural Understanding' },
  { href: '/resources/customization-innovation', title: 'Customization & Innovation' },
  { href: '/resources/deploying-jax-model', title: 'Deploying a JAX Model' },
  { href: '/resources/template-marketplace', title: 'Template Marketplace Guide' },
  { href: '/resources/case-study-optimization', title: 'Case Study: Optimization' },
];

const mainLinks = [
    { href: '/', title: 'Home' },
    { href: '/pipeline', title: 'Pipeline' },
    { href: '/services', title: 'Services' },
    { href: '/resources', title: 'Resources' },
    { href: '/marketplace', title: 'Marketplace' },
    { href: '/about', title: 'About' },
];

export function Footer() {
  return (
    <footer className="border-t py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
             <Link href="/" className="flex items-center space-x-2 mb-4">
                <Icons.jax className="h-8 w-8 text-primary" />
                <span className="font-bold text-2xl font-headline text-foreground">
                JAXforge
                </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              The ecosystem for building, training, and deploying high-performance, bespoke AI.
            </p>
          </div>
          
          <div className="md:ml-auto">
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {mainLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="col-span-2 md:col-span-2">
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 columns-1 sm:columns-2">
              {resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} JAXforge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

    
