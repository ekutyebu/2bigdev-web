import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Database,
  Download,
  KeyRound,
  Layers,
  Mic,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import Hero3D from "@/components/Hero3D";
import CodeBlock from "@/components/CodeBlock";
import { getRepoStats, REPO_URL, STORE_URL } from "@/lib/github";

const SUITE_MODULES = [
  { name: "Writer", status: "Active (v3.12.2)", desc: "Proposals, format-aware edits, proofreading, voice & vision drafting." },
  { name: "Calc", status: "Expanding Next", desc: "Plain-English formula builder, formula explainer, safe data cleaning." },
  { name: "Impress", status: "Expanding Next", desc: "Slide deck architect, bullet distillation, and speaker notes generator." },
  { name: "Base / Access", status: "Planned (Stage 2)", desc: "Natural-language SQL queries, schema builder & Access migration helper." },
  { name: "Draw", status: "Planned (Stage 2)", desc: "Diagram outlines, flowcharts, and layout theme synchronization." },
  { name: "Math", status: "Planned (Stage 2)", desc: "Equation generation from text or photos into native LibreOffice formulas." },
];

const HIGHLIGHTS = [
  {
    icon: KeyRound,
    title: "Universal BYOK (14+ Agents)",
    text: "Paste any key from OpenAI, Claude, Gemini, Groq, OpenRouter, Grok, DeepSeek, Mistral, HF, or local Ollama — auto-detected in one click.",
  },
  {
    icon: Database,
    title: "Portable History & BYODB",
    text: "Save history in any folder on your PC (easy copy/restore migration) or link your own SQLite, Postgres, MySQL, Turso, or MongoDB.",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Knowledge Privacy",
    text: "Account auth stays secure while your prompts, history, and API keys are never logged, monitored, or shared with 2BigDev.",
  },
  {
    icon: Palette,
    title: "1-Click OS & MS Office Themes",
    text: "Switch LibreOffice to Ubuntu Yaru, macOS Sonoma, or Microsoft Office 365 (with Tabbed Ribbon UI) in a single click.",
  },
  {
    icon: Mic,
    title: "Voice, Vision & Proofreading",
    text: "Dictate prompts locally, attach images or documents for Q&A, and check grammar with local LanguageTool integration.",
  },
  {
    icon: Cpu,
    title: "Road to Native AI Fork",
    text: "Starting as an extension, growing across every LibreOffice app, and evolving into 2BigDev's own AI-native open-source office suite.",
  },
];

export default async function HomePage() {
  const stats = await getRepoStats();
  const latestTag = stats.latestRelease?.tag_name ?? "v3.12.2";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      {/* Hero Section */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#e95420]/40 bg-[#e95420]/15 px-3 py-1 text-xs font-semibold text-[#ffd2c1]">
            <Sparkles className="h-3.5 w-3.5 text-[#e95420]" />
            <span>2BigDev Studio • Latest Release {latestTag}</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            The Open-Source,{" "}
            <span className="text-gradient-ubuntu">Privacy-First AI</span>{" "}
            Office Revolution
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-[#d4c8d2] sm:text-base">
            Built by <strong>2BigDev</strong> — starting with{" "}
            <strong>LibreOffice AI Copilot &amp; Theme Studio</strong>, expanding
            across <strong>Writer, Calc, Impress, Base, Draw &amp; Math</strong>,
            and laying the foundation for a full AI-native open-source office suite.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/download"
              className="ubuntu-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
            >
              <Download className="h-4 w-4" />
              Download {latestTag} (.oxt)
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/18 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <BookOpen className="h-4 w-4 text-[#ffd2c1]" />
              Read Documentation
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-[#b8adb6]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              {stats.license} Open Source
            </span>
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
              <Star className="h-3.5 w-3.5 text-amber-400" />
              {stats.stars} GitHub Stars
            </a>
            <a href={STORE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">
              LibreOffice Store <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <Hero3D />
        </div>
      </section>

      {/* Live Screenshot + Ubuntu Terminal Quick Install */}
      <section className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="ubuntu-window overflow-hidden lg:col-span-7">
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#181118] px-3 py-2 text-[11px] text-[#b8adb6]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e95420]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#eab308]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
            <span className="ml-2 font-mono">LibreOffice Writer — AI Copilot Sidebar</span>
          </div>
          <img
            src="/images/screenshot_writer_copilot.png"
            alt="LibreOffice AI Copilot Sidebar in Writer"
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="ubuntu-glass rounded-2xl p-6">
            <h2 className="text-xl font-extrabold text-white">Install in 30 Seconds</h2>
            <p className="mt-2 text-sm text-[#c9bcc7]">
              Works out of the box on <strong>Ubuntu Linux</strong>, <strong>Windows</strong>, and <strong>macOS</strong> — with optional zero-setup Cloud Demo or your own API key &amp; database.
            </p>
            <div className="mt-4 space-y-3">
              <CodeBlock
                title="Ubuntu / Linux Terminal"
                content={`wget https://github.com/ekutyebu/lo-ai-copilot/releases/latest/download/lo-ai-copilot.oxt\nunopkg add -f lo-ai-copilot.oxt`}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
              <Link href="/download" className="text-[#ff8f66] hover:underline">
                Windows &amp; macOS instructions →
              </Link>
              <Link href="/trust" className="text-[#c9bcc7] hover:text-white hover:underline">
                Verify Zero-Knowledge Privacy →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="mt-20">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e95420]">Why 2BigDev</p>
          <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
            Everything Proprietary Copilots Lock Behind Subscriptions
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="ubuntu-glass ubuntu-card-3d rounded-2xl p-5">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e95420]/18 text-[#ff8f66]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#c6b9c4] sm:text-sm">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full LibreOffice Suite Vision */}
      <section className="mt-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e95420]">
              <Layers className="h-3.5 w-3.5" />
              Full Office Suite Trajectory
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
              Not Just Writer — The Entire LibreOffice Pack
            </h2>
          </div>
          <Link href="/roadmap" className="text-sm font-bold text-[#ff8f66] hover:underline">
            Explore Full 3-Stage Roadmap →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUITE_MODULES.map((mod) => (
            <div key={mod.name} className="ubuntu-window p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-white">{mod.name}</h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    mod.status.startsWith("Active")
                      ? "bg-emerald-500/20 text-emerald-300"
                      : mod.status.startsWith("Expanding")
                      ? "bg-amber-500/20 text-amber-300"
                      : "bg-purple-500/20 text-purple-300"
                  }`}
                >
                  {mod.status}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#bfb2bd] sm:text-sm">{mod.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
