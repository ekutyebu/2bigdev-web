import Link from "next/link";
import { Building2, Code2, Globe, Rocket, ShieldCheck, Users } from "lucide-react";
import { REPO_URL, STORE_URL } from "@/lib/github";

export default function CompanyPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-4">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e95420]">
          <Building2 className="h-3.5 w-3.5" />
          About 2BigDev
        </p>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          Open-Source Software Built for User Power &amp; Privacy
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[#d4c8d2] sm:text-base">
          <strong>2BigDev</strong> is an independent software studio focused on building practical, privacy-respecting open-source tools that put users back in control of their data, AI models, and desktop workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            icon: ShieldCheck,
            title: "Privacy by Architecture",
            desc: "We never monetize your documents, chat history, or API keys. Zero-knowledge storage lets you keep your work on your own computer or database.",
          },
          {
            icon: Code2,
            title: "Open Source First",
            desc: "Transparent MIT-licensed code anyone can audit, fork, theme, extend, and run on Ubuntu/Linux, Windows, and macOS.",
          },
          {
            icon: Rocket,
            title: "Built to Evolve into Desktop Apps",
            desc: "Today we ship extensions; tomorrow we aim to fork and ship full AI-native desktop installers giving users maximum power without vendor lock-in.",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="ubuntu-glass ubuntu-card-3d rounded-2xl p-6">
              <Icon className="h-6 w-6 text-[#e95420]" />
              <h2 className="mt-3 text-lg font-bold text-white">{card.title}</h2>
              <p className="mt-2 text-sm text-[#c6b9c4]">{card.desc}</p>
            </div>
          );
        })}
      </div>

      <section className="ubuntu-window p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold text-white">What We Have Built</h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
              Flagship • Live on Store
            </span>
            <h3 className="mt-2 text-lg font-bold text-white">LibreOffice AI Copilot &amp; Theme Studio</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#c6b9c4] sm:text-sm">
              Docked AI Sidebar, Universal BYOK (14+ AI providers), Portable History / BYODB, Voice &amp; Vision tools, LanguageTool proofreading, FastAPI backend, MCP server, and 1-click Ubuntu/macOS/MS Office 365 Ribbon theming.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold">
              <a href={STORE_URL} target="_blank" rel="noreferrer" className="text-[#ff8f66] hover:underline">
                Extensions Store →
              </a>
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="text-white/80 hover:underline">
                Source Code →
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-[10px] font-bold text-purple-300">
              In Development
            </span>
            <h3 className="mt-2 text-lg font-bold text-white">2BigDev AI-Native Office Suite</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#c6b9c4] sm:text-sm">
              Expanding across Writer, Calc, Impress, Base, Draw, and Math — followed by dedicated downloadable Linux (`.AppImage`/`.deb`), Windows (`.exe`), and macOS (`.dmg`) desktop builds.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold">
              <Link href="/roadmap" className="text-[#ff8f66] hover:underline">
                View Roadmap →
              </Link>
              <Link href="/sponsors" className="text-white/80 hover:underline">
                Sponsor Mission →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="ubuntu-glass flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Users className="h-5 w-5 text-[#e95420]" />
            Partner, Contribute or Sponsor
          </h2>
          <p className="text-xs text-[#c6b9c4] sm:text-sm">
            Collaborators, universities, and sponsors help keep open-source AI office tools free for everyone.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10">
            <Globe className="h-3.5 w-3.5" />
            GitHub Issues
          </a>
          <Link href="/sponsors" className="ubuntu-btn-primary inline-flex items-center rounded-lg px-4 py-2 text-xs font-bold">
            Become a Sponsor
          </Link>
        </div>
      </section>
    </div>
  );
}
