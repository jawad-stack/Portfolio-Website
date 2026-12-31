import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const postsJsonPath = path.join(rootDir, "src", "data", "blog", "posts.json");
const distDir = path.join(rootDir, "dist");
const SITE_URL = "https://jawad-iqbal.vercel.app";

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripInlineMarkdown(text = "") {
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

function slugifyHeading(text = "") {
  const plain = stripInlineMarkdown(text)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return plain || "section";
}

function createHeadingSlugger() {
  const counts = new Map();
  const used = new Set();

  return (text) => {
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

function extractHeadings(markdown = "") {
  const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
  const headings = [];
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

    const level = hashes.length === 3 ? 3 : 2;
    headings.push({
      id: nextSlug(text),
      text,
      level,
    });
  }

  return headings;
}

function countH1OutsideCodeFences(markdown = "") {
  const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
  let inFence = false;
  let fenceMarker = "";
  let h1Count = 0;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith("```") || trimmed.startsWith("~~~")) {
      const marker = trimmed.slice(0, 3);
      if (!inFence) {
        inFence = true;
        fenceMarker = marker;
      } else if (marker === fenceMarker) {
        inFence = false;
        fenceMarker = "";
      }
      continue;
    }
    if (inFence) continue;
    if (/^#\s+\S/.test(trimmed)) {
      h1Count += 1;
    }
  }

  return h1Count;
}

function validatePortfolioBlogPostContract(post, label) {
  assert.ok(post && typeof post === "object", `${label}: post must be an object`);
  assert.match(
    String(post.slug || ""),
    /^[a-z0-9-]+$/,
    `${label}: slug must match /^[a-z0-9-]+$/ (got "${post.slug}")`
  );
  assert.ok(post.slug.length >= 4, `${label}: slug too short`);

  assert.equal(typeof post.title, "string", `${label}: title must be string`);
  assert.ok(post.title.trim().length >= 12, `${label}: title must be >= 12 chars`);

  assert.equal(typeof post.description, "string", `${label}: description must be string`);
  assert.ok(post.description.trim().length >= 40, `${label}: description must be >= 40 chars`);

  assert.equal(typeof post.category, "string", `${label}: category must be string`);
  assert.ok(post.category.trim().length >= 2, `${label}: category must be non-empty`);

  assert.ok(
    Array.isArray(post.tags) && post.tags.length > 0,
    `${label}: tags must be a non-empty array`
  );
  for (const tag of post.tags) {
    assert.ok(typeof tag === "string" && tag.trim().length > 0, `${label}: empty tag`);
  }

  assert.ok(
    typeof post.readingTimeMinutes === "number" && post.readingTimeMinutes >= 1,
    `${label}: readingTimeMinutes must be >= 1`
  );
  assert.ok(
    !Number.isNaN(new Date(post.publishedAt).getTime()),
    `${label}: publishedAt must be a valid ISO date`
  );
  assert.ok(
    !Number.isNaN(new Date(post.updatedAt).getTime()),
    `${label}: updatedAt must be a valid ISO date`
  );
  assert.ok(
    typeof post.authorName === "string" && post.authorName.trim().length > 0,
    `${label}: authorName required`
  );

  assert.equal(typeof post.bodyMd, "string", `${label}: bodyMd must be string`);
  assert.ok(post.bodyMd.trim().length >= 200, `${label}: bodyMd too short`);
  assert.equal(
    countH1OutsideCodeFences(post.bodyMd),
    0,
    `${label}: bodyMd must not contain H1 (# ) headings outside code fences`
  );

  assert.ok(
    Array.isArray(post.faq) && post.faq.length >= 2,
    `${label}: faq must contain at least 2 entries`
  );
  for (const [idx, item] of post.faq.entries()) {
    const q = String(item?.q || item?.question || "").trim();
    const a = String(item?.a || item?.answer || "").trim();
    assert.ok(q.length >= 5, `${label}: faq[${idx}] missing question`);
    assert.ok(a.length >= 10, `${label}: faq[${idx}] missing answer`);
  }

  if (post.keyTakeaways !== undefined) {
    assert.ok(Array.isArray(post.keyTakeaways), `${label}: keyTakeaways must be an array`);
    assert.ok(post.keyTakeaways.length <= 3, `${label}: keyTakeaways max length is 3`);
  }
  if (post.trendingScore !== undefined) {
    assert.ok(
      typeof post.trendingScore === "number" &&
        post.trendingScore >= 0 &&
        post.trendingScore <= 100,
      `${label}: trendingScore must be between 0 and 100`
    );
  }
}

