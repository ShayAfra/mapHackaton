import { z } from "zod";

export const optimizePromptInput = z.object({
  prompt: z.string().min(1),
  style: z.enum(["concise","detailed","balanced"]).optional(),
  audience: z.string().optional(),
});

export const optimizePromptOutput = z.object({
  optimized_prompt: z.string(),
  rationale: z.array(z.string()),
  notes: z.object({
    estimated_tokens: z.number(),
    warnings: z.array(z.string()),
  }),
});

export type OptimizePromptInput = z.infer<typeof optimizePromptInput>;
export type OptimizePromptOutput = z.infer<typeof optimizePromptOutput>;
