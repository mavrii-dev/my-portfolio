export const maxDuration = 60;

const upstream =
  process.env.CHAT_API_URL?.replace(/\/+$/, "") ?? "http://127.0.0.1:8000";

// Shared secret for the upstream backend. When it is configured the backend
// only accepts requests coming from this proxy.
const chatToken = process.env.CHAT_API_TOKEN;

function upstreamHeaders(): Record<string, string> {
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (chatToken) headers["x-chat-token"] = chatToken;
  return headers;
}

function unavailable(message: string, status = 502) {
  return Response.json({ error: message }, { status });
}

async function toProxyError(error: unknown) {
  if (error instanceof DOMException && error.name === "AbortError") {
    return new Response(null, { status: 499 });
  }
  return unavailable("The assistant is not reachable right now.");
}

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const response = await fetch(`${upstream}/api/chat`, {
      method: "POST",
      headers: upstreamHeaders(),
      body,
      signal: request.signal,
      cache: "no-store",
    });

    if (!response.ok || !response.body) {
      const detail = await response.text();
      let message = "The assistant is not available right now.";
      try {
        const parsed = JSON.parse(detail) as { detail?: string; error?: string };
        message = parsed.detail ?? parsed.error ?? message;
      } catch {
        if (detail) message = detail.slice(0, 300);
      }
      return unavailable(message, response.status || 502);
    }

    return new Response(response.body, {
      headers: {
        "content-type":
          response.headers.get("content-type") ?? "text/event-stream",
        "cache-control": "no-cache, no-transform",
        "x-accel-buffering": "no",
      },
    });
  } catch (error) {
    return toProxyError(error);
  }
}

export async function GET() {
  try {
    const response = await fetch(`${upstream}/api/health`, {
      cache: "no-store",
    });
    const body = await response.text();
    return new Response(body, {
      status: response.status,
      headers: {
        "content-type":
          response.headers.get("content-type") ?? "application/json",
        "cache-control": "no-store",
      },
    });
  } catch {
    return Response.json(
      {
        status: "unavailable",
        ready: false,
        groq_configured: false,
        cohere_configured: false,
        chunks: 0,
      },
      { status: 503 },
    );
  }
}
