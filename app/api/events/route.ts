import { NextResponse } from "next/server";
import { cleanText, rateLimit } from "@/lib/api-guard";
import { recordGrowthEvent } from "@/lib/growth-events";

export async function POST(request: Request) {
  const limited = rateLimit(request, "events", 60);
  if (limited) return limited;

  const body = await request.json();
  const event = cleanText(body.event, 120);
  if (!event) return NextResponse.json({ ok: false, error: "Event is required." }, { status: 400 });

  const result = await recordGrowthEvent({
    event,
    source: cleanText(body.source || "client", 120),
    subjectType: cleanText(body.subjectType, 80),
    subjectId: cleanText(body.subjectId, 120),
    sessionId: cleanText(body.sessionId, 120),
    metadata: {
      path: cleanText(body.path, 500),
      href: cleanText(body.href, 500),
      text: cleanText(body.text, 160),
      depth: body.depth,
      seconds: body.seconds,
      userAgent: request.headers.get("user-agent")
    }
  });

  return NextResponse.json({ ok: true, ...result });
}
