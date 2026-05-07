import { NextResponse } from "next/server";
import { adminUnauthorized } from "@/lib/admin-auth";
import { cleanText, rateLimit } from "@/lib/api-guard";
import { isAutomationRequest } from "@/lib/request-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isAutomationRequest(request)) return adminUnauthorized();
  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });

  const url = new URL(request.url);
  const status = cleanText(url.searchParams.get("status"), 60);
  let query = supabase.from("social_posts").select("*").order("created_at", { ascending: false }).limit(100);
  if (status) query = query.eq("status", status);

  const { data, error } = await query;
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, items: data || [] });
}

export async function POST(request: Request) {
  if (!isAutomationRequest(request)) return adminUnauthorized();
  const limited = rateLimit(request, "social-post-create", 30);
  if (limited) return limited;

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });

  const body = await request.json();
  const platform = cleanText(body.platform, 40);
  const contentType = cleanText(body.contentType || "manual_post", 80);
  const title = cleanText(body.title, 220);
  const postBody = cleanText(body.body, 4000);
  if (!platform || !postBody) return NextResponse.json({ ok: false, error: "Platform and body are required." }, { status: 400 });

  const { data, error } = await supabase
    .from("social_posts")
    .insert({
      platform,
      content_type: contentType,
      title,
      body: postBody,
      link_url: cleanText(body.linkUrl, 500) || null,
      status: cleanText(body.status || "draft", 40),
      scheduled_at: cleanText(body.scheduledAt, 80) || null,
      payload: typeof body.payload === "object" && body.payload ? body.payload : {}
    })
    .select("*")
    .single();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, item: data });
}
