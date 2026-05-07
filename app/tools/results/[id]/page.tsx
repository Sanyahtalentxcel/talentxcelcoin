import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Share2 } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { absoluteUrl } from "@/lib/site";
import { getSupabaseAdmin } from "@/lib/supabase";

type Props = { params: Promise<{ id: string }> };

export const dynamic = "force-dynamic";

type ToolResult = {
  id: string;
  created_at: string;
  tool_slug: string;
  tool_name: string;
  input: string;
  output: string;
  metadata?: { audience?: string };
};

async function getToolResult(id: string) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;
  const { data } = await supabase.from("tool_results").select("*").eq("id", id).single();
  return data as ToolResult | null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const result = await getToolResult(id);
  if (!result) return {};
  return {
    title: `${result.tool_name} Result`,
    description: `A shareable ${result.tool_name} result from the TalentXcel growth ecosystem.`,
    alternates: { canonical: absoluteUrl(`/tools/results/${id}`) },
    openGraph: {
      title: `${result.tool_name} Result`,
      description: result.output.split("\n").slice(0, 2).join(" "),
      url: absoluteUrl(`/tools/results/${id}`)
    }
  };
}

export default async function ToolResultPage({ params }: Props) {
  const { id } = await params;
  const result = await getToolResult(id);
  if (!result) notFound();

  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_.75fr]">
        <article>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">Shareable viral tool result</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">{result.tool_name}</h1>
          <p className="mt-5 text-white/58">Generated {new Date(result.created_at).toLocaleDateString("en-IN")}</p>
          <div className="mt-8 glass rounded-xl p-6">
            <p className="text-sm font-semibold text-electric">Input</p>
            <p className="mt-2 text-sm leading-6 text-white/62">{result.input}</p>
            <p className="mt-6 text-sm font-semibold text-signal">Result</p>
            <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-white/10 bg-black/25 p-4 text-sm leading-6 text-white/78">{result.output}</pre>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/tools/${result.tool_slug}`} className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-ink hover:bg-electric">
              Try this tool <ArrowRight size={18} />
            </Link>
            <Link href="/tools" className="inline-flex items-center gap-2 rounded-lg border border-white/12 px-5 py-3 font-semibold text-white hover:bg-white/10">
              <Share2 size={18} /> More free tools
            </Link>
          </div>
        </article>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <LeadForm source={`tool-result-${result.tool_slug}`} intent={result.tool_name} segment={result.metadata?.audience || "tool-user"} compact />
        </aside>
      </div>
    </main>
  );
}
