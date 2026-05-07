import { NextResponse } from "next/server";
import { cleanText, isEmail, isPhone, rateLimit } from "@/lib/api-guard";
import { recordGrowthEvent } from "@/lib/growth-events";
import { scoreLead } from "@/lib/growth-machine";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  const limited = rateLimit(request, "leads", 8);
  if (limited) return limited;

  const body = await request.json();
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: "Lead storage is not configured." }, { status: 503 });
  }

  const name = cleanText(body.name, 120);
  const email = cleanText(body.email, 180).toLowerCase();
  const phone = cleanText(body.phone, 30);
  const message = cleanText(body.message, 1200);

  if (!name) return NextResponse.json({ ok: false, error: "Name is required." }, { status: 400 });
  if (!phone || !isPhone(phone)) return NextResponse.json({ ok: false, error: "Valid phone or WhatsApp number is required." }, { status: 400 });
  if (email && !isEmail(email)) return NextResponse.json({ ok: false, error: "Email is invalid." }, { status: 400 });

  const leadScore = scoreLead(body.intent, body.segment, message);
  const source = cleanText(body.source, 180);
  const intent = cleanText(body.intent, 240);
  const segment = cleanText(body.segment, 180);
  const pipelineStage = leadScore >= 70 ? "hot" : "nurture";
  const { data, error } = await supabase
    .from("leads")
    .insert({
      name,
      email,
      phone,
      organization: cleanText(body.organization, 180),
      segment,
      source,
      intent,
      message,
      lead_score: leadScore,
      pipeline_stage: pipelineStage,
      metadata: { userAgent: request.headers.get("user-agent"), leadScore, pipelineStage }
    })
    .select("id")
    .single();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  await recordGrowthEvent({ event: "lead_captured", source, subjectType: "lead", subjectId: data.id, leadId: data.id, metadata: { intent, segment, leadScore, pipelineStage } });
  return NextResponse.json({ ok: true, stored: true, leadScore });
}
