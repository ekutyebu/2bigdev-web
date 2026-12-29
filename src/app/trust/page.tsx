import { Database, FileCheck2, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { REPO_URL } from "@/lib/github";

export default function TrustPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e95420]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Trust &amp; Security Center
        </p>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          Zero-Knowledge Architecture &amp; Data Privacy
        </h1>
        <p className="max-w-2xl text-sm text-[#d4c8d2] sm:text-base">
          Trust is earned through transparent architecture, not promises. Every line of <strong>LibreOffice AI Copilot</strong> is MIT-licensed and inspectable on GitHub.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          {
            icon: Lock,
            title: "Zero-Knowledge History Split",
            desc: "Your account login stays on our authentication server so access remains secure. Your chat prompts, replies, and workspace names are never logged or monitored by 2BigDev.",
          },
          {
            icon: KeyRound,
            title: "Direct BYOK Calls",
            desc: "When using your own OpenAI, Claude, Gemini, Groq, OpenRouter, or Ollama key, requests travel directly from your device to your provider—never through 2BigDev servers.",
          },
          {
            icon: Database,
            title: "User-Owned Storage (Portable / BYODB)",
            desc: "Store your history in any local folder you control or link your own personal SQLite, PostgreSQL, MySQL, Turso, or MongoDB database.",
          },
          {
            icon: FileCheck2,
            title: "Human-in-the-Loop Safety",
            desc: "Every document edit requires explicit approval ('Grant Permission & Apply'). Shell/macro prompt injection and dangerous Calc formulas (WEBSERVICE, DDE, SHELL) are blocked.",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="ubuntu-glass rounded-2xl p-6">
              <Icon className="h-6 w-6 text-emerald-400" />
              <h2 className="mt-3 text-lg font-bold text-white">{card.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#c6b9c4] sm:text-sm">{card.desc}</p>
            </div>
          );
        })}
      </div>

      <section className="ubuntu-window space-y-4 p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-white">Governance, License &amp; Security Policy</h2>
        <ul className="space-y-2 text-sm text-[#d4c8d2] list-disc pl-5">
          <li><strong>License:</strong> MIT License — free to use, modify, audit, and deploy commercially or personally.</li>
          <li><strong>Authentication:</strong> JWT tokens only on disk; plaintext passwords are never saved locally.</li>
          <li><strong>Transparency:</strong> Full source code, release tags, and vulnerability disclosure guidelines are public.</li>
        </ul>
        <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold">
          <a href={`${REPO_URL}/blob/main/SECURITY.md`} target="_blank" rel="noreferrer" className="ubuntu-btn-primary rounded-lg px-4 py-2">
            Read SECURITY.md
          </a>
          <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-white hover:bg-white/10">
            View MIT License
          </a>
        </div>
      </section>
    </div>
  );
}
