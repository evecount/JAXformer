import { AuthStatus } from "./auth-status";
import { Icons } from "./icons";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="flex items-center space-x-2">
          <Icons.jax className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl font-headline text-foreground">
            JAXformer
          </span>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <AuthStatus />
        </div>
      </div>
    </header>
  );
}
