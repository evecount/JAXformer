
"use client";

import { generateJaxCode } from "@/ai/flows/generate-jax-code";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sparkles } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useSearchParams } from 'next/navigation';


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
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useFirestore, useUser } from "@/firebase";
import { saveCognitiveContext } from "@/services/cognitive-service";

const formSchema = z.object({
  taskType: z.string().min(1, { message: "Please select a task type." }),
  latency: z.enum(["low", "medium", "high"]),
  database: z.enum(["none", "firestore", "bigquery"]),
  taskDescription: z
    .string()
    .min(10, { message: "Please enter at least 10 characters." }),
});

type FormValues = z.infer<typeof formSchema>;

function JaxCodeGeneratorComponent() {
  const searchParams = useSearchParams();
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      taskType: "text-classification",
      latency: "medium",
      database: "none",
      taskDescription: "",
    },
  });

  useEffect(() => {
    const templateName = searchParams.get('templateName');
    const templateDescription = searchParams.get('templateDescription');
    const templateCode = searchParams.get('templateCode');

    if (templateName && templateDescription && templateCode) {
      form.setValue('taskDescription', `Based on the template: "${templateName}". \n\n${templateDescription}`);
      setGeneratedCode(templateCode);
    }
  }, [searchParams, form]);


  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setGeneratedCode(null);

    if (user && firestore) {
      const contextToSave = {
        content: `User initiated a JAX code generation with the following parameters:
        - Task: ${values.taskType}
        - Latency: ${values.latency}
        - Database: ${values.database}
        - Description: ${values.taskDescription}`,
        tags: ['jax-generation', 'stage-1', values.taskType],
        salience: 0.8, // High salience for an explicit user action
      };
      saveCognitiveContext(firestore, user.uid, contextToSave);
    }

    try {
      const result = await generateJaxCode(values);
      setGeneratedCode(result.jaxCode);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error Generating Code",
        description:
          "There was an issue generating the JAX code. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="shadow-lg w-full">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="text-lg">Model Requirements</CardTitle>
            <CardDescription className="text-sm">
              Define the constraints for your JAX/FLAX component.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="taskType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Task Type</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a task type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="text-classification">
                          Text Classification
                        </SelectItem>
                        <SelectItem value="named-entity-recognition">
                          Named Entity Recognition
                        </SelectItem>
                        <SelectItem value="image-generation">
                          Image Generation
                        </SelectItem>
                        <SelectItem value="language-translation">
                          Language Translation
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="latency"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Expected Latency</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex space-x-4 pt-2"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="low" />
                          </FormControl>
                          <FormLabel className="font-normal">Low</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="medium" />
                          </FormControl>
                          <FormLabel className="font-normal">Medium</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="high" />
                          </FormControl>
                          <FormLabel className="font-normal">High</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="taskDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'A multi-head attention layer with dropout for a transformer encoder block.'"
                      className="min-h-[80px] resize-y font-body"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
                control={form.control}
                name="database"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Database Integration</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-wrap gap-4 pt-2"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="none" />
                          </FormControl>
                          <FormLabel className="font-normal">None</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="firestore" />
                          </FormControl>
                          <FormLabel className="font-normal">Firestore</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="bigquery" />
                          </FormControl>
                          <FormLabel className="font-normal">BigQuery</FormLabel>
                        </FormItem>
                      </RadioGroup>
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


export function JaxCodeGenerator() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <JaxCodeGeneratorComponent />
    </Suspense>
  )
}
