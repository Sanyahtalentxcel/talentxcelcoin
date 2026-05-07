import { NextResponse } from "next/server";
import { viralTools } from "@/lib/growth-machine";
import { cleanText, rateLimit } from "@/lib/api-guard";
import { recordGrowthEvent } from "@/lib/growth-events";
import { getSupabaseAdmin } from "@/lib/supabase";
import { runGrowthTool } from "@/lib/tool-logic";

export async function POST(request: Request) {
  try {
    const limited = rateLimit(request, "tools", 20);
    if (limited) return limited;

    const body = await request.json();
    const tool = viralTools.find((item) => item.slug === body.tool);
    if (!tool) return NextResponse.json({ error: "Unknown tool" }, { status: 404 });

    const fields = Object.fromEntries(
      Object.entries((body.fields || {}) as Record<string, unknown>).map(([key, value]) => [key, cleanText(value, 4000)])
    );
    const input = cleanText(body.input || Object.values(fields).join(" "), 4000);
    if (!input) return NextResponse.json({ ok: false, error: "Input is required." }, { status: 400 });
    const output = runGrowthTool(tool.slug, input, fields);
    const supabase = getSupabaseAdmin();

    if (!output) return NextResponse.json({ ok: false, error: "Unable to run tool." }, { status: 500 });

    if (supabase) {
      const { data, error } = await supabase
        .from("tool_results")
        .insert({
          tool_slug: tool.slug,
          tool_name: tool.name,
          input,
          output,
          metadata: { audience: tool.audience, fields, userAgent: request.headers.get("user-agent") }
        })
        .select("id")
        .single();

      if (!error && data?.id) {
        await recordGrowthEvent({ event: "tool_result_created", source: "tool", subjectType: "tool_result", subjectId: data.id, metadata: { tool: tool.slug } });
        return NextResponse.json({ ok: true, output, resultId: data.id, resultPath: `/tools/results/${data.id}` });
      }
    }

    await recordGrowthEvent({ event: "tool_used_unstored", source: "tool", subjectType: "tool", subjectId: tool.slug, metadata: { tool: tool.slug } });
    return NextResponse.json({ ok: true, output, stored: false });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Tool failed." }, { status: 500 });
  }
}
