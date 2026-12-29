export interface DocSection {
  heading: string;
  body: string;
  bullets?: string[];
  code?: {
    title: string;
    content: string;
  };
}

export interface DocPage {
  slug: string;
  title: string;
  category: "Getting Started" | "Core Features" | "Privacy & Data" | "Developer";
  summary: string;
  readTime: string;
  sections: DocSection[];
}

export const DOC_PAGES: DocPage[] = [
  {
    slug: "quick-start",
    title: "Quick Start Installation",
    category: "Getting Started",
    summary: "Install lo-ai-copilot.oxt on Ubuntu/Linux, Windows, or macOS in under 2 minutes.",
    readTime: "3 min",
    sections: [
      {
        heading: "1. Download & Install the Extension",
        body: "Grab the latest lo-ai-copilot.oxt package from the Download Center or the official LibreOffice Extensions Store.",
        bullets: [
          "Open LibreOffice Writer, Calc, or Impress.",
          "Navigate to Tools → Extension Manager... → Add...",
          "Select lo-ai-copilot.oxt and accept the MIT license prompt.",
          "Close all LibreOffice windows and relaunch LibreOffice completely.",
        ],
        code: {
          title: "Ubuntu / Linux CLI Install",
          content:
            "wget https://github.com/ekutyebu/lo-ai-copilot/releases/latest/download/lo-ai-copilot.oxt\nunopkg add -f lo-ai-copilot.oxt",
        },
      },
      {
        heading: "2. Open the Sidebar & Sign In",
        body: "Press Ctrl+F5 to open the right Sidebar and click the AI Copilot icon (or Copilot Theme for 1-click OS/Office theming).",
        bullets: [
          "Sign in or create a free account inside the extension.",
          "Your chats, prompts, and BYOK API keys stay 100% private on your device or personal database.",
          "Start chatting right away with the built-in Cloud Demo or switch to your own API key in Settings (⚙).",
        ],
      },
    ],
  },
  {
    slug: "byok-providers",
    title: "Universal BYOK (Any AI Agent)",
    category: "Core Features",
    summary: "Connect OpenAI, Claude, Gemini, Groq, OpenRouter, Grok, DeepSeek, Mistral, Ollama, or any custom endpoint.",
    readTime: "4 min",
    sections: [
      {
        heading: "Auto-Detect Any API Key",
        body: "Open Settings (⚙) → Section 2 (AI Agent & API Keys), choose 'Own API Key / Local Agent (BYOK)', paste your key, and click 'Detect & Verify'.",
        bullets: [
          "OpenAI (sk-proj- / sk-) → GPT-4o, GPT-4o-mini, o3-mini",
          "Anthropic Claude (sk-ant-) → Claude 3.7 Sonnet, Claude 3.5 Haiku",
          "Google Gemini (AIza...) → Gemini 2.5 Flash, Gemini 2.5 Pro",
          "Groq (gsk_), OpenRouter (sk-or-v1-), xAI Grok (xai-), Hugging Face (hf_), Perplexity (pplx-)",
          "Custom / Local: DeepSeek, Mistral, Together AI, Fireworks, LM Studio, vLLM, and Local Ollama (http://localhost:11434)",
        ],
      },
      {
        heading: "Direct Device-to-Provider Privacy",
        body: "In BYOK mode, LibreOffice calls your chosen AI provider directly over HTTPS or localhost. Your API key and document text never pass through 2BigDev servers.",
      },
    ],
  },
  {
    slug: "portable-history-byodb",
    title: "Portable History & Personal DB (BYODB)",
    category: "Privacy & Data",
    summary: "Choose where your history lives, back it up between computers, or link your own database.",
    readTime: "4 min",
    sections: [
      {
        heading: "Move Your History Between Computers",
        body: "Open Settings (⚙) → Section 3 (History Backup & Personal DB) and click Browse... to select any folder (e.g., Documents/CopilotHistory, USB drive, or Nextcloud/Syncthing folder).",
        bullets: [
          "Automatic pure-Python JSON fallback ensures history works even when LibreOffice's embedded Python omits _sqlite3.",
          "Click 'Export Backup JSON' anytime to create a portable snapshot.",
          "On a new PC, click 'Import from Folder...' to restore every Project Workspace and chat message immediately.",
        ],
      },
      {
        heading: "Link Your Own Database (BYODB)",
        body: "Switch 'Save History In' to Personal DB Link and paste your connection string, then click 'Test & Init'.",
        bullets: [
          "sqlite:///path/to/history.db — local file database",
          "postgresql://user:pass@host/db — Neon, Supabase, or local Postgres",
          "mysql://user:pass@host:3306/db — MySQL / MariaDB",
          "libsql://your-db.turso.io?authToken=... — Turso edge SQLite",
          "mongodb+srv://user:pass@cluster.mongodb.net/copilot — MongoDB Atlas",
        ],
      },
    ],
  },
  {
    slug: "theme-studio",
    title: "1-Click Theme Studio & Ribbon UI",
    category: "Core Features",
    summary: "Transform LibreOffice into Ubuntu Yaru, macOS Sonoma, or Microsoft Office 365 Tabbed Ribbon in one click.",
    readTime: "2 min",
    sections: [
      {
        heading: "Curated OS & Office Themes",
        body: "Open the 'Copilot Theme' tab in the Sidebar to switch both the Copilot panel and LibreOffice's app chrome simultaneously.",
        bullets: [
          "Copilot Midnight & Daylight (auto-matches your OS Light/Dark mode)",
          "Ubuntu Yaru Dark & Light with balanced toolbar icon contrast",
          "macOS Sonoma Dark & Light",
          "Microsoft Office 365 Dark & Light (automatically enables Tabbed Ribbon UI via notebookbar.ui)",
        ],
      },
      {
        heading: "AI-Generated Custom Themes",
        body: "Describe any style (e.g. 'Deep forest emerald dark theme') in Copilot Theme Studio to generate, save, and apply a custom preset in one click.",
      },
    ],
  },
  {
    slug: "mcp-and-api",
    title: "MCP Server & FastAPI Backend",
    category: "Developer",
    summary: "Connect external AI coding agents via stdio JSON-RPC 2.0 MCP or integrate with the REST API.",
    readTime: "5 min",
    sections: [
      {
        heading: "Model Context Protocol (MCP)",
        body: "The repository includes mcp_server.py exposing list_paragraphs, propose_rewrite, proofread_text, and compute_word_diff over stdio JSON-RPC 2.0.",
        code: {
          title: "Run MCP Server Locally",
          content: "git clone https://github.com/ekutyebu/lo-ai-copilot.git\ncd lo-ai-copilot\npython mcp_server.py",
        },
      },
      {
        heading: "REST API Documentation",
        body: "Explore every endpoint, schema, and RBAC rule live at https://lo-ai-copilot-api.onrender.com/docs.",
      },
    ],
  },
];
