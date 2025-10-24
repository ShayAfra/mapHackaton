// src/index.ts
import { McpServer, StreamableHttpTransport} from "mcp-lite";
import { z } from "zod";
import { optimizePromptInput, optimizePromptOutput } from "./lib/schema";
import { runOpenAI } from "./lib/openai";
import { Hono } from "hono";

// 1) Create the MCP server
const server = new McpServer({
  name: "prompt-optimizer-mcp",
  version: "1.0.0",
  logger: console,
  schemaAdapter: (schema) => z.toJSONSchema(schema as z.ZodType),
});

const app = new Hono();


// 2) Register the tool
server.tool("optimize_prompt", {
  description: "Improves a raw user prompt for clarity and structure.",
  inputSchema: optimizePromptInput,
  outputSchema: optimizePromptOutput,
  handler: async (args) => {
    const result = await runOpenAI(args);

    const notes = result?.notes ?? {};
    const optimized = result?.optimized_prompt ?? "";

    if (typeof notes.estimated_tokens !== "number" && optimized) {
      notes.estimated_tokens = Math.ceil(optimized.length / 4);
    }
    if (!Array.isArray(notes.warnings)) {
      notes.warnings = [];
    }

    const structured = {
      optimized_prompt: optimized,
      rationale: Array.isArray(result?.rationale)
        ? result.rationale
        : ["Rewriting for clarity and structure"],
      notes,
    };

    return {
      content: [{ type: "text", text: structured.optimized_prompt }],
      structuredContent: structured,
    };
  },
});

// // 3) Bind the HTTP transport to Cloudflare’s fetch
const transport = new StreamableHttpTransport();
const httpHandler = transport.bind(server);

app.all("/mcp", async (c) => {
  const response = await httpHandler(c.req.raw);
  return response;
});

// // 4) Export Worker handler
// export default {
//   async fetch(request: Request): Promise<Response> {
//     return httpHandler(request);
//   },
// };
export default  app;