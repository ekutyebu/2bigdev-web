import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { DOC_PAGES } from "@/lib/docs";

export default function DocsIndexPage() {
  const categories = Array.from(new Set(DOC_PAGES.map((p) => p.category)));

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e95420]">
          <BookOpen className="h-3.5 w-3.5" />
          Documentation Hub
        </p>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          Learn LibreOffice AI Copilot Start to Finish
        </h1>
        <p className="max-w-2xl text-sm text-[#d4c8d2] sm:text-base">
          Step-by-step guides for installation, Universal BYOK API keys, Portable History PC migration, Personal DB linking (BYODB), 1-click theming, and developer MCP integration.
        </p>
      </div>

      <div className="space-y-10">
        {categories.map((cat) => (
          <section key={cat} className="space-y-4">
            <h2 className="border-b border-white/10 pb-2 text-lg font-extrabold text-white">{cat}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DOC_PAGES.filter((p) => p.category === cat).map((page) => (
                <Link
                  key={page.slug}
                  href={`/docs/${page.slug}`}
                  className="ubuntu-glass ubuntu-card-3d flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#b8adb6]">
                      <span className="font-semibold text-[#ffd2c1]">{page.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {page.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-white">{page.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#c6b9c4] sm:text-sm">{page.summary}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#ff8f66]">
                    Read guide <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
