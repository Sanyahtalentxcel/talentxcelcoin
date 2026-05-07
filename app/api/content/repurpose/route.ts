import { NextResponse } from "next/server";
import { cleanText, rateLimit } from "@/lib/api-guard";
import { repurposeContent } from "@/lib/growth-machine";

export async function POST(request: Request) {
  const limited = rateLimit(request, "repurpose", 20);
  if (limited) return limited;

  const body = await request.json();
  const input = cleanText(body.input, 3000);
  if (!input) return NextResponse.json({ ok: false, error: "Input is required." }, { status: 400 });
  return NextResponse.json({ ok: true, output: repurposeContent(input) });
}
