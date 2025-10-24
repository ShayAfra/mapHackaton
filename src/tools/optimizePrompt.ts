import { optimizePromptInput, optimizePromptOutput, OptimizePromptInput } from "../lib/schema";
import { runOpenAI } from "../lib/openai";

export const optimizePromptTool = {
  name: "optimize_prompt",
  description: "Improves a raw user prompt for clarity and structure.",
  inputSchema: optimizePromptInput,
  outputSchema: optimizePromptOutput,
  async execute(input: OptimizePromptInput) {
    const result = await runOpenAI(input);
    // fill missing values if needed
    const notes = result?.notes ?? {};
    const optimized = result?.optimized_prompt ?? "";
    if (typeof notes.estimated_tokens !== "number" && optimized) {
      notes.estimated_tokens = Math.ceil(optimized.length / 4);
    }
    if (!Array.isArray(notes.warnings)) {
      notes.warnings = [];
    }
    return {
      optimized_prompt: optimized,
      rationale: Array.isArray(result?.rationale) ? result.rationale : ["Rewriting for clarity and structure"],
      notes,
    };
  },
};
