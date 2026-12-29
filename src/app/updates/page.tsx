import { Calendar, Download, ExternalLink, RefreshCw } from "lucide-react";
import { getAllReleases, REPO_URL } from "@/lib/github";

export default async function UpdatesPage() {
  const releases = await getAllReleases();

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e95420]">
          <RefreshCw className="h-3.5 w-3.5" />
          Auto-Synced Changelog
        </p>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">Latest Updates &amp; Releases</h1>
        <p className="max-w-2xl text-sm text-[#d4c8d2] sm:text-base">
          Pulled live from{" "}
          <a href={`${REPO_URL}/releases`} target="_blank" rel="noreferrer" className="font-semibold text-[#ff8f66] hover:underline">
            ekutyebu/lo-ai-copilot Releases
          </a>
          . Every time a new version is tagged on GitHub, it appears here automatically.
        </p>
      </div>

      <div className="space-y-5">
        {releases.map((rel, idx) => {
          const oxt = rel.assets.find((a) => a.name.endsWith(".oxt"));
          const dateStr = rel.published_at
            ? new Date(rel.published_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })
            : "Recent";
          return (
            <article key={rel.id} className="ubuntu-window space-y-3 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#e95420] px-3 py-0.5 font-mono text-xs font-bold text-white">
                    {rel.tag_name}
                  </span>
                  {idx === 0 && (
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                      Latest
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#b8adb6]">
                  <Calendar className="h-3.5 w-3.5" />
                  {dateStr}
                </span>
              </div>

              <h2 className="text-lg font-extrabold text-white">{rel.name || rel.tag_name}</h2>
              <p className="whitespace-pre-line text-xs leading-relaxed text-[#d4c8d2] sm:text-sm">
                {(rel.body || "Release notes available on GitHub.").slice(0, 900)}
              </p>

              <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold">
                {oxt && (
                  <a href={oxt.browser_download_url} className="ubuntu-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2">
                    <Download className="h-3.5 w-3.5" />
                    Download {oxt.name}
                  </a>
                )}
                <a
                  href={rel.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-white hover:bg-white/10"
                >
                  View on GitHub <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
