import Link from 'next/link';
import { AuthStatus } from './auth-status';
import { Icons } from './icons';
import { cn } from '@/lib/utils';
import { buttonVariants } from './ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="flex items-center space-x-2">
            <Icons.jax className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl font-headline text-foreground">
              JAXforge
            </span>
          </Link>
        </div>
        <nav className="flex items-center gap-4 text-sm lg:gap-6">
          <Link
            href="/pipeline"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Pipeline
          </Link>
          <Link
            href="/services"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Services
          </Link>
          <Link
            href="/resources"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Resources
          </Link>
          <Link
            href="/marketplace"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Marketplace
          </Link>
          <Link
            href="/about"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            About
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <AuthStatus />
        </div>
      </div>
    </header>
  );
}
