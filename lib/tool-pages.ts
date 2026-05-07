export type ToolField = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "select";
  placeholder?: string;
  required?: boolean;
  options?: string[];
};

export type ToolPageConfig = {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  badge: string;
  fields: ToolField[];
  faqs: { question: string; answer: string }[];
  sample: string;
};

export const toolPageConfigs: Record<string, ToolPageConfig> = {
  "ats-score-checker": {
    slug: "ats-score-checker",
    seoTitle: "Free ATS Score Checker for Students and Freshers in India",
    seoDescription:
      "Check your resume ATS readiness, missing keywords, formatting gaps, and recruiter-fit score with TalentXcel's free ATS score checker.",
    badge: "Career SEO weapon",
    fields: [
      { name: "resumeText", label: "Resume text", type: "textarea", required: true, placeholder: "Paste resume text, projects, skills, education and experience..." },
      { name: "targetRole", label: "Target role", type: "text", placeholder: "Frontend Developer, Data Analyst, HR Executive..." },
      { name: "jobKeywords", label: "Job keywords", type: "text", placeholder: "React, SQL, Excel, communication, campus hiring..." }
    ],
    faqs: [
      { question: "What is an ATS score?", answer: "An ATS score estimates whether a resume is structured and keyword-rich enough to pass applicant tracking systems and recruiter filters." },
      { question: "Is this a replacement for a recruiter?", answer: "No. It is a quick diagnostic to find formatting, keyword and clarity gaps before applying." },
      { question: "How does TalentXcel use this?", answer: "The result can become a lead into TalentXcel's career profile, resume improvement and student growth workflows." }
    ],
    sample: "React developer resume with projects, SQL, internship and measurable impact."
  },
  "ai-resume-roast": {
    slug: "ai-resume-roast",
    seoTitle: "AI Resume Roast - Funny Resume Feedback That Actually Helps",
    seoDescription:
      "Get a shareable AI resume roast with strengths, weak spots, quick fixes and social-ready feedback for students and freshers.",
    badge: "Viral career loop",
    fields: [
      { name: "resumeText", label: "Resume text", type: "textarea", required: true, placeholder: "Paste your resume text. The roast is honest, not cruel." },
      { name: "tone", label: "Roast intensity", type: "select", options: ["Balanced", "Spicy", "Professional"], placeholder: "Balanced" }
    ],
    faqs: [
      { question: "Is the roast insulting?", answer: "No. It is designed to be shareable and direct while still giving practical improvements." },
      { question: "Can students share the result?", answer: "Yes. Saved results become shareable pages when Supabase is connected." },
      { question: "What should I do after the roast?", answer: "Use the fixes to improve the resume, then join TalentXcel for profile and opportunity workflows." }
    ],
    sample: "Resume with generic objective, unclear projects and no measurable outcomes."
  },
  "linkedin-headline-optimizer": {
    slug: "linkedin-headline-optimizer",
    seoTitle: "LinkedIn Headline Optimizer for Freshers, Recruiters and Creators",
    seoDescription:
      "Generate recruiter-focused, fresher-friendly and creator-style LinkedIn headline options using TalentXcel's free optimizer.",
    badge: "Founder + student branding",
    fields: [
      { name: "currentHeadline", label: "Current headline", type: "text", required: true, placeholder: "Student | Looking for opportunities" },
      { name: "targetAudience", label: "Target audience", type: "select", options: ["Recruiters", "Founders", "Creators", "College network"], placeholder: "Recruiters" },
      { name: "proof", label: "Proof/project", type: "text", placeholder: "Built 3 React projects, managed college fest, improved leads..." }
    ],
    faqs: [
      { question: "Why optimize a LinkedIn headline?", answer: "A clear headline helps recruiters, founders and communities understand your value in seconds." },
      { question: "Does this work for freshers?", answer: "Yes. It creates options based on projects, skills and direction instead of fake seniority." },
      { question: "Where does this connect?", answer: "It routes students and creators toward TalentXcel profiles and CHATR community loops." }
    ],
    sample: "Computer Science fresher with React projects and internship experience."
  },
  "college-ai-readiness-score": {
    slug: "college-ai-readiness-score",
    seoTitle: "College AI Readiness Score for Indian Institutions",
    seoDescription:
      "Score a college's admissions, communication, placement, analytics and automation readiness with a free CollegeOS diagnostic.",
    badge: "CollegeOS lead magnet",
    fields: [
      { name: "institutionName", label: "Institution name", type: "text", placeholder: "ABC College" },
      { name: "admissionsSystem", label: "Admissions system", type: "select", options: ["Manual", "Spreadsheets", "CRM", "Automated CRM"] },
      { name: "studentCommunication", label: "Student communication", type: "select", options: ["Notice board", "WhatsApp groups", "Email + WhatsApp", "Centralized platform"] },
      { name: "placementTracking", label: "Placement tracking", type: "select", options: ["Manual", "Spreadsheets", "Placement software", "Integrated analytics"] },
      { name: "analytics", label: "Analytics maturity", type: "select", options: ["None", "Basic reports", "Dashboards", "Predictive insights"] }
    ],
    faqs: [
      { question: "Who should use this?", answer: "Principals, admissions teams, placement cells and institution operators who want a quick AI-readiness benchmark." },
      { question: "What does the score measure?", answer: "It measures admissions, communication, placement tracking, analytics and automation maturity." },
      { question: "What happens next?", answer: "The result points to CollegeOS demo workflows and a practical modernization roadmap." }
    ],
    sample: "College using WhatsApp groups and spreadsheets for admissions and placements."
  },
  "truck-profit-calculator": {
    slug: "truck-profit-calculator",
    seoTitle: "Truck Profit Calculator India - Estimate Fleet Profit and Cost Leakage",
    seoDescription:
      "Calculate truck trip revenue, fuel, toll, maintenance, driver cost and margin with a free Trucxel logistics calculator.",
    badge: "Trucxel operator funnel",
    fields: [
      { name: "monthlyRevenue", label: "Monthly revenue", type: "number", required: true, placeholder: "150000" },
      { name: "fuelCost", label: "Fuel cost", type: "number", required: true, placeholder: "55000" },
      { name: "tollCost", label: "Toll cost", type: "number", placeholder: "12000" },
      { name: "driverCost", label: "Driver cost", type: "number", placeholder: "25000" },
      { name: "maintenanceCost", label: "Maintenance cost", type: "number", placeholder: "15000" },
      { name: "tripsPerMonth", label: "Trips per month", type: "number", placeholder: "18" }
    ],
    faqs: [
      { question: "What does the calculator estimate?", answer: "It estimates monthly profit, margin, trip economics and likely leakage areas." },
      { question: "Is it accounting software?", answer: "No. It is a fast diagnostic for transport operators and a lead-in to Trucxel operations workflows." },
      { question: "What data should I enter?", answer: "Use monthly revenue, fuel, toll, driver, maintenance and trip counts for the clearest estimate." }
    ],
    sample: "Revenue 150000, fuel 55000, toll 12000, driver 25000, maintenance 15000."
  }
};

export function getToolPageConfig(slug: string) {
  return toolPageConfigs[slug];
}
