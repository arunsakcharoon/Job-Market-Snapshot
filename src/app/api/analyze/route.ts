import { NextRequest } from "next/server";
import { analyzeRequestSchema } from "@/lib/validators";
import { checkRateLimit } from "@/lib/rate-limiter";
import { analyzeJobMarket } from "@/lib/claude-client";
import { sanitizeErrorMessage } from "@/lib/utils";
import type { StreamEvent } from "@/types";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  // Check API key is configured
  if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === "your_api_key_here") {
    return new Response(
      JSON.stringify({ type: "error", message: "ANTHROPIC_API_KEY is not configured. Please set it in .env.local" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  // Rate limit by IP
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rateLimit = checkRateLimit(ip);

  if (!rateLimit.allowed) {
    return new Response(
      JSON.stringify({
        type: "error",
        message: `Rate limit exceeded. Try again in ${rateLimit.retryAfter} seconds.`,
      }),
      {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(rateLimit.retryAfter),
        },
      }
    );
  }

  // Parse and validate request body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ type: "error", message: "Invalid JSON in request body" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const parsed = analyzeRequestSchema.safeParse(body);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((i) => i.message).join(", ");
    return new Response(
      JSON.stringify({ type: "error", message: errors }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const { query, language } = parsed.data;

  // Stream response using TransformStream
  const encoder = new TextEncoder();
  const stream = new TransformStream();
  const writer = stream.writable.getWriter();

  const sendEvent = async (event: StreamEvent) => {
    await writer.write(encoder.encode(JSON.stringify(event) + "\n"));
  };

  // Run the analysis in the background while streaming
  (async () => {
    try {
      await analyzeJobMarket(query, language, async (event) => {
        await sendEvent(event);
      });
    } catch (error) {
      await sendEvent({
        type: "error",
        message: sanitizeErrorMessage(error),
      });
    } finally {
      await writer.close();
    }
  })();

  return new Response(stream.readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
      "Cache-Control": "no-cache",
    },
  });
}
