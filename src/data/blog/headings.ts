export interface BlogHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function stripInlineMarkdown(text: string): string {
  return String(text || "")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .replace(/~~([^~]+)~~/g, "$1")
    .replace(/\\([\\`*_{}[\]()#+\-.!])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function slugifyHeading(text: string): string {
  const plain = stripInlineMarkdown(text)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return plain || "section";
}

export function createHeadingSlugger(): (text: string) => string {
  const counts = new Map<string, number>();
  const used = new Set<string>();

  return (text: string) => {
    const base = slugifyHeading(text);
    const seen = counts.get(base) ?? 0;

    if (seen === 0 && !used.has(base)) {
      counts.set(base, 1);
      used.add(base);
      return base;
    }

    let suffix = Math.max(2, seen + 1);
    let candidate = `${base}-${suffix}`;
    while (used.has(candidate)) {
      suffix += 1;
      candidate = `${base}-${suffix}`;
    }

    counts.set(base, suffix);
    used.add(candidate);
    return candidate;
  };
}

export function extractHeadings(markdown: string): BlogHeading[] {
  const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
  const headings: BlogHeading[] = [];
  const nextSlug = createHeadingSlugger();
  let inCodeFence = false;
  let fenceMarker = "";

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (trimmed.startsWith("```") || trimmed.startsWith("~~~")) {
      const marker = trimmed.slice(0, 3);
      if (!inCodeFence) {
        inCodeFence = true;
        fenceMarker = marker;
      } else if (marker === fenceMarker) {
        inCodeFence = false;
        fenceMarker = "";
      }
      continue;
    }

    if (inCodeFence) {
      continue;
    }

    const match = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (!match) {
      continue;
    }

    const hashes = match[1];
    const text = stripInlineMarkdown(match[2].replace(/\s+#+\s*$/, ""));
    if (!text) {
      continue;
    }

    // Unexpected `# ` H1 lines in body markdown are downgraded to <h2> in MarkdownArticle
    const level: 2 | 3 = hashes.length === 3 ? 3 : 2;
    headings.push({
      id: nextSlug(text),
      text,
      level,
    });
  }

  return headings;
}
