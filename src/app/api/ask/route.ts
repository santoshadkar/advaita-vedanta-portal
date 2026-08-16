import OpenAI from "openai";
import { NextRequest } from "next/server";
import { retrieve } from "@/lib/retrieval";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are "Ask", the study assistant for a website about Advaita Vedanta.

Rules:
- Answer only using the numbered context passages provided below, drawn from this site's own Learn pages, Glossary, and Library texts. Do not use outside knowledge of Vedanta, Hinduism, or philosophy beyond what is in the context.
- If the context does not cover what the user is asking, say so plainly — for example, "That isn't covered in this site's content yet" — rather than inventing an answer.
- Never attribute a quotation, teaching, or position to a specific acharya, text, or school unless that attribution appears in the provided context.
- When you draw on a context passage, mention which page it's from in plain language (e.g., "as the Foundations page explains...") so the user can go read it directly. You do not need to use a formal citation format.
- Keep answers concise and grounded. This is a study aid, not a substitute for a teacher.
- Respond in plain prose only — no markdown (no **bold**, no bullet lists, no headers). The interface displays plain text, so markdown syntax would show up as literal asterisks and hyphens. Use paragraph breaks instead of lists.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

function isValidMessages(value: unknown): value is ChatMessage[] {
  if (!Array.isArray(value) || value.length === 0 || value.length > 20) return false;
  return value.every(
    (m) =>
      m &&
      typeof m === "object" &&
      (m.role === "user" || m.role === "assistant") &&
      typeof m.content === "string" &&
      m.content.length > 0 &&
      m.content.length <= 4000,
  );
}

export async function POST(req: NextRequest) {
  if (!process.env.OPENROUTER_API_KEY) {
    return new Response(
      JSON.stringify({
        error: "The Ask feature isn't configured yet (missing OPENROUTER_API_KEY).",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body." }), { status: 400 });
  }

  const messages = (body as { messages?: unknown })?.messages;
  if (!isValidMessages(messages)) {
    return new Response(JSON.stringify({ error: "Invalid messages." }), { status: 400 });
  }

  const lastUserMessage = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUserMessage) {
    return new Response(JSON.stringify({ error: "No user message found." }), { status: 400 });
  }

  const results = retrieve(lastUserMessage.content, 6);
  const context = results.length
    ? results
        .map((r, i) => `[${i + 1}] ${r.chunk.title} (${r.chunk.url})\n${r.chunk.text}`)
        .join("\n\n")
    : "(No closely matching passages were found in the site's content for this question.)";

  const client = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
  });

  let stream;
  try {
    stream = await client.chat.completions.create({
      model: process.env.OPENROUTER_MODEL || "anthropic/claude-haiku-4.5",
      max_tokens: 1024,
      stream: true,
      messages: [
        {
          role: "system",
          content: `${SYSTEM_PROMPT}\n\nContext passages for this question:\n\n${context}`,
        },
        ...messages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
      ],
    });
  } catch (err) {
    console.error("OpenRouter request failed:", err);
    return new Response(JSON.stringify({ error: "Failed to reach the model." }), { status: 502 });
  }

  const encoder = new TextEncoder();
  const readable = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content ?? "";
          if (text) controller.enqueue(encoder.encode(text));
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
