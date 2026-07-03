import { NextResponse } from "next/server";
import type { AskResponse, UpstreamResponse } from "@/lib/types";

export const runtime = "nodejs";

/**
 * Thin server-side proxy to the external bot API.
 * The browser calls same-origin /api/ask so the backend URL stays server-only
 * and we sidestep CORS. Forwards { query, sessionId } and normalizes the reply.
 */
export async function POST(req: Request) {
  const apiUrl = process.env.ASK_API_URL;
  if (!apiUrl) {
    return NextResponse.json(
      { error: "ASK_API_URL is not configured on the server." },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const query = (body as { query?: unknown })?.query;
  const sessionId = (body as { sessionId?: unknown })?.sessionId;

  if (typeof query !== "string" || query.trim().length === 0) {
    return NextResponse.json(
      { error: "`query` must be a non-empty string." },
      { status: 400 },
    );
  }

  let upstream: Response;
  try {
    // Upstream expects `message` as the question field; include `sessionId`
    // only when we have one to continue a conversation.
    const upstreamBody: { message: string; sessionId?: string } = {
      message: query,
    };
    if (typeof sessionId === "string" && sessionId) {
      upstreamBody.sessionId = sessionId;
    }

    upstream = await fetch(apiUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(upstreamBody),
      // Never cache chat responses.
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { error: "Could not reach the bot service." },
      { status: 502 },
    );
  }

  if (!upstream.ok) {
    return NextResponse.json(
      { error: `Bot service responded with ${upstream.status}.` },
      { status: 502 },
    );
  }

  let json: UpstreamResponse;
  try {
    json = (await upstream.json()) as UpstreamResponse;
  } catch {
    return NextResponse.json(
      { error: "Bot service returned an invalid response." },
      { status: 502 },
    );
  }

  if (!json.success || !json.data || typeof json.data.answer !== "string") {
    return NextResponse.json(
      { error: json.message || "Bot service could not answer that." },
      { status: 502 },
    );
  }

  const result: AskResponse = {
    answer: json.data.answer,
    sessionId: json.data.sessionId ?? null,
    citations: Array.isArray(json.data.citations) ? json.data.citations : [],
  };

  return NextResponse.json(result);
}
