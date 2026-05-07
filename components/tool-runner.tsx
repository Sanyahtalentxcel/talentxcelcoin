"use client";

import { useMemo, useState } from "react";
import { Download, FileText, Send, Share2 } from "lucide-react";
import { getToolPageConfig, type ToolField } from "@/lib/tool-pages";

type Tool = {
  slug: string;
  name: string;
  inputLabel: string;
  outputLabel: string;
  promise: string;
  audience: string;
};

function emptyValues(fields: ToolField[]) {
  return Object.fromEntries(fields.map((field) => [field.name, ""]));
}

export function ToolRunner({ tool }: { tool: Tool }) {
  const config = getToolPageConfig(tool.slug);
  const fields = useMemo(
    () =>
      config?.fields || [
        { name: "input", label: tool.inputLabel, type: "textarea" as const, required: true, placeholder: tool.promise }
      ],
    [config?.fields, tool.inputLabel, tool.promise]
  );
  const [values, setValues] = useState<Record<string, string>>(() => emptyValues(fields));
  const [output, setOutput] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [status, setStatus] = useState("");

  function update(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function uploadTextFile(file?: File) {
    if (!file) return;
    const text = await file.text();
    const target = fields.find((field) => field.name.toLowerCase().includes("resume"))?.name || "input";
    update(target, text.slice(0, 4000));
    setStatus(`Loaded ${file.name}`);
  }

  async function runTool() {
    setStatus("Generating report...");
    setOutput("");
    setResultUrl("");

    const input = Object.values(values).join("\n");
    const res = await fetch("/api/tools/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tool: tool.slug, input, fields: values })
    });
    const data = await res.json();
    if (!res.ok) {
      setStatus(data.error || "Tool failed.");
      return;
    }

    setOutput(data.output);
    setResultUrl(data.resultPath ? `${window.location.origin}${data.resultPath}` : "");
    setStatus(data.resultPath ? "Report saved. Share link created." : "Report generated. Connect Supabase for permanent share links.");

    fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "tool_report_generated", source: `tool-${tool.slug}`, subjectType: "tool", subjectId: tool.slug })
    }).catch(() => undefined);
  }

  async function share() {
    const url = resultUrl || window.location.href;
    if (navigator.share) {
      await navigator.share({ title: tool.name, text: output || tool.promise, url });
    } else {
      await navigator.clipboard.writeText(url);
      setStatus("Share link copied.");
    }
  }

  function downloadReport() {
    const text = [`${tool.name} Report`, "", output, "", resultUrl ? `Share URL: ${resultUrl}` : ""].join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${tool.slug}-report.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setStatus("Report downloaded.");
  }

  function sampleFill() {
    if (!config) return;
    const sampleValues = emptyValues(fields);
    for (const field of fields) {
      if (field.type === "number") sampleValues[field.name] = field.placeholder || "10000";
      else if (field.type === "select") sampleValues[field.name] = field.options?.[1] || "";
      else sampleValues[field.name] = field.name.toLowerCase().includes("resume") ? config.sample : field.placeholder || config.sample;
    }
    setValues(sampleValues);
    setStatus("Sample loaded.");
  }

  return (
    <div className="glass rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-electric">{config?.badge || "Free AI growth tool"}</p>
          <p className="mt-1 text-sm text-white/58">Generate a useful report, capture demand, and create a share loop.</p>
        </div>
        {config ? (
          <button onClick={sampleFill} className="rounded-lg border border-white/12 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10">
            Use sample
          </button>
        ) : null}
      </div>

      {fields.some((field) => field.name.toLowerCase().includes("resume")) ? (
        <label className="mt-5 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/18 bg-white/7 px-4 py-4 text-sm text-white/70 hover:bg-white/10">
          <FileText size={18} />
          Upload text resume (.txt / .md)
          <input type="file" accept=".txt,.md,.text" className="hidden" onChange={(event) => uploadTextFile(event.target.files?.[0])} />
        </label>
      ) : null}

      <div className="mt-5 grid gap-4">
        {fields.map((field) => (
          <label key={field.name} className="grid gap-2">
            <span className="text-sm font-semibold text-white/78">
              {field.label} {field.required ? <span className="text-ember">*</span> : null}
            </span>
            {field.type === "textarea" ? (
              <textarea
                value={values[field.name] || ""}
                onChange={(event) => update(field.name, event.target.value)}
                rows={7}
                placeholder={field.placeholder}
                className="w-full rounded-lg border border-white/10 bg-white/8 px-4 py-3 outline-none focus:border-electric"
              />
            ) : field.type === "select" ? (
              <select
                value={values[field.name] || ""}
                onChange={(event) => update(field.name, event.target.value)}
                className="rounded-lg border border-white/10 bg-ink px-4 py-3 outline-none focus:border-electric"
              >
                <option value="">{field.placeholder || "Select"}</option>
                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                value={values[field.name] || ""}
                onChange={(event) => update(field.name, event.target.value)}
                type={field.type}
                placeholder={field.placeholder}
                className="rounded-lg border border-white/10 bg-white/8 px-4 py-3 outline-none focus:border-electric"
              />
            )}
          </label>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button onClick={runTool} className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 font-semibold text-ink hover:bg-electric">
          <Send size={16} /> Generate Report
        </button>
        <button onClick={share} disabled={!output} className="inline-flex items-center gap-2 rounded-lg border border-white/12 px-4 py-2 font-semibold text-white hover:bg-white/10 disabled:opacity-50">
          <Share2 size={16} /> Share
        </button>
        <button onClick={downloadReport} disabled={!output} className="inline-flex items-center gap-2 rounded-lg border border-white/12 px-4 py-2 font-semibold text-white hover:bg-white/10 disabled:opacity-50">
          <Download size={16} /> Download
        </button>
      </div>

      {status ? <p className="mt-3 text-sm text-white/58">{status}</p> : null}

      {output ? (
        <div className="mt-5 rounded-lg border border-signal/25 bg-signal/10 p-4">
          <p className="text-sm font-semibold text-signal">{tool.outputLabel}</p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-6 text-white/76">{output}</pre>
          {resultUrl ? (
            <a href={resultUrl} className="mt-4 inline-flex text-sm font-semibold text-signal hover:text-white">
              Open shareable result
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
