'use client';

import { useAuth, useUser } from '@/firebase';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import Link from 'next/link';
import { signOutUser } from '@/firebase/non-blocking-login';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function AuthStatus() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleSignOut = () => {
    if (!auth) return;
    signOutUser(auth);
    toast({
      title: 'Signed Out',
      description: 'You have been successfully signed out.',
    });
    router.push('/');
  };

  if (isUserLoading) {
    return <Skeleton className="h-8 w-24" />;
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Button variant="ghost" asChild>
          <Link href="/login">
            <LogIn className="mr-2 h-4 w-4" />
            Login
          </Link>
        </Button>
        <Button asChild>
          <Link href="/register">Register</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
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
       <Button variant="ghost" size="sm" onClick={handleSignOut}>
        <LogOut className="mr-2 h-4 w-4" />
        Log Out
      </Button>
    </div>
  );
}
