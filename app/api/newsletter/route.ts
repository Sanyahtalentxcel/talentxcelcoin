import { NextResponse } from "next/server";
import { cleanText, isEmail, rateLimit } from "@/lib/api-guard";
import { recordGrowthEvent } from "@/lib/growth-events";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  const limited = rateLimit(request, "newsletter", 10);
  if (limited) return limited;

  const body = await request.json();
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: "Newsletter storage is not configured." }, { status: 503 });
  }

  const email = cleanText(body.email, 180).toLowerCase();
  if (!isEmail(email)) return NextResponse.json({ ok: false, error: "Valid email is required." }, { status: 400 });

  const source = cleanText(body.source || "website", 180);
  const { data, error } = await supabase
    .from("newsletter_subscribers")
    .upsert({ email, source })
    .select("id")
    .single();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  await recordGrowthEvent({ event: "newsletter_subscribed", source, subjectType: "newsletter_subscriber", subjectId: data.id, metadata: { email } });
  return NextResponse.json({ ok: true, stored: true });
}
