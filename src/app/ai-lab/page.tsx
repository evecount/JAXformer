'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { analyzeImage } from '@/ai/flows/analyze-image-flow';
import { useToast } from '@/hooks/use-toast';
import { ImageUp, Sparkles, Wand2 } from 'lucide-react';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';

export default function AiLabPage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setAnalysis(''); // Clear previous analysis
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalyze = async () => {
    if (!file || !previewUrl) {
      toast({
        variant: 'destructive',
        title: 'No Image Selected',
        description: 'Please select an image file to analyze.',
      });
      return;
    }

    setIsLoading(true);
    setAnalysis('');

    try {
      const result = await analyzeImage({ photoDataUri: previewUrl });
      setAnalysis(result.analysis);
    } catch (error) {
      console.error('Error analyzing image:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'There was an error analyzing the image. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl flex items-center justify-center gap-4">
              <Wand2 className="w-10 h-10 text-primary" />
              AI Lab
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Experiment with agentic AI tools. This is the first step towards the MCP (Master Control Program) server.
            </p>
          </div>

          <Card className="max-w-2xl mx-auto shadow-lg">
            <CardHeader>
              <CardTitle>Image Analysis Agent</CardTitle>
              <CardDescription>
                Upload an image and let the AI agent analyze its contents.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="image-upload">Upload Image</Label>
                <div className="flex items-center gap-4">
                    <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} className="flex-1" />
                    <Button onClick={handleAnalyze} disabled={isLoading || !file}>
                        <Sparkles className="mr-2 h-4 w-4" />
                        {isLoading ? 'Analyzing...' : 'Analyze'}
                    </Button>
                </div>
              </div>

              {previewUrl && (
                <div className="relative w-full h-64 rounded-md border bg-muted/30 flex items-center justify-center">
                  <Image
                    src={previewUrl}
                    alt="Image preview"
                    fill
                    className="rounded-md object-contain"
                  />
                </div>
              )}
               {!previewUrl && (
                <div className="relative w-full h-64 rounded-md border-2 border-dashed bg-muted/30 flex flex-col items-center justify-center text-muted-foreground">
                  <ImageUp className="w-12 h-12 mb-2"/>
                  <p>Your image will appear here</p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="analysis-output">Analysis Result</Label>
                {isLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                ) : (
                    <Textarea
                    id="analysis-output"
                    readOnly
                    value={analysis}
                    placeholder="The AI's analysis will be displayed here."
                    className="min-h-[120px] bg-muted font-body"
                    />
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
