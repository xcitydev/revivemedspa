import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { buildSystemPrompt } from "@/lib/chat-knowledge";
import { generalFaqs } from "@/lib/faqs";
import { site } from "@/lib/site";

export const maxDuration = 60;

type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_HISTORY = 12;
const MAX_MESSAGE_LENGTH = 2000;

const FALLBACK_ANSWER = `I'm not sure about that one — our team can help! Call us at ${site.phone} (Highland Village) or (469) 638-9368 (Highland Park), or [request an appointment](/contact) online.`;

export async function POST(req: Request) {
  let body: { messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const messages = (body.messages ?? [])
    .filter(
      (m): m is ChatMessage =>
        (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string",
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({ ...m, content: m.content.slice(0, MAX_MESSAGE_LENGTH) }));

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "A user message is required" }, { status: 400 });
  }

  // Without an API key, fall back to keyword-matched FAQ answers so the
  // widget still works out of the box.
  if (!process.env.ANTHROPIC_API_KEY) {
    const answer = matchFaq(messages[messages.length - 1].content);
    return new Response(answer, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const client = new Anthropic();
  const encoder = new TextEncoder();

  const stream = client.messages.stream({
    // Opus 5 by default; set CHAT_MODEL (e.g. claude-haiku-4-5) to trade
    // quality for cost on high-traffic FAQ chat.
    model: process.env.CHAT_MODEL ?? "claude-opus-5",
    max_tokens: 1024,
    output_config: { effort: "low" },
    system: [
      {
        type: "text",
        text: buildSystemPrompt(),
        cache_control: { type: "ephemeral" },
      },
    ],
    messages,
  });

  const readable = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sentAny = false;
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sentAny = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        if (!sentAny) {
          controller.enqueue(encoder.encode(FALLBACK_ANSWER));
        }
        controller.close();
      } catch (err) {
        console.error("Chat stream error:", err);
        if (!sentAny) {
          controller.enqueue(encoder.encode(FALLBACK_ANSWER));
          controller.close();
        } else {
          controller.error(err);
        }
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

/** Keyword-scored FAQ lookup used when no ANTHROPIC_API_KEY is configured. */
function matchFaq(question: string): string {
  const q = question.toLowerCase();
  let best: { score: number; answer: string } = { score: 0, answer: FALLBACK_ANSWER };
  for (const faq of generalFaqs) {
    const score = faq.keywords.reduce((n, kw) => (q.includes(kw.toLowerCase()) ? n + 1 : n), 0);
    if (score > best.score) {
      best = { score, answer: faq.a };
    }
  }
  return best.answer;
}
