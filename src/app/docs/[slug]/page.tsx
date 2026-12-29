import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import CodeBlock from "@/components/CodeBlock";
import { DOC_PAGES } from "@/lib/docs";

export function generateStaticParams() {
  return DOC_PAGES.map((p) => ({ slug: p.slug }));
}

export default async function DocDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = DOC_PAGES.find((p) => p.slug === slug);
  if (!page) return notFound();

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
      <aside className="lg:col-span-3">
        <div className="ubuntu-glass sticky top-24 space-y-2 rounded-2xl p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#ffd2c1]">
            <BookOpen className="h-3.5 w-3.5 text-[#e95420]" />
            All Guides
          </p>
          {DOC_PAGES.map((item) => {
            const active = item.slug === page.slug;
            return (
              <Link
                key={item.slug}
                href={`/docs/${item.slug}`}
                className={`block rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  active ? "bg-[#e95420] text-white" : "text-[#d4c8d2] hover:bg-white/10"
                }`}
              >
                {item.title}
              </Link>
            );
          })}
        </div>
      </aside>

      <article className="ubuntu-window space-y-8 p-6 sm:p-8 lg:col-span-9">
        <div className="space-y-3 border-b border-white/10 pb-6">
          <Link href="/docs" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff8f66] hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Documentation Hub
          </Link>
          <p className="text-xs font-bold uppercase tracking-wider text-[#b8adb6]">
            {page.category} • {page.readTime} read
          </p>
          <h1 className="text-2xl font-extrabold text-white sm:text-4xl">{page.title}</h1>
          <p className="text-sm text-[#d4c8d2] sm:text-base">{page.summary}</p>
        </div>

        <div className="space-y-8">
          {page.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-lg font-extrabold text-white sm:text-xl">{sec.heading}</h2>
              <p className="text-sm leading-relaxed text-[#d4c8d2]">{sec.body}</p>
              {sec.bullets && (
                <ul className="space-y-2 pl-5 text-sm text-[#e4dae2] list-disc">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.code && <CodeBlock title={sec.code.title} content={sec.code.content} />}
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
