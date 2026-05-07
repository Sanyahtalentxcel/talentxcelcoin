import { viralTools } from "@/lib/growth-machine";

export type ToolFields = Record<string, string>;

function words(input: string) {
  return input.split(/\s+/).filter(Boolean);
}

function lower(input: string) {
  return input.toLowerCase();
}

function uniqueList(items: string[]) {
  return Array.from(new Set(items.map((item) => item.trim()).filter(Boolean)));
}

function keywordList(input = "") {
  return uniqueList(input.split(/[,;\n]/).map((item) => item.trim().toLowerCase()));
}

function countMatches(input: string, signals: string[]) {
  const text = lower(input);
  return signals.filter((signal) => text.includes(signal.toLowerCase())).length;
}

function scoreBand(score: number) {
  if (score >= 82) return "Strong";
  if (score >= 65) return "Improving";
  if (score >= 45) return "Weak";
  return "Critical";
}

function formatBullets(items: string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

function atsReport(input: string, fields: ToolFields) {
  const targetRole = fields.targetRole || "target role";
  const keywords = keywordList(fields.jobKeywords);
  const sections = ["education", "experience", "skills", "projects", "certifications", "summary"];
  const actionVerbs = ["built", "managed", "led", "created", "improved", "optimized", "increased", "reduced", "launched", "designed"];
  const metrics = input.match(/\d+[%+]?/g) || [];
  const presentSections = sections.filter((section) => lower(input).includes(section));
  const presentKeywords = keywords.filter((keyword) => lower(input).includes(keyword));
  const missingKeywords = keywords.filter((keyword) => !lower(input).includes(keyword));
  const wordCount = words(input).length;

  let score = 35;
  score += Math.min(18, presentSections.length * 3);
  score += Math.min(20, countMatches(input, actionVerbs) * 4);
  score += Math.min(18, metrics.length * 3);
  score += keywords.length ? Math.round((presentKeywords.length / keywords.length) * 20) : 8;
  if (wordCount >= 220 && wordCount <= 850) score += 9;
  if (wordCount < 120) score -= 12;
  score = Math.max(18, Math.min(96, score));

  return [
    `ATS readiness score: ${score}/100 (${scoreBand(score)})`,
    `Target role: ${targetRole}`,
    `Resume length: ${wordCount} words`,
    "",
    "What is working:",
    formatBullets([
      presentSections.length ? `Detected sections: ${presentSections.join(", ")}` : "Some structure is present, but section labels need work.",
      metrics.length ? `Found measurable signals: ${metrics.slice(0, 6).join(", ")}` : "Add measurable outcomes like percentages, counts, revenue, time saved, or project size.",
      presentKeywords.length ? `Matched keywords: ${presentKeywords.join(", ")}` : "No target-role keywords were clearly matched."
    ]),
    "",
    "Fix now:",
    formatBullets([
      missingKeywords.length ? `Add missing keywords naturally: ${missingKeywords.slice(0, 10).join(", ")}` : "Keep keywords natural. Do not stuff them.",
      "Start bullets with action verbs and end with measurable impact.",
      "Use standard headings: Summary, Skills, Experience, Projects, Education.",
      "Avoid tables, icons, dense columns, and graphics for ATS uploads."
    ]),
    "",
    "TalentXcel CTA: turn this into a structured TalentXcel profile and apply with a recruiter-ready summary."
  ].join("\n");
}

function resumeRoast(input: string, fields: ToolFields) {
  const tone = fields.tone || "Balanced";
  const wordCount = words(input).length;
  const hasMetrics = /\d+[%+]?/.test(input);
  const hasProjects = lower(input).includes("project");
  const hasGenericObjective = lower(input).includes("challenging position") || lower(input).includes("seeking an opportunity");

  const roast =
    tone === "Spicy"
      ? "This resume is trying to get hired using invisible ink. The potential is there, but the proof is hiding."
      : tone === "Professional"
        ? "The resume has useful raw material, but the positioning is not yet strong enough for a competitive shortlisting process."
        : "This resume has ingredients, but right now it is serving recruiter soup without enough spice or structure.";

  return [
    "Resume roast:",
    roast,
    "",
    "Strengths:",
    formatBullets([
      hasProjects ? "Projects are mentioned, which gives recruiters proof to inspect." : "There is room to add project proof quickly.",
      hasMetrics ? "Some measurable details are present." : "The resume can become much stronger by adding numbers.",
      wordCount > 180 ? "There is enough material to reshape into a stronger resume." : "The resume is short, which makes improvement faster."
    ]),
    "",
    "Weak spots:",
    formatBullets([
      hasGenericObjective ? "The objective sounds generic and should be replaced with a sharp profile summary." : "The opening summary should still become more outcome-driven.",
      "Skills need to be connected to projects or results.",
      "Recruiters need clearer proof of impact, not just responsibility lists."
    ]),
    "",
    "Rewrite formula:",
    "Built/managed/improved [thing] using [skill/tool], resulting in [number/outcome].",
    "",
    "Social-ready share line:",
    "I ran my resume through TalentXcel's AI Resume Roast. It hurt a little, but the fixes are useful."
  ].join("\n");
}

function headlineReport(input: string, fields: ToolFields) {
  const audience = fields.targetAudience || "Recruiters";
  const proof = fields.proof || "project-driven proof";
  const base = input.replace(/\s+/g, " ").trim();
  const role = base || "AI-ready talent";

  return [
    "Optimized LinkedIn headline options:",
    "",
    `Recruiter-focused: ${role} | ${proof} | Open to high-growth opportunities`,
    `Fresher-focused: ${role} building proof through projects, skills and measurable outcomes`,
    `Creator/community-focused: ${role} sharing practical lessons on careers, AI and digital growth`,
    `Founder/operator-style: ${role} helping ${audience.toLowerCase()} move faster with AI-powered systems`,
    "",
    "Best pick:",
    audience === "Recruiters"
      ? `Use the recruiter-focused version and add exact skill keywords recruiters search for.`
      : `Use the version that matches ${audience} and keep the first 45 characters extremely clear.`,
    "",
    "TalentXcel CTA: use this headline on LinkedIn, TalentXcel profile and CHATR community bio."
  ].join("\n");
}

function readinessValue(value = "") {
  const map: Record<string, number> = {
    Manual: 15,
    Spreadsheets: 35,
    CRM: 65,
    "Automated CRM": 90,
    "Notice board": 15,
    "WhatsApp groups": 35,
    "Email + WhatsApp": 55,
    "Centralized platform": 85,
    "Placement software": 65,
    "Integrated analytics": 90,
    None: 10,
    "Basic reports": 35,
    Dashboards: 70,
    "Predictive insights": 92
  };
  return map[value] ?? 35;
}

function collegeReadinessReport(fields: ToolFields) {
  const dimensions = [
    ["Admissions", readinessValue(fields.admissionsSystem)],
    ["Student communication", readinessValue(fields.studentCommunication)],
    ["Placement tracking", readinessValue(fields.placementTracking)],
    ["Analytics", readinessValue(fields.analytics)]
  ] as const;
  const score = Math.round(dimensions.reduce((sum, [, value]) => sum + value, 0) / dimensions.length);
  const weak = dimensions.filter(([, value]) => value < 55).map(([name]) => name);

  return [
    `College AI readiness score: ${score}/100 (${scoreBand(score)})`,
    `Institution: ${fields.institutionName || "Not provided"}`,
    "",
    "Dimension scores:",
    formatBullets(dimensions.map(([name, value]) => `${name}: ${value}/100`)),
    "",
    "Highest-impact fixes:",
    formatBullets([
      weak.length ? `Fix weakest systems first: ${weak.join(", ")}` : "Your basics are healthy. Move toward predictive insights and integrated workflows.",
      "Centralize admission inquiries and source attribution.",
      "Create one student communication layer instead of scattered groups.",
      "Track placement pipeline from student readiness to employer outcome."
    ]),
    "",
    "CollegeOS CTA: book a demo and convert this into a 30-day AI modernization roadmap."
  ].join("\n");
}

function truckProfitReport(fields: ToolFields) {
  const revenue = Number(fields.monthlyRevenue || 0);
  const fuel = Number(fields.fuelCost || 0);
  const toll = Number(fields.tollCost || 0);
  const driver = Number(fields.driverCost || 0);
  const maintenance = Number(fields.maintenanceCost || 0);
  const trips = Number(fields.tripsPerMonth || 0);
  const totalCost = fuel + toll + driver + maintenance;
  const profit = revenue - totalCost;
  const margin = revenue > 0 ? Math.round((profit / revenue) * 100) : 0;
  const profitPerTrip = trips > 0 ? Math.round(profit / trips) : 0;

  return [
    `Estimated monthly profit: Rs ${Math.round(profit).toLocaleString("en-IN")}`,
    `Estimated margin: ${margin}%`,
    trips > 0 ? `Estimated profit per trip: Rs ${profitPerTrip.toLocaleString("en-IN")}` : "Trips per month not provided.",
    "",
    "Cost breakdown:",
    formatBullets([
      `Revenue: Rs ${revenue.toLocaleString("en-IN")}`,
      `Fuel: Rs ${fuel.toLocaleString("en-IN")}`,
      `Toll: Rs ${toll.toLocaleString("en-IN")}`,
      `Driver: Rs ${driver.toLocaleString("en-IN")}`,
      `Maintenance: Rs ${maintenance.toLocaleString("en-IN")}`,
      `Total cost: Rs ${totalCost.toLocaleString("en-IN")}`
    ]),
    "",
    "Fix now:",
    formatBullets([
      margin < 18 ? "Margin is thin. Audit fuel leakage, unpaid waiting time, toll planning and empty return trips." : "Margin is workable. Improve dispatch visibility and repeat customer tracking.",
      "Track every trip with route, fuel, toll, driver, customer and payment status.",
      "Separate fixed and variable costs before adding more vehicles."
    ]),
    "",
    "Trucxel CTA: convert this calculator into an operator dashboard and demo workflow."
  ].join("\n");
}

export function runGrowthTool(toolSlug: string, rawInput: string, fields: ToolFields = {}) {
  const tool = viralTools.find((item) => item.slug === toolSlug);
  if (!tool) return null;

  const input = rawInput.trim();
  if (toolSlug === "ats-score-checker") return atsReport(fields.resumeText || input, fields);
  if (toolSlug === "ai-resume-roast") return resumeRoast(fields.resumeText || input, fields);
  if (toolSlug === "linkedin-headline-optimizer") return headlineReport(fields.currentHeadline || input, fields);
  if (toolSlug === "college-ai-readiness-score") return collegeReadinessReport(fields);
  if (toolSlug === "truck-profit-calculator") return truckProfitReport(fields);

  const count = words(input).length;
  const baseNote = input ? `Input reviewed: ${count} words.` : "No meaningful input was provided.";

  if (toolSlug === "ai-bio-generator") {
    return [
      "Short bio:",
      `${input || "AI builder"} focused on careers, communities, colleges and digital growth systems.`,
      "Sharper version:",
      "Building TalentXcel: an AI operating layer for careers, colleges, communication, logistics and communities.",
      "CHATR CTA: use this bio to launch a public community profile."
    ].join("\n");
  }

  if (toolSlug === "networking-icebreaker-generator") {
    return [
      "Icebreaker 1:",
      `Hi, I saw your work around ${input || "AI and growth"}. I am building TalentXcel and would value your view on where this market is moving.`,
      "Icebreaker 2:",
      `Your experience with ${input || "digital platforms"} stood out. Can I share a 2-minute TalentXcel idea and get your blunt feedback?`,
      "Follow-up: keep it specific, respectful and permission-based."
    ].join("\n");
  }

  if (toolSlug === "ai-career-predictor") {
    return [
      "Career direction:",
      "Based on your input, start with one primary track, one proof project and one public profile.",
      "Recommended tracks: AI operations, growth marketing, frontend/product engineering, campus community building or business development.",
      "TalentXcel CTA: create a career profile and map your next 30 days."
    ].join("\n");
  }

  return [
    `${tool.name} result`,
    baseNote,
    "Your current positioning needs one sharper outcome, one audience and one proof point.",
    "Rewrite using this formula: I help [audience] achieve [outcome] using [skill/system], proven by [project/result].",
    "TalentXcel CTA: convert this into a public profile, community post or demo funnel."
  ].join("\n");
}