function validateHtmlPage(htmlPath, { routeLabel, canonicalUrl, expectedSchemaTypes, checkNoProfileMeta = false }) {
  assert.ok(fs.existsSync(htmlPath), `Missing prerendered HTML file: ${htmlPath}`);
  const html = fs.readFileSync(htmlPath, "utf8");

  assert.ok(!html.includes("<!--app-html-->"), `${routeLabel}: unreplaced <!--app-html--> placeholder`);

  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  assert.equal(h1Count, 1, `${routeLabel}: expected exactly 1 <h1>, found ${h1Count}`);

  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  assert.ok(canonicalMatch, `${routeLabel}: missing <link rel="canonical">`);
  assert.equal(
    canonicalMatch[1],
    escapeHtml(canonicalUrl),
    `${routeLabel}: canonical URL mismatch`
  );

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  assert.ok(descMatch && descMatch[1].trim().length > 0, `${routeLabel}: empty meta description`);

  if (checkNoProfileMeta) {
    assert.equal(
      /<meta\s+property="profile:/i.test(html),
      false,
      `${routeLabel}: profile:* meta tag leaked onto non-profile route`
    );
  }

  const jsonLdMatches = [
    ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ];
  assert.ok(jsonLdMatches.length > 0, `${routeLabel}: missing JSON-LD scripts`);

  const schemas = jsonLdMatches.map((m, idx) => {
    try {
      return JSON.parse(m[1]);
    } catch (err) {
      throw new Error(`${routeLabel}: invalid JSON-LD #${idx + 1}: ${err.message}`);
    }
  });

  const types = new Set(schemas.map((s) => s?.["@type"]).filter(Boolean));
  for (const requiredType of expectedSchemaTypes) {
    assert.ok(
      types.has(requiredType),
      `${routeLabel}: missing required JSON-LD @type="${requiredType}"`
    );
  }

  return { html, schemas };
}

