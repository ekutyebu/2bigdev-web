"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

export default function CodeBlock({ title, content }: { title: string; content: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="ubuntu-window overflow-hidden border border-white/12">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#1a131b] px-3 py-2 text-xs">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#ffd2c1]">
          <Terminal className="h-3.5 w-3.5 text-[#e95420]" />
          {title}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[11px] font-semibold text-white transition hover:bg-white/10"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-[#f1e9ef] sm:text-[13px]">
        <code>{content}</code>
      </pre>
    </div>
  );
}
