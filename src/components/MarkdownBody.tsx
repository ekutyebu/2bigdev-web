import React from "react";

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Matches: [label](url), **bold**, `code`
  const tokenRe = /(\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(text.slice(lastIdx, match.index));
    }
    if (match[2] && match[3]) {
      nodes.push(
        <a
          key={`${keyPrefix}-a-${i++}`}
          href={match[3]}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-[#ff8f66] underline decoration-[#ff8f66]/40 underline-offset-2 transition hover:text-[#ffd2c1] hover:decoration-[#ffd2c1]"
        >
          {match[2]}
        </a>
      );
    } else if (match[4]) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${i++}`} className="font-bold text-white">
          {renderInline(match[4], `${keyPrefix}-b-${i}`)}
        </strong>
      );
    } else if (match[5]) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${i++}`}
          className="rounded-md border border-white/12 bg-white/8 px-1.5 py-0.5 font-mono text-[11px] text-[#ffd2c1] sm:text-xs"
        >
          {match[5]}
        </code>
      );
    }
    lastIdx = match.index + match[0].length;
  }

  if (lastIdx < text.length) {
    nodes.push(text.slice(lastIdx));
  }
  return nodes;
}

export default function MarkdownBody({ content }: { content: string }) {
  const lines = (content || "").replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];
  let blockKey = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    const key = `ul-${blockKey++}`;
    blocks.push(
      <ul key={key} className="space-y-1.5 pl-5 text-xs leading-relaxed text-[#dfd4dc] list-disc marker:text-[#e95420] sm:text-sm">
        {listItems.map((item, idx) => (
          <li key={`${key}-${idx}`}>{renderInline(item, `${key}-${idx}`)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }

    if (/^---+$/.test(line)) {
      flushList();
      blocks.push(<hr key={`hr-${blockKey++}`} className="my-2 border-white/10" />);
      continue;
    }

    if (line.startsWith("### ")) {
      flushList();
      blocks.push(
        <h4 key={`h4-${blockKey++}`} className="pt-2 text-sm font-bold text-[#ffd2c1] sm:text-base">
          {renderInline(line.slice(4), `h4-${blockKey}`)}
        </h4>
      );
      continue;
    }

    if (line.startsWith("## ")) {
      flushList();
      blocks.push(
        <h3 key={`h3-${blockKey++}`} className="pt-2 text-base font-extrabold text-white sm:text-lg">
          {renderInline(line.slice(3), `h3-${blockKey}`)}
        </h3>
      );
      continue;
    }

    if (line.startsWith("# ")) {
      flushList();
      blocks.push(
        <h2 key={`h2-${blockKey++}`} className="pt-1 text-lg font-extrabold text-white sm:text-xl">
          {renderInline(line.slice(2), `h2-${blockKey}`)}
        </h2>
      );
      continue;
    }

    if (/^[-*•]\s+/.test(line)) {
      listItems.push(line.replace(/^[-*•]\s+/, ""));
      continue;
    }

    flushList();
    blocks.push(
      <p key={`p-${blockKey++}`} className="text-xs leading-relaxed text-[#d4c8d2] sm:text-sm">
        {renderInline(line, `p-${blockKey}`)}
      </p>
    );
  }

  flushList();

  return <div className="space-y-2.5">{blocks}</div>;
}
