import React from "react";
import { createHeadingSlugger, stripInlineMarkdown } from "../data/blog/headings";

interface MarkdownArticleProps {
  markdown: string;
}

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex =
    /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\((?:https?:\/\/|\/|#)[^)]+\)|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    keyIdx += 1;

    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={keyIdx} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={keyIdx}
          className="rounded bg-gray-900/90 px-1.5 py-0.5 text-[0.9em] text-designColor font-mono"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(
        /^\[([^\]]+)\]\(((?:https?:\/\/|\/|#)[^)]+)\)$/
      );
      if (linkMatch) {
        const href = linkMatch[2];
        const isExternal = href.startsWith("http");
        nodes.push(
          <a
            key={keyIdx}
            href={href}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="text-designColor underline decoration-designColor/50 underline-offset-4 hover:decoration-designColor"
          >
            {linkMatch[1]}
          </a>
        );
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(
        <em key={keyIdx} className="italic text-gray-200">
          {token.slice(1, -1)}
        </em>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

const MarkdownArticle = ({ markdown }: MarkdownArticleProps) => {
  const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  const nextSlug = createHeadingSlugger();
  const headingLineRegex = /^#{1,6}\s+\S/;
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    blockKey += 1;

    if (trimmed.startsWith("```") || trimmed.startsWith("~~~")) {
      const fence = trimmed.slice(0, 3);
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith(fence)) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) {
        i += 1;
      }
      blocks.push(
        <pre
          key={blockKey}
          className="my-6 overflow-x-auto rounded-lg border border-gray-700/80 bg-[#060a14] p-4 text-sm leading-relaxed text-gray-200"
        >
          {lang && (
            <div className="mb-2 text-[11px] uppercase tracking-wider text-gray-400">
              {lang}
            </div>
          )}
          <code className="font-mono">{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    const h4PlusMatch = trimmed.match(/^#{4,6}\s+(.+)$/);
    if (h4PlusMatch) {
      const rawText = h4PlusMatch[1].replace(/\s+#+\s*$/, "");
      blocks.push(
        <h4
          key={blockKey}
          className="scroll-mt-28 mt-6 mb-2 font-titleFont text-lg sm:text-xl font-semibold text-gray-200"
        >
          {renderInline(rawText)}
        </h4>
      );
      i += 1;
      continue;
    }

    const h3Match = trimmed.match(/^###\s+(.+)$/);
    if (h3Match) {
      const rawText = h3Match[1].replace(/\s+#+\s*$/, "");
      const plainText = stripInlineMarkdown(rawText);
      const id = plainText ? nextSlug(plainText) : undefined;
      blocks.push(
        <h3
          key={blockKey}
          id={id}
          className="scroll-mt-28 mt-8 mb-3 font-titleFont text-xl sm:text-2xl font-semibold text-gray-100"
        >
          {renderInline(rawText)}
        </h3>
      );
      i += 1;
      continue;
    }

    const h1OrH2Match = trimmed.match(/^#{1,2}\s+(.+)$/);
    if (h1OrH2Match) {
      // Downgrade any unexpected `# ` H1 inside markdown body to `<h2>` so the page has a single `<h1>`.
      const rawText = h1OrH2Match[1].replace(/\s+#+\s*$/, "");
      const plainText = stripInlineMarkdown(rawText);
      const id = plainText ? nextSlug(plainText) : undefined;
      blocks.push(
        <h2
          key={blockKey}
          id={id}
          className="scroll-mt-28 mt-10 mb-4 font-titleFont text-2xl sm:text-3xl font-bold text-white"
        >
          {renderInline(rawText)}
        </h2>
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={blockKey}
          className="my-6 border-l-4 border-designColor bg-gray-900/50 px-5 py-3 text-gray-300 italic rounded-r-lg"
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>
      );
      continue;
    }

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const listItems: string[] = [];
      while (
        i < lines.length &&
        (lines[i].trim().startsWith("- ") || lines[i].trim().startsWith("* "))
      ) {
        listItems.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <ul
          key={blockKey}
          className="my-5 list-disc space-y-2.5 pl-6 text-base leading-7 text-lightText"
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const listItems: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol
          key={blockKey}
          className="my-5 list-decimal space-y-2.5 pl-6 text-base leading-7 text-lightText"
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    const tableSeparatorRegex = new RegExp("^\\|\\s*[-:|\\s]+\\|$");
    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      tableSeparatorRegex.test(lines[i + 1].trim())
    ) {
      const parseCells = (row: string) =>
        row
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());

      const headers = parseCells(trimmed);
      i += 2; // Skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseCells(lines[i]));
        i += 1;
      }

      blocks.push(
        <div
          key={blockKey}
          className="my-6 overflow-x-auto rounded-lg border border-gray-700/80"
        >
          <table className="w-full text-left text-sm text-lightText">
            <thead className="bg-[#111827] text-xs uppercase tracking-wider text-gray-200">
              <tr>
                {headers.map((head, hIdx) => (
                  <th key={hIdx} className="px-4 py-3 font-semibold border-b border-gray-700">
                    {renderInline(head)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800 bg-[#0b1220]">
              {rows.map((cells, rIdx) => (
                <tr key={rIdx}>
                  {cells.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 align-top leading-6">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    const paraLines: string[] = [];
    while (i < lines.length) {
      const nextTrimmed = lines[i].trim();
      if (
        !nextTrimmed ||
        headingLineRegex.test(nextTrimmed) ||
        nextTrimmed.startsWith("```") ||
        nextTrimmed.startsWith("~~~") ||
        nextTrimmed.startsWith("- ") ||
        nextTrimmed.startsWith("* ") ||
        nextTrimmed.startsWith("> ") ||
        /^\d+\.\s+/.test(nextTrimmed) ||
        (nextTrimmed.startsWith("|") &&
          i + 1 < lines.length &&
          tableSeparatorRegex.test(lines[i + 1].trim()))
      ) {
        break;
      }
      paraLines.push(nextTrimmed);
      i += 1;
    }

    if (paraLines.length === 0) {
      paraLines.push(trimmed);
      i += 1;
    }

    blocks.push(
      <p
        key={blockKey}
        className="my-5 text-base sm:text-[17px] leading-8 text-lightText"
      >
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return <div className="prose-blog">{blocks}</div>;
};

export default MarkdownArticle;