function main() {
  // 1. Validate all entries in src/data/blog/posts.json
  const posts = JSON.parse(fs.readFileSync(postsJsonPath, "utf8"));
  assert.ok(Array.isArray(posts) && posts.length > 0, "posts.json must be a non-empty array");

  const seenSlugs = new Set();
  for (const post of posts) {
    assert.ok(!seenSlugs.has(post.slug), `Duplicate slug in posts.json: ${post.slug}`);
    seenSlugs.add(post.slug);
    validatePortfolioBlogPostContract(post, `posts.json[${post.slug}]`);
  }

  // 2. Validate sample dry-run portfolioEntry payload (linkedin-autopilot -> Portfolio-Website contract)
  const sampleDryRunPortfolioEntry = {
    slug: "dry-run-contract-sample-post",
    title: "Idempotent Node.js Worker Queues on Free Postgres",
    description:
      "How to design database-backed idempotent Node.js worker queues with atomic row locking, bounded retries, and safe cron execution.",
    category: "Backend Architecture",
    tags: ["Node.js", "PostgreSQL", "Architecture"],
    primaryKeyword: "idempotent nodejs worker queues",
    readingTimeMinutes: 5,
    publishedAt: "2026-12-31T06:00:00.000Z",
    updatedAt: "2026-12-31T06:00:00.000Z",
    authorName: "Jawad Iqbal",
    aiAssisted: true,
    sourceUrl: "https://news.ycombinator.com/item?id=999999",
    sourceName: "Hacker News",
    keyTakeaways: [
      "Lock scheduled rows atomically before calling third-party APIs.",
      "Store idempotency keys per execution slot to survive duplicate triggers.",
      "Bound retries and separate HTTP handlers from background workers.",
    ],
    trendingScore: 88,
    bodyMd: [
      "Idempotent Node.js worker queues prevent duplicate side effects by claiming database rows atomically before calling external APIs.",
      "",
      "## Why Do In-Memory Timers Fail?",
      "",
      "Process restarts drop pending timers. #nodejs and #postgresql notes stay inline rather than becoming headings.",
      "",
      "### Atomic Row Claiming",
      "",
      "Use a single conditional UPDATE query.",
      "",
      "#### Implementation Note",
      "",
      "Deep H4 headings remain body subheadings without polluting the table of contents.",
      "",
      "```bash",
      "# Shell comment inside fenced block is ignored by heading extraction",
      "npm test",
      "```",
      "",
      "## Why Do In-Memory Timers Fail?",
      "",
      "Duplicate heading text resolves cleanly with a -2 suffix.",
    ].join("\n"),
    faq: [
      {
        q: "How do idempotency keys stop duplicate writes?",
        a: "Database uniqueness constraints guarantee only one worker executes a given job slot.",
      },
      {
        q: "Why avoid in-memory setInterval in serverless hosts?",
        a: "Containers recycle across deploys and idle periods, wiping unpersisted timers.",
      },
    ],
  };

  validatePortfolioBlogPostContract(sampleDryRunPortfolioEntry, "dryRun.portfolioEntry");
  const sampleHeadings = extractHeadings(sampleDryRunPortfolioEntry.bodyMd);
  assert.deepEqual(
    sampleHeadings.map((h) => ({ id: h.id, level: h.level })),
    [
      { id: "why-do-in-memory-timers-fail", level: 2 },
      { id: "atomic-row-claiming", level: 3 },
      { id: "why-do-in-memory-timers-fail-2", level: 2 },
    ],
    "Dry-run heading extraction must ignore #tag, ####, and fenced # comments while deduplicating repeated headings"
  );

  // 3. Validate prerendered outputs in dist/
  const { html: homeHtml } = validateHtmlPage(path.join(distDir, "index.html"), {
    routeLabel: "/index.html",
    canonicalUrl: `${SITE_URL}/`,
    expectedSchemaTypes: ["Person"],
  });
  assert.ok(
    homeHtml.includes("$1M+ ARR"),
    '/index.html: expected "$1M+ ARR" to be preserved intact'
  );
  assert.equal(
    /(?:\s|>|\")M\+ ARR/.test(homeHtml),
    false,
    '/index.html: detected "$1" replacement corruption (" M+ ARR" / ">M+ ARR")'
  );

  validateHtmlPage(path.join(distDir, "blog", "index.html"), {
    routeLabel: "/blog/index.html",
    canonicalUrl: `${SITE_URL}/blog`,
    expectedSchemaTypes: ["CollectionPage", "BreadcrumbList"],
    checkNoProfileMeta: true,
  });

  for (const post of posts) {
    const postHtmlPath = path.join(distDir, "blog", post.slug, "index.html");
    const faqs = Array.isArray(post.faq)
      ? post.faq.filter((item) => (item?.q || item?.question) && (item?.a || item?.answer))
      : [];
    const expectedTypes = ["BlogPosting", "BreadcrumbList"];
    if (faqs.length > 0) {
      expectedTypes.push("FAQPage");
    }

    const { html, schemas } = validateHtmlPage(postHtmlPath, {
      routeLabel: `/blog/${post.slug}/index.html`,
      canonicalUrl: `${SITE_URL}/blog/${post.slug}`,
      expectedSchemaTypes: expectedTypes,
      checkNoProfileMeta: true,
    });

    const blogPosting = schemas.find((s) => s?.["@type"] === "BlogPosting");
    assert.ok(blogPosting?.image, `/blog/${post.slug}: BlogPosting schema missing image`);

    if (post.slug === "scaling-mern-voice-ai-vapi-400k-monthly-visits") {
      assert.ok(
        html.includes("$1M+ ARR"),
        `/blog/${post.slug}: expected "$1M+ ARR" to be preserved intact`
      );
      assert.equal(
        /(?:\s|>|\")M\+ ARR/.test(html),
        false,
        `/blog/${post.slug}: detected "$1" replacement corruption (" M+ ARR" / ">M+ ARR")`
      );
      const descMetaMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
      assert.ok(
        descMetaMatch && descMetaMatch[1].includes("$1M+ ARR"),
        `/blog/${post.slug}: meta[name="description"] must preserve "$1M+ ARR" intact`
      );
      assert.ok(
        String(blogPosting?.description || "").includes("$1M+ ARR"),
        `/blog/${post.slug}: BlogPosting JSON-LD description must preserve "$1M+ ARR" intact`
      );
    }

    // Verify rendered heading IDs in HTML match extractHeadings(post.bodyMd)
    const expectedHeadings = extractHeadings(post.bodyMd);
    const renderedHeadings = [...html.matchAll(/<(h2|h3)\b[^>]*\bid="([^"]+)"[^>]*>/gi)].map(
      (m) => ({
        id: m[2],
        level: Number(m[1].slice(1)),
      })
    );
    assert.deepEqual(
      renderedHeadings,
      expectedHeadings.map((h) => ({ id: h.id, level: h.level })),
      `/blog/${post.slug}: rendered heading IDs do not match extractHeadings(post.bodyMd)`
    );
  }

  // 4. Validate sitemap.xml, llms.txt, llms-full.txt
  const sitemapPath = path.join(distDir, "sitemap.xml");
  assert.ok(fs.existsSync(sitemapPath), "Missing dist/sitemap.xml");
  const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
  assert.ok(sitemapXml.includes(`<loc>${SITE_URL}/</loc>`), "sitemap.xml missing /");
  assert.ok(sitemapXml.includes(`<loc>${SITE_URL}/blog</loc>`), "sitemap.xml missing /blog");
  for (const post of posts) {
    assert.ok(
      sitemapXml.includes(`<loc>${SITE_URL}/blog/${post.slug}</loc>`),
      `sitemap.xml missing /blog/${post.slug}`
    );
  }

  const llmsPath = path.join(distDir, "llms.txt");
  const llmsFullPath = path.join(distDir, "llms-full.txt");
  assert.ok(fs.existsSync(llmsPath), "Missing dist/llms.txt");
  assert.ok(fs.existsSync(llmsFullPath), "Missing dist/llms-full.txt");
  const llmsTxt = fs.readFileSync(llmsPath, "utf8");
  const llmsFullTxt = fs.readFileSync(llmsFullPath, "utf8");
  for (const post of posts) {
    assert.ok(llmsTxt.includes(`/blog/${post.slug}`), `llms.txt missing /blog/${post.slug}`);
    assert.ok(
      llmsFullTxt.includes(`/blog/${post.slug}`),
      `llms-full.txt missing /blog/${post.slug}`
    );
  }

  console.log(
    `Blog contract verification passed: ${posts.length} posts.json entries, 1 dry-run portfolioEntry contract, ${posts.length + 2} prerendered HTML pages, sitemap.xml, llms.txt, and llms-full.txt.`
  );
}

main();
