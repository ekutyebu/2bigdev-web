import { Heart, Rocket, ShieldCheck, Users } from "lucide-react";
import { REPO_URL } from "@/lib/github";

const TIERS = [
  { name: "Supporter", price: "$5 / mo", perks: ["Name listed in SPONSORS.md", "Covers cloud demo API & DB costs"] },
  { name: "Power User", price: "$15 / mo", perks: ["Priority issue & feature triage", "Vote on new OS/IDE theme presets"] },
  { name: "Team / Studio", price: "$50 / mo", perks: ["Logo in SPONSORS.md & release notes", "Custom corporate LibreOffice theme preset"] },
  { name: "Gold / Enterprise", price: "$250+ / mo", perks: ["Prominent README & website logo", "Direct roadmap & private deployment consulting"] },
];

export default function SponsorsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e95420]">
          <Heart className="h-3.5 w-3.5" />
          Sponsor 2BigDev
        </p>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          Fund Open-Source, Privacy-First Office AI
        </h1>
        <p className="max-w-2xl text-sm text-[#d4c8d2] sm:text-base">
          Your sponsorship keeps the free cloud demo online, accelerates full-suite LibreOffice support (Calc, Impress, Base), and funds our path toward downloadable AI-native desktop installers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((tier) => (
          <div key={tier.name} className="ubuntu-window ubuntu-card-3d flex flex-col justify-between p-5">
            <div>
              <h2 className="text-lg font-extrabold text-white">{tier.name}</h2>
              <p className="mt-1 text-2xl font-extrabold text-[#ff8f66]">{tier.price}</p>
              <ul className="mt-4 space-y-2 text-xs text-[#d4c8d2] list-disc pl-4">
                {tier.perks.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <a
              href={`${REPO_URL}/blob/main/SPONSORS.md`}
              target="_blank"
              rel="noreferrer"
              className="ubuntu-btn-primary mt-6 inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-bold"
            >
              Choose {tier.name}
            </a>
          </div>
        ))}
      </div>

      <section className="ubuntu-glass grid grid-cols-1 gap-4 rounded-2xl p-6 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, title: "35% Infrastructure", text: "Free zero-setup Render API, Neon PostgreSQL, and Cloud Ollama hosting." },
          { icon: Rocket, title: "40% Core R&D", text: "Calc, Impress, Base, Draw, Math & future AI-native LibreOffice fork." },
          { icon: Users, title: "25% QA & Bounties", text: "Cross-platform Ubuntu/Windows/macOS testing and community contributor rewards." },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="space-y-1.5">
              <Icon className="h-5 w-5 text-[#e95420]" />
              <h3 className="text-sm font-bold text-white">{item.title}</h3>
              <p className="text-xs text-[#c6b9c4]">{item.text}</p>
            </div>
          );
        })}
      </section>

      <div className="flex flex-wrap gap-3 text-xs font-bold">
        <a href="https://github.com/sponsors/ekutyebu" target="_blank" rel="noreferrer" className="ubuntu-btn-primary rounded-xl px-5 py-2.5">
          GitHub Sponsors
        </a>
        <a href="https://opencollective.com/lo-ai-copilot" target="_blank" rel="noreferrer" className="rounded-xl border border-white/18 bg-white/5 px-5 py-2.5 text-white hover:bg-white/10">
          Open Collective
        </a>
        <a href="https://polar.sh/ekutyebu" target="_blank" rel="noreferrer" className="rounded-xl border border-white/18 bg-white/5 px-5 py-2.5 text-white hover:bg-white/10">
          Polar.sh
        </a>
        <a href="https://ko-fi.com/2bigdev" target="_blank" rel="noreferrer" className="rounded-xl border border-white/18 bg-white/5 px-5 py-2.5 text-white hover:bg-white/10">
          Ko-fi
        </a>
      </div>
    </div>
  );
}
