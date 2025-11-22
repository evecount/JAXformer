"use client";

import { generateLLMConfig } from "@/ai/flows/generate-llm-config";
import { displaySavedLLMConfigurations } from "@/ai/flows/display-saved-llm-configurations";
import { zodResolver } from "@hookform/resolvers/zod";
import { Book, Bot, SlidersHorizontal, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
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
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CodeBlock } from "./code-block";
import type { DisplaySavedLLMConfigurationsOutput } from "@/ai/flows/display-saved-llm-configurations";

const aiFormSchema = z.object({
  taskDescription: z
    .string()
    .min(10, { message: "Please enter at least 10 characters." }),
});
type AIFormValues = z.infer<typeof aiFormSchema>;

function AIConfigGenerator() {
  const [generatedConfig, setGeneratedConfig] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<AIFormValues>({
    resolver: zodResolver(aiFormSchema),
    defaultValues: { taskDescription: "" },
  });

  async function onSubmit(values: AIFormValues) {
    setIsLoading(true);
    setGeneratedConfig(null);
    try {
      const result = await generateLLMConfig(values);
      const formattedJson = JSON.stringify(JSON.parse(result.llmConfig), null, 2);
      setGeneratedConfig(formattedJson);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error Generating Config",
        description: "There was an issue generating the configuration.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="taskDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Task Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., 'A model for creative text generation focused on poetry.'"
                    className="font-body"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            {isLoading ? "Generating..." : "Generate Config"}
          </Button>
        </form>
      </Form>
      {isLoading ? (
        <Skeleton className="h-48 w-full" />
      ) : generatedConfig ? (
        <CodeBlock code={generatedConfig} />
      ) : null}
    </div>
  );
}

function ManualConfig() {
  const [temperature, setTemperature] = useState([0.7]);
  const [topP, setTopP] = useState([0.9]);
  const [maxLength, setMaxLength] = useState([256]);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <Label htmlFor="temperature">Temperature</Label>
          <span className="text-sm font-medium text-muted-foreground">{temperature[0]}</span>
        </div>
        <Slider
          id="temperature"
          min={0}
          max={1}
          step={0.1}
          value={temperature}
          onValueChange={setTemperature}
        />
      </div>
      <div className="space-y-3">
         <div className="flex justify-between items-center">
          <Label htmlFor="top-p">Top-P</Label>
          <span className="text-sm font-medium text-muted-foreground">{topP[0]}</span>
        </div>
        <Slider id="top-p" min={0} max={1} step={0.1} value={topP} onValueChange={setTopP} />
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
            <Label htmlFor="max-length">Max Length</Label>
            <span className="text-sm font-medium text-muted-foreground">{maxLength[0]}</span>
        </div>
        <Slider
          id="max-length"
          min={1}
          max={2048}
          step={1}
          value={maxLength}
          onValueChange={setMaxLength}
        />
      </div>
    </div>
  );
}

function SavedConfigsList() {
  const [configs, setConfigs] = useState<DisplaySavedLLMConfigurationsOutput>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchConfigs() {
      setIsLoading(true);
      try {
        const result = await displaySavedLLMConfigurations();
        setConfigs(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not load saved configurations.",
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchConfigs();
  }, [toast]);
  
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
      {configs.map((c) => (
        <Card key={c.id} className="bg-muted/50">
          <CardHeader className="p-4">
            <CardTitle className="text-base">{c.name}</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
             <pre className="text-xs p-3 rounded-md bg-background overflow-x-auto font-code">
              <code>{JSON.stringify(c.config, null, 2)}</code>
            </pre>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function LLMConfigurator() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>LLM Configuration</CardTitle>
        <CardDescription>
          Adjust model parameters manually, use AI to generate a config, or
          load a saved one.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="manual">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="manual"><SlidersHorizontal className="w-4 h-4 mr-2"/>Manual</TabsTrigger>
            <TabsTrigger value="ai"><Bot className="w-4 h-4 mr-2"/>AI</TabsTrigger>
            <TabsTrigger value="saved"><Book className="w-4 h-4 mr-2"/>Saved</TabsTrigger>
          </TabsList>
          <TabsContent value="manual" className="pt-4">
            <ManualConfig />
          </TabsContent>
          <TabsContent value="ai" className="pt-4">
            <AIConfigGenerator />
          </TabsContent>
          <TabsContent value="saved" className="pt-4">
            <SavedConfigsList />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
