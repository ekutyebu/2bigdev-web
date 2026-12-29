export const REPO_OWNER = "ekutyebu";
export const REPO_NAME = "lo-ai-copilot";
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const STORE_URL = "https://extensions.libreoffice.org/en/extensions/show/99932";
export const API_HEALTH_URL = "https://lo-ai-copilot-api.onrender.com/health";
export const API_DOCS_URL = "https://lo-ai-copilot-api.onrender.com/docs";
export const HF_SPACE_URL = "https://huggingface.co/spaces/2BigDev/lo-ai-copilot";

export interface GitHubReleaseAsset {
  name: string;
  browser_download_url: string;
  size: number;
  download_count: number;
}

export interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string;
  body: string;
  published_at: string;
  html_url: string;
  prerelease: boolean;
  assets: GitHubReleaseAsset[];
}

export interface RepoStats {
  stars: number;
  forks: number;
  openIssues: number;
  license: string;
  latestRelease: GitHubRelease | null;
}

const FALLBACK_RELEASE: GitHubRelease = {
  id: 1,
  tag_name: "v3.12.2",
  name: "v3.12.2 — Portable History, BYODB, Universal BYOK & Pure-JSON Fix",
  body: [
    "## What's New in v3.12.2",
    "- Portable History Folder & PC Migration (`Export Backup JSON` / `Import from Folder...`) with pure-Python JSON fallback.",
    "- Personal Database Linking (BYODB): SQLite, PostgreSQL, MySQL, Turso/LibSQL, and MongoDB.",
    "- Zero-Knowledge Privacy Split: Account auth stays secure while prompts, history, and API keys are never logged or shared.",
    "- Universal BYOK Auto-Detection: OpenAI, Claude, Gemini, Groq, OpenRouter, xAI Grok, DeepSeek, Mistral, Hugging Face, Perplexity, Ollama & Custom endpoints.",
    "- Reorganized 4-section Settings dialog, `?` Help button, and `502`/`503` cold-start auto-retry.",
  ].join("\n"),
  published_at: "2026-12-28T16:00:00Z",
  html_url: `${REPO_URL}/releases/tag/v3.12.2`,
  prerelease: false,
  assets: [
    {
      name: "lo-ai-copilot.oxt",
      browser_download_url: `${REPO_URL}/releases/latest/download/lo-ai-copilot.oxt`,
      size: 214016,
      download_count: 0,
    },
  ],
};

export async function getRepoStats(): Promise<RepoStats> {
  try {
    const [repoRes, relRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`, {
        next: { revalidate: 1800 },
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`, {
        next: { revalidate: 1800 },
        headers: { Accept: "application/vnd.github+json" },
      }),
    ]);

    const repo = repoRes.ok ? await repoRes.json() : null;
    const rel = relRes.ok ? ((await relRes.json()) as GitHubRelease) : FALLBACK_RELEASE;

    return {
      stars: typeof repo?.stargazers_count === "number" ? repo.stargazers_count : 0,
      forks: typeof repo?.forks_count === "number" ? repo.forks_count : 0,
      openIssues: typeof repo?.open_issues_count === "number" ? repo.open_issues_count : 0,
      license: repo?.license?.spdx_id ?? "MIT",
      latestRelease: rel,
    };
  } catch {
    return {
      stars: 0,
      forks: 0,
      openIssues: 0,
      license: "MIT",
      latestRelease: FALLBACK_RELEASE,
    };
  }
}

export async function getAllReleases(): Promise<GitHubRelease[]> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases?per_page=12`, {
      next: { revalidate: 1800 },
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return [FALLBACK_RELEASE];
    const data = (await res.json()) as GitHubRelease[];
    return Array.isArray(data) && data.length > 0 ? data : [FALLBACK_RELEASE];
  } catch {
    return [FALLBACK_RELEASE];
  }
}
