'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/firebase';
import { initiateEmailSignIn, initiateGoogleSignIn } from '@/firebase/non-blocking-login';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/header';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { Icons } from '@/components/icons';

const formSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

export default function LoginPage() {
  const auth = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!auth) return;
    initiateEmailSignIn(auth, values.email, values.password);
    // Non-blocking, so we'll redirect on auth state change via a listener if needed,
    // but for now, let's assume a listener in a layout component handles it.
    toast({
        title: 'Signing In...',
        description: "You will be redirected shortly.",
    });
    router.push('/pipeline');
  }

  async function handleGoogleSignIn() {
    if (!auth) return;
    initiateGoogleSignIn(auth);
    toast({
        title: 'Signing In with Google...',
        description: "Please follow the prompts. You will be redirected shortly.",
    });
    router.push('/pipeline');
  }

  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Welcome Back</CardTitle>
                    <CardDescription>Sign in to your JAXforge account.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
                        <Icons.google className="mr-2 h-4 w-4" />
                        Sign in with Google
                    </Button>

                    <Separator className="my-4" />

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                <Input placeholder="m@example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Password</FormLabel>
                                <FormControl>
                                <Input type="password" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? 'Signing In...' : 'Sign In with Email'}
                        </Button>
                        </form>
                    </Form>
                     <p className="mt-4 text-center text-sm text-muted-foreground">
                        Don't have an account?{' '}
                        <Link href="/register" className="underline">
                            Register
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </main>
    </div>
  );
}
