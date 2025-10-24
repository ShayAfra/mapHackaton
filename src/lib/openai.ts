type OpenAIInput = {
  prompt: string;
  style?: "concise" | "detailed" | "balanced";
  audience?: string;
};

const SYSTEM_PROMPT = `
You are a prompt optimizer. Rewrite the user's prompt to be:
1) Clear about the task and desired output format
2) Constrained by any provided style and audience
3) Minimal but complete: remove fluff, keep necessary context
4) Model-agnostic

Return strict JSON ONLY with this shape:
{
  "optimized_prompt": "string",
  "rationale": ["short reason one", "short reason two"],
  "notes": { "estimated_tokens": 0, "warnings": [] }
}
`;

export async function runOpenAI(input: OpenAIInput, apiKey?: string) {
  const key = apiKey ?? process.env.OPENAI_API_KEY;
  if (!key) throw new Error("OPENAI_API_KEY missing");

  const payload = {
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: JSON.stringify({
          prompt: input.prompt,
          style: input.style,
          audience: input.audience,
        }),
      },
    ],
  };

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`OpenAI error ${res.status}: ${text}`);
  }

  const data = await res.json();
  const raw = data?.choices?.[0]?.message?.content ?? "{}";

  // First parse attempt
  try {
    return JSON.parse(raw);
  } catch {
    // Try to repair invalid JSON by extracting the first JSON block
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    return { error: "invalid JSON", raw };
  }
}
