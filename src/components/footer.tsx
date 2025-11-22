
import Link from 'next/link';
import { Icons } from './icons';

const resources = [
  { href: '/resources/why-the-pipeline', title: 'The "Why" Behind the Pipeline' },
  { href: '/resources/app-walkthrough', title: 'App Walkthrough' },
  { href: '/resources/jax-concepts', title: 'JAX & Transformer Concepts' },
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
]

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto py-8 px-4 md:py-12 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-4 col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Icons.jax className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl">
                JAXformer
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Build, train, and deploy high-performance JAX models from scratch.
            </p>
          </div>

          <div>
            <h3 className="font-semibold tracking-tight mb-4">Platform</h3>
            <ul className="space-y-2">
              {mainLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold tracking-tight mb-4">Knowledge Hub</h3>
            <ul className="space-y-2">
              {resources.slice(0, 5).map((link) => (
                 <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
               <li>
                  <Link href="/resources" className="text-sm text-primary hover:underline">
                    View all...
                  </Link>
                </li>
            </ul>
          </div>

           <div>
            <h3 className="font-semibold tracking-tight mb-4">Community</h3>
            <ul className="space-y-2">
               <li>
                  <Link href="/resources/template-marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Become a Contributor
                  </Link>
                </li>
            </ul>
          </div>

        </div>
        <div className="mt-8 border-t pt-4 text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} JAXformer. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
