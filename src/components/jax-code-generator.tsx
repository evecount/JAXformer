"use client";

import { generateJaxCode } from "@/ai/flows/generate-jax-code";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CodeBlock } from "./code-block";

const formSchema = z.object({
  taskDescription: z
    .string()
    .min(10, { message: "Please enter at least 10 characters." }),
});

type FormValues = z.infer<typeof formSchema>;

export function JaxCodeGenerator() {
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      taskDescription: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setGeneratedCode(null);
    try {
      const result = await generateJaxCode(values);
      setGeneratedCode(result.jaxCode);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error Generating Code",
        description: "There was an issue generating the JAX code. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="shadow-lg">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>JAX/FLAX Code Generation</CardTitle>
            <CardDescription>
              Describe the transformer component you want to build, and the AI
              will generate the JAX/FLAX code for it.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="taskDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'A multi-head attention layer with dropout for a transformer encoder block.'"
                      className="min-h-[100px] resize-y font-body"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              {isLoading ? "Generating..." : "Generate Code"}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {(isLoading || generatedCode) && (
        <div className="p-6 pt-0">
          {isLoading ? (
            <div className="space-y-4">
               <div className="flex items-center justify-between px-4 py-2 border-b rounded-t-lg border-slate-700 bg-slate-900">
                <span className="text-xs font-semibold text-slate-400">
                  Generated Code
                </span>
              </div>
              <div className="p-4 space-y-2 rounded-b-lg bg-slate-900">
                <Skeleton className="h-4 w-full bg-slate-700" />
                <Skeleton className="h-4 w-full bg-slate-700" />
                <Skeleton className="h-4 w-3/4 bg-slate-700" />
                <Skeleton className="h-4 w-full bg-slate-700" />
                <Skeleton className="h-4 w-5/6 bg-slate-700" />
              </div>
            </div>
          ) : generatedCode ? (
            <CodeBlock code={generatedCode} />
          ) : null}
        </div>
      )}
    </Card>
  );
}
