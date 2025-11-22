import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <div className="my-4 rounded-md bg-slate-900 p-4 text-sm text-slate-100 font-mono overflow-x-auto">
    <code>{children}</code>
  </div>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
    {children}
  </section>
);

export default function ArchitecturalUnderstandingPage() {
  return (
    <div className="flex flex-col w-full bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 md:py-12 md:px-6">
        <article className="container mx-auto prose prose-invert max-w-4xl">
          <div className="mb-8">
            <Badge variant="outline">Architecture</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Deep Architectural Understanding
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Building from scratch forces you to understand the foundational math and data flow, which is often hidden away in high-level libraries.
            </p>
          </div>

          <Separator className="my-8" />

          <Section title="Attention Mechanics">
            <p>
              When you build a Transformer from the ground up, you directly implement the scaled dot-product attention formula. This provides a concrete understanding of how the Query, Key, and Value matrices interact and how the scaling factor `d_k` prevents vanishing gradients.
            </p>
            <CodeBlock>
              {'Attention(Q, K, V) = softmax( (Q * K^T) / sqrt(d_k) ) * V'}
            </CodeBlock>
          </Section>

          <Section title="The Importance of Tensor Shapes">
            <p>
              The Transformer is an exercise in managing tensor shapes. A typical tensor shape for a batch of sequences is `[Batch Size, Sequence Length, Model Dimension]`.
            </p>
             <p className="mt-4">
              Implementing the model yourself means you must meticulously track how these shapes are transformed as data flows through the embedding layer, multi-head attention blocks, and the final feed-forward network. This is a fundamental skill that the simulation steps in our application aim to visualize.
            </p>
          </Section>

          <Section title="Separation of Concerns">
            <p>
                Each part of the JAXformer application has a distinct role. Understanding this separation is key to grasping how the system works as a whole.
            </p>
            <div className="my-6 overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Component</TableHead>
                            <TableHead>What it Understands</TableHead>
                            <TableHead>What it Doesn't Understand</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell className="font-semibold">Firebase (Firestore)</TableCell>
                            <TableCell>It understands data. Specifically, it knows you are saving and retrieving JSON objects that contain numbers (dModel, nHeads), strings (modelName, userId), and timestamps.</TableCell>
                            <TableCell>It doesn't care that dModel is an "Embedding Dimension" or that nHeads relates to "Attention Heads." It just sees numbers and text.</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-semibold">Gemini AI Configuration Generator</TableCell>
                            <TableCell>It understands the architecture. When you give it a task (e.g., "Translate short sentences"), it uses its knowledge of LLM design principles (d_model vs. latency, heads vs. complexity) to output the optimal parameters.</TableCell>
                            <TableCell>It doesn't know anything about the Firebase database structure or the specific HTML elements on your page.</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-semibold">JAX Simulation Logic (JavaScript)</TableCell>
                            <TableCell>It understands the mathematical relationships and data transformations (e.g., dModel / nHeads). It uses these parameters to simulate the tensor shapes in the forward pass.</TableCell>
                            <TableCell>It doesn't know why the AI chose those parameters, and it doesn't care about saving the configuration to Firebase.</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>
          </Section>
        </article>
      </main>
    </div>
  );
}
