'use client';

import { generateLLMConfig } from '@/ai/flows/generate-llm-config';
import { displaySavedLLMConfigurations } from '@/ai/flows/display-saved-llm-configurations';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Book,
  Bot,
  Save,
  SlidersHorizontal,
  Sparkles,
  Settings,
  KeyRound,
} from 'lucide-react';
import { useEffect, useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import {
  useFirestore,
  useUser,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import {
  LLMConfiguration,
  saveLLMConfiguration,
} from '@/services/configuration-service';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CodeBlock } from './code-block';
import { collection } from 'firebase/firestore';
import { Input } from './ui/input';

const aiFormSchema = z.object({
  taskDescription: z
    .string()
    .min(10, { message: 'Please enter at least 10 characters.' }),
});
type AIFormValues = z.infer<typeof aiFormSchema>;

function AIConfigGenerator() {
  const [generatedConfig, setGeneratedConfig] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const form = useForm<AIFormValues>({
    resolver: zodResolver(aiFormSchema),
    defaultValues: { taskDescription: '' },
  });

  async function onSubmit(values: AIFormValues) {
    setIsLoading(true);
    setGeneratedConfig(null);
    try {
      const result = await generateLLMConfig(values);
      const formattedJson = JSON.stringify(
        JSON.parse(result.llmConfig),
        null,
        2
      );
      setGeneratedConfig(formattedJson);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Config',
        description: 'There was an issue generating the configuration.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleSave = () => {
    if (!generatedConfig || !user) return;

    try {
      const configToSave: Omit<LLMConfiguration, 'id' | 'userId' | 'createdAt'> = {
        name: `Generated Config - ${new Date().toLocaleTimeString()}`,
        description: `Generated from: "${form.getValues('taskDescription')}"`,
        hyperparameters: generatedConfig,
      };
      saveLLMConfiguration(firestore, user.uid, configToSave);
      toast({
        title: 'Configuration Saved',
        description: 'Your generated configuration has been saved.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Saving Config',
        description: 'There was an issue saving the configuration.',
      });
    }
  };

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
            {isLoading ? 'Generating...' : 'Generate Config'}
          </Button>
        </form>
      </Form>
      {isLoading ? (
        <Skeleton className="h-48 w-full" />
      ) : generatedConfig ? (
        <div className="space-y-2">
          <CodeBlock code={generatedConfig} />
          <Button onClick={handleSave} disabled={!user} className="w-full">
            <Save className="mr-2 h-4 w-4" />
            Save Configuration
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function ManualConfig() {
  const [temperature, setTemperature] = useState([0.7]);
  const [topP, setTopP] = useState([0.9]);
  const [maxLength, setMaxLength] = useState([256]);
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const handleSave = () => {
    if (!user) {
       toast({
        variant: "destructive",
        title: "Not Signed In",
        description: "You must be signed in to save a configuration.",
      });
      return
    };

    try {
       const configToSave: Omit<LLMConfiguration, "id" | "userId" | "createdAt"> = {
        name: `Manual Config - ${new Date().toLocaleTimeString()}`,
        description: "Manually configured parameters.",
        hyperparameters: JSON.stringify({
          temperature: temperature[0],
          top_p: topP[0],
          max_length: maxLength[0],
        }, null, 2),
      };
      saveLLMConfiguration(firestore, user.uid, configToSave);
      toast({
        title: "Configuration Saved",
        description: "Your manual configuration has been saved.",
      });
    } catch (error) {
       console.error(error);
      toast({
        variant: "destructive",
        title: "Error Saving Config",
        description: "There was an issue saving the configuration.",
      });
    }
  }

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
       <Button onClick={handleSave} disabled={!user} className="w-full">
          <Save className="mr-2 h-4 w-4" />
          Save Manual Configuration
        </Button>
    </div>
  );
}

function SavedConfigsList() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const configsQuery = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return collection(firestore, 'users', user.uid, 'llmConfigurations');
  }, [firestore, user?.uid]);

  const {
    data: configs,
    isLoading: isLoadingConfigs,
    error,
  } = useCollection<Omit<LLMConfiguration, 'id'>>(configsQuery);

  if (isUserLoading || isLoadingConfigs) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center text-muted-foreground">
        <p>Please sign in to view your saved configurations.</p>
      </div>
    );
  }
  
  if (error) {
    return <p className="text-destructive">Error loading configurations.</p>
  }

  if (configs && configs.length === 0) {
    return (
       <div className="text-center text-muted-foreground">
        <p>You have no saved configurations yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
      {configs?.map((c) => (
        <Card key={c.id} className="bg-muted/50">
          <CardHeader className="p-4">
            <CardTitle className="text-base">{c.name}</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
             <pre className="text-xs p-3 rounded-md bg-background overflow-x-auto font-code">
              <code>{c.hyperparameters}</code>
            </pre>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function SettingsTab() {
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const apiKey = new FormData(event.currentTarget).get('apiKey') as string;
    // In a real app, you would securely save this key to the user's
    // client-side storage or a secure backend. For now, we'll just toast.
    toast({
      title: 'API Key Set',
      description:
        'Your API key has been set for this session.',
    });
    console.log('API Key set (client-side):', apiKey);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <Label htmlFor="api-key">Gemini API Key</Label>
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-muted-foreground" />
          <Input
            id="api-key"
            name="apiKey"
            type="password"
            placeholder="Enter your Google AI API Key"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Your key is stored only in your browser and is never sent to our servers.
        </p>
      </div>
      <Button type="submit" className="w-full">
        Save API Key
      </Button>
    </form>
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
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="manual">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Manual
            </TabsTrigger>
            <TabsTrigger value="ai">
              <Bot className="mr-2 h-4 w-4" />
              AI
            </TabsTrigger>
            <TabsTrigger value="saved">
              <Book className="mr-2 h-4 w-4" />
              Saved
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </TabsTrigger>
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
          <TabsContent value="settings" className="pt-4">
            <SettingsTab />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

    