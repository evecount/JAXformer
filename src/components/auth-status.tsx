'use client';

import { useAuth, useUser } from '@/firebase';
import { Button } from './ui/button';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { Avatar, AvatarFallback } from './ui/avatar';
import { LogIn, User as UserIcon } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

export function AuthStatus() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleSignIn = () => {
    initiateAnonymousSignIn(auth);
  };

  if (isUserLoading) {
    return <Skeleton className="h-8 w-24" />;
  }

  if (!user) {
    return (
      <Button variant="outline" onClick={handleSignIn}>
        <LogIn className="mr-2 h-4 w-4" />
        Sign In
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Avatar className="h-8 w-8">
        <AvatarFallback>
          <UserIcon className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
      <span className="text-sm text-muted-foreground">
        {user.isAnonymous ? 'Anonymous' : user.email}
      </span>
    </div>
  );
}
