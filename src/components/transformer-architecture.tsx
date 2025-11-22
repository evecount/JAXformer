import { ArrowDown, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface StepCardProps {
  title: string;
  description: string;
  className?: string;
}

const StepCard = ({ title, description, className }: StepCardProps) => (
  <Card className={`text-center shadow-md hover:shadow-xl transition-shadow ${className}`}>
    <CardHeader className="pb-2">
      <CardTitle className="text-base font-semibold">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-xs text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const Connector = () => (
  <div className="flex items-center justify-center text-muted-foreground/50">
    <ArrowRight className="h-6 w-6 hidden md:block" />
    <ArrowDown className="h-6 w-6 md:hidden" />
  </div>
);

const AddNorm = () => (
    <div className="flex items-center justify-center my-4 md:my-0 md:mx-4">
        <div className="relative flex items-center justify-center">
            <div className="absolute w-px h-12 bg-border -left-10 hidden md:block"></div>
            <div className="absolute w-32 h-px bg-border -top-10 md:hidden"></div>
            <div className="w-8 h-8 rounded-full border-2 border-dashed flex items-center justify-center text-xs font-mono text-muted-foreground">+</div>
            <div className="absolute w-12 h-px bg-border -right-10 hidden md:block"></div>
        </div>
    </div>
);


export function TransformerArchitecture() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Transformer Architecture</CardTitle>
        <CardDescription>
          An overview of the data flow within a single Transformer encoder
          block.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <StepCard
            title="Input"
            description="Input Embeddings + Positional Encoding"
          />
          <Connector />
          <div className="flex flex-col items-center">
            <StepCard
              title="Multi-Head Attention"
              description="Calculates attention scores across the sequence."
            />
            <div className="w-px h-4 bg-border my-2"></div>
            <StepCard title="Add & Norm" description="Residual connection and layer normalization." />
          </div>
          <Connector />
          <div className="flex flex-col items-center">
            <StepCard
              title="Feed Forward Network"
              description="Two linear layers with a ReLU activation."
            />
            <div className="w-px h-4 bg-border my-2"></div>
            <StepCard title="Add & Norm" description="Another residual connection and normalization." />
          </div>
           <Connector />
          <StepCard
            title="Output"
            description="To next encoder block or decoder"
          />
        </div>
      </CardContent>
    </Card>
  );
}
