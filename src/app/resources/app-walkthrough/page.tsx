
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Bot, Code, SlidersHorizontal, FileJson, Database, KeyRound } from 'lucide-react';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
    {children}
  </section>
);

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string; }) => (
    <Card className="bg-muted/30">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
            {icon}
            <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
)

export default function AppWalkthroughPage() {
  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">App Walkthrough</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Using JAXformer
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              This guide walks you through the core components of the JAXformer application, showing you how to generate code, configure models, and save your work.
            </p>
          </div>

          <Separator className="my-8" />

          <Section title="Core Components">
            <p>
              The JAXformer application is designed to simulate and streamline the process of building a Transformer model. It is divided into several key components on the main page, each serving a specific purpose.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6">
                <FeatureCard 
                    icon={<Code className="w-8 h-8 text-primary"/>}
                    title="JAX/FLAX Code Generation"
                    description="This is the AI-powered heart of the app. Instead of just a simple text box, it uses a multi-field input (Task Type, Latency, Database) to act as a 'prompt builder'. By providing these structured details, you help construct a high-quality, nuanced prompt for our Gemini-powered agent, resulting in more optimized and context-aware JAX/FLAX code."
                />
                 <FeatureCard 
                    icon={<SlidersHorizontal className="w-8 h-8 text-accent"/>}
                    title="LLM Configuration"
                    description="This multi-tabbed card is your control center for model hyperparameters. You can adjust parameters manually, use AI to generate a configuration based on a task description, or load configurations you've previously saved."
                />
                 <FeatureCard 
                    icon={<FileJson className="w-8 h-8 text-chart-3"/>}
                    title="Transformer Architecture Visualizer"
                    description="This diagram shows the forward pass of a single Transformer Encoder Block. It illustrates the four key steps: Input (Tokenization & Embedding), Multi-Head Attention, Position-Wise Feed-Forward Network (FFN), and the residual 'Add & Norm' connections."
                />
            </div>
          </Section>

          <Section title="Your Keys, Your Control">
             <p>
              We believe in transparency and user control. JAXformer is designed so that you are always in charge of your own intellectual property and resources.
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <KeyRound className="w-5 h-5 text-primary"/>
                </div>
                <div>
                    <h3 className="font-semibold">Bring Your Own API Key</h3>
                    <p className="text-muted-foreground">
                        The "Settings" tab in the LLM Configurator allows you to enter your own Google AI (Gemini) API key. When you provide your own key, all AI-powered features (like code and config generation) are run through your personal account. We do not see or store your key; it is only kept in your browser for the duration of your session. This ensures that you have full control over API usage and costs.
                    </p>
                </div>
              </div>
            </div>
           </Section>

          <Section title="Saving and Loading Configurations">
             <p>
              One of the most powerful features of JAXformer is its integration with Firebase to manage your work.
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Database className="w-5 h-5 text-primary"/>
                </div>
                <div>
                    <h3 className="font-semibold">Firebase Integration</h3>
                    <p className="text-muted-foreground">
                        To save your work, you must first sign in using the button in the header. The application uses Firebase's anonymous authentication, so you don't need to create an account to get started. Once signed in, a unique user profile is created for you in our Firestore database.
                    </p>
                </div>
              </div>
               <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-accent"/>
                </div>
                <div>
                    <h3 className="font-semibold">Live Updates</h3>
                    <p className="text-muted-foreground">
                        When you save a configuration (either manually or one generated by the AI), it's stored in a Firestore collection tied to your user ID. The 'Saved' tab in the LLM Configurator listens for real-time updates to this collection. This means any configurations you save will instantly appear in the list for you and any other authenticated users to see and use.
                    </p>
                </div>
              </div>
            </div>
          </Section>
        </article>
      </main>
    </div>
  );
}
