import Link from "next/link";
import { Download, ExternalLink, Laptop, Monitor, Package, ShieldCheck, Terminal } from "lucide-react";
import CodeBlock from "@/components/CodeBlock";
import { getRepoStats, REPO_URL, STORE_URL } from "@/lib/github";

export default async function DownloadPage() {
  const stats = await getRepoStats();
  const rel = stats.latestRelease;
  const oxtAsset = rel?.assets.find((a) => a.name.endsWith(".oxt"));
  const oxtUrl = oxtAsset?.browser_download_url ?? `${REPO_URL}/releases/latest/download/lo-ai-copilot.oxt`;
  const sizeKb = oxtAsset ? Math.round(oxtAsset.size / 1024) : 209;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e95420]">
          <Download className="h-3.5 w-3.5" />
          Download Center
        </p>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          Get LibreOffice AI Copilot ({rel?.tag_name ?? "v3.12.2"})
        </h1>
        <p className="max-w-2xl text-sm text-[#d4c8d2] sm:text-base">
          Choose the extension package (`.oxt`) today — compatible with <strong>Ubuntu/Linux</strong>, <strong>Windows 10/11</strong>, and <strong>macOS</strong>. Full standalone desktop installers are on the roadmap below.
        </p>
      </div>

      {/* Primary Download Card */}
      <section className="ubuntu-window grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Latest Stable • MIT License • {sizeKb} KB
          </div>
          <h2 className="text-2xl font-extrabold text-white">{rel?.name ?? "v3.12.2"}</h2>
          <p className="text-xs leading-relaxed text-[#c6b9c4] sm:text-sm">
            Includes Portable History Folder backup, Personal DB (BYODB), Universal BYOK auto-detection (OpenAI, Claude, Gemini, Groq, Ollama, etc.), Voice &amp; Vision tools, and 1-Click OS &amp; MS Office 365 Themes.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
            <a href={oxtUrl} className="ubuntu-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold">
              <Download className="h-4 w-4" />
              Direct Download lo-ai-copilot.oxt
            </a>
            <a
              href={STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/18 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              LibreOffice Extensions Store <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <CodeBlock
            title="Ubuntu / Debian Install"
            content={`wget ${oxtUrl}\nunopkg add -f lo-ai-copilot.oxt`}
          />
          <CodeBlock
            title="Windows PowerShell Install"
            content={`Invoke-WebRequest "${oxtUrl}" -OutFile lo-ai-copilot.oxt\n& "C:\\Program Files\\LibreOffice\\program\\unopkg.com" add -f .\\lo-ai-copilot.oxt`}
          />
        </div>
      </section>

      {/* Future Standalone Desktop Software */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">
              Upcoming Downloadable Desktop Software (Stage 3)
            </h2>
            <p className="text-xs text-[#b8adb6] sm:text-sm">
              Dedicated 2BigDev AI-Native Office installers built directly on our open-source fork.
            </p>
          </div>
          <Link href="/roadmap" className="text-xs font-bold text-[#ff8f66] hover:underline">
            See Stage 3 Milestones →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Terminal, os: "Ubuntu / Linux", formats: ".AppImage • .deb • Flatpak" },
            { icon: Monitor, os: "Windows 10 / 11", formats: ".exe Installer • .msi Enterprise" },
            { icon: Laptop, os: "macOS (Apple Silicon / Intel)", formats: ".dmg Universal Binary" },
          ].map((pkg) => {
            const Icon = pkg.icon;
            return (
              <div key={pkg.os} className="ubuntu-glass rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-[#e95420]" />
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-[#ffd2c1]">
                    Coming Soon
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white">{pkg.os}</h3>
                <p className="mt-1 font-mono text-xs text-[#b8adb6]">{pkg.formats}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="ubuntu-glass flex items-center gap-3 rounded-2xl p-5 text-xs text-[#d4c8d2] sm:text-sm">
        <Package className="h-5 w-5 shrink-0 text-[#e95420]" />
        <span>
          Need previous versions or source archives? Visit{" "}
          <a href={`${REPO_URL}/releases`} target="_blank" rel="noreferrer" className="font-bold text-[#ff8f66] hover:underline">
            GitHub Releases
          </a>
          .
        </span>
      </div>
    </div>
  );
}
