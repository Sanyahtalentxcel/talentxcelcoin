import { campaigns } from "@/lib/ecosystem";

const weekly = [
  ["Mon", "Founder POV + LinkedIn carousel", "Authority"],
  ["Tue", "Product demo reel + WhatsApp broadcast", "Activation"],
  ["Wed", "College / recruiter outreach sprint", "Leads"],
  ["Thu", "SEO article + community post", "Search"],
  ["Fri", "Case study, offer, retargeting ad", "Conversion"]
];

export function GrowthDashboard() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
      <div className="glass rounded-xl p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-electric">₹5,000/month operating model</p>
            <h3 className="mt-2 text-2xl font-semibold">Aggressive, budget-efficient growth loops</h3>
          </div>
          <span className="rounded-lg bg-signal px-3 py-2 text-sm font-bold text-ink">Bootstrap</span>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-5">
          {[
            ["₹1.5K", "Meta retargeting"],
            ["₹1.5K", "Google high intent"],
            ["₹1K", "Content tools"],
            ["₹500", "WhatsApp follow-up"],
            ["₹500", "Creative tests"]
          ].map(([amount, label]) => (
            <div key={label} className="rounded-lg border border-white/10 bg-white/7 p-3">
              <p className="text-xl font-black">{amount}</p>
              <p className="mt-1 text-xs leading-5 text-white/60">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 overflow-hidden rounded-lg border border-white/10">
          {weekly.map((row) => (
            <div key={row[0]} className="grid grid-cols-[64px_1fr_92px] border-b border-white/10 px-3 py-3 text-sm last:border-b-0">
              <span className="font-semibold text-white">{row[0]}</span>
              <span className="text-white/68">{row[1]}</span>
              <span className="text-right text-signal">{row[2]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="glass rounded-xl p-5">
        <p className="text-sm font-semibold text-electric">Campaign command center</p>
        <div className="mt-5 grid gap-3">
          {campaigns.map((campaign) => (
            <a key={campaign.slug} href={`/campaigns/${campaign.slug}`} className="rounded-lg border border-white/10 bg-white/7 p-3 transition hover:bg-white/12">
              <p className="font-semibold">{campaign.title}</p>
              <p className="mt-1 text-xs leading-5 text-white/58">{campaign.segment}</p>
              <p className="mt-2 text-sm font-semibold text-signal">{campaign.cta}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
