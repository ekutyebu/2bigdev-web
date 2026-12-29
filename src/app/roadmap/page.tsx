import { CheckCircle2, Clock, Layers, Rocket } from "lucide-react";

const STAGES = [
  {
    stage: "Stage 1 • Now Live",
    badge: "bg-emerald-500/20 text-emerald-300",
    title: "LibreOffice AI Copilot & Theme Studio Extension",
    desc: "Fast, privacy-first extension focusing on LibreOffice Writer with universal AI connectivity and zero-knowledge storage.",
    items: [
      { done: true, text: "Docked AI Copilot & Copilot Theme Sidebar (Ubuntu, macOS, MS Office 365 Ribbon)" },
      { done: true, text: "Universal BYOK auto-detection (OpenAI, Claude, Gemini, Groq, Ollama & 10+ more)" },
      { done: true, text: "Portable History Folder backup & Personal DB Linking (BYODB)" },
      { done: true, text: "Zero-Knowledge no-server-history privacy split & mandatory auth" },
      { done: true, text: "Voice dictation, image/doc upload, LanguageTool proofreading & MCP server" },
    ],
  },
  {
    stage: "Stage 2 • Upcoming",
    badge: "bg-amber-500/20 text-amber-300",
    title: "Full LibreOffice Suite Integration",
    desc: "Expanding deep context-aware AI copilots beyond Writer into every single application in the LibreOffice pack.",
    items: [
      { done: false, text: "Calc (Spreadsheets): Formula explainer, natural-language formula builder & data cleaning" },
      { done: false, text: "Impress (Presentations): Multi-slide deck generator, layouts & speaker notes" },
      { done: false, text: "Base / Access Databases: SQL query assistant, table designer & schema migration" },
      { done: false, text: "Draw & Math: Diagram generation & photo-to-formula LaTeX conversion" },
      { done: false, text: "MS Office (.docx/.xlsx/.pptx) round-trip compatibility checker & Linux offline voice" },
    ],
  },
  {
    stage: "Stage 3 • Long-Term Vision",
    badge: "bg-purple-500/20 text-purple-300",
    title: "2BigDev AI-Native LibreOffice Fork & Desktop Installers",
    desc: "Forking and modernizing LibreOffice's open-source core so AI, theming, and speed are native at the engine level.",
    items: [
      { done: false, text: "Deep C++/UNO UI overhaul for ultra-smooth, modern desktop aesthetics" },
      { done: false, text: "First-class native AI agent runtime with real-time token streaming everywhere" },
      { done: false, text: "Full code ownership for rapid innovation & enterprise customization" },
      { done: false, text: "Downloadable desktop installers: Ubuntu/Linux (.AppImage/.deb), Windows (.exe/.msi), macOS (.dmg)" },
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#e95420]">
          <Rocket className="h-3.5 w-3.5" />
          Product Roadmap
        </p>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          From Writer Extension to Full AI-Native Office Suite
        </h1>
        <p className="max-w-2xl text-sm text-[#d4c8d2] sm:text-base">
          This extension is only the beginning. Here is how <strong>2BigDev</strong> plans to bring open-source AI power to the entire LibreOffice pack and beyond.
        </p>
      </div>

      <div className="space-y-6">
        {STAGES.map((st) => (
          <section key={st.stage} className="ubuntu-window space-y-4 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${st.badge}`}>
                <Layers className="h-3.5 w-3.5" />
                {st.stage}
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">{st.title}</h2>
            <p className="text-sm text-[#c6b9c4]">{st.desc}</p>
            <ul className="space-y-2.5 pt-2">
              {st.items.map((item) => (
                <li key={item.text} className="flex items-start gap-2.5 text-xs text-[#e8dee6] sm:text-sm">
                  {item.done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#e95420]" />
                  )}
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
