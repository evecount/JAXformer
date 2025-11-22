// Mock data as I don't have Firestore access
export type LLMConfiguration = {
  id: string;
  name: string;
  config: Record<string, any>;
};

export async function getSavedLLMConfigurations(): Promise<LLMConfiguration[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        {
          id: 'config-1',
          name: 'Default Transformer',
          config: {
            "model_type": "transformer",
            "d_model": 512,
            "nhead": 8,
            "num_encoder_layers": 6,
            "num_decoder_layers": 6,
            "dim_feedforward": 2048,
            "dropout": 0.1,
            "activation": "relu"
          },
        },
        {
          id: 'config-2',
          name: 'Small BERT-like',
          config: {
            "model_type": "bert",
            "d_model": 128,
            "nhead": 4,
            "num_encoder_layers": 2,
            "dim_feedforward": 512,
            "dropout": 0.1,
            "activation": "gelu"
          },
        },
         {
          id: 'config-3',
          name: 'Creative Writing Model',
          config: {
            "model_type": "gpt-2",
            "temperature": 0.85,
            "top_p": 0.9,
            "max_tokens": 512,
            "repetition_penalty": 1.2
          },
        },
      ]);
    }, 1000); // Simulate network delay
  });
}
