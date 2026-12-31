import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const templatePath = path.join(distDir, "index.html");
const serverEntryPath = path.join(ssrDir, "entry-server.js");
const postsJsonPath = path.join(rootDir, "src", "data", "blog", "posts.json");

const SITE_URL = "https://jawad-iqbal.vercel.app";

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildRouteHeadHtml(
  baseTemplate,
  {
    title,
    description,
    canonicalUrl,
    keywords,
    ogType = "website",
    publishedTime,
    modifiedTime,
    articleSection,
    articleTags = [],
    extraSchemas = [],
  }
) {
  let html = baseTemplate;

  if (ogType !== "profile") {
    html = html.replace(
      /\s*<meta\s+property="profile:[^"]*"\s+content="[\s\S]*?"\s*\/?>\s*\n?/gi,
      "\n"
    );
  }

  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
    () => `<meta name="description" content="${escapeHtml(description)}" />`
  );
  if (keywords) {
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/>/i,
      () => `<meta name="keywords" content="${escapeHtml(keywords)}" />`
    );
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/i,
    () => `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/i,
    () => `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
    () => `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
    () => `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/i,
    () => `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
    () => `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
    () => `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  const extraMeta = [];
  if (publishedTime) {
    extraMeta.push(`    <meta property="article:published_time" content="${escapeHtml(publishedTime)}" />`);
  }
  if (modifiedTime) {
    extraMeta.push(`    <meta property="article:modified_time" content="${escapeHtml(modifiedTime)}" />`);
  }
  if (ogType === "article") {
    extraMeta.push(`    <meta property="article:author" content="Jawad Iqbal" />`);
    if (articleSection) {
      extraMeta.push(`    <meta property="article:section" content="${escapeHtml(articleSection)}" />`);
    }
    if (Array.isArray(articleTags)) {
      for (const tag of articleTags) {
        const cleanTag = String(tag || "").trim();
        if (cleanTag) {
          extraMeta.push(`    <meta property="article:tag" content="${escapeHtml(cleanTag)}" />`);
        }
      }
    }
  }

  const extraHeadBlocks = [
    `    <link rel="alternate" type="text/plain" title="LLMs Context" href="${SITE_URL}/llms.txt" />`,
    ...extraMeta,
    ...extraSchemas.map(
      (schema) =>
        `    <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`
    ),
  ];

  if (extraHeadBlocks.length > 0) {
    html = html.replace("</head>", () => `${extraHeadBlocks.join("\n")}\n  </head>`);
  }

  return html;
}

function validatePrerenderedBlogPage(html, { routeLabel, canonicalUrl, expectedSchemaTypes }) {
  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  if (h1Count !== 1) {
    throw new Error(`${routeLabel}: Expected exactly 1 <h1>, found ${h1Count}`);
  }

  if (html.includes("<!--app-html-->")) {
    throw new Error(`${routeLabel}: Unreplaced <!--app-html--> placeholder`);
  }

  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  if (!canonicalMatch || canonicalMatch[1] !== escapeHtml(canonicalUrl)) {
    throw new Error(
      `${routeLabel}: Missing or mismatched canonical URL (expected ${canonicalUrl}, got ${canonicalMatch?.[1] || "none"})`
    );
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    throw new Error(`${routeLabel}: Missing or empty meta[name="description"]`);
  }

  if (/<meta\s+property="profile:/i.test(html)) {
    throw new Error(`${routeLabel}: Unexpected profile:* meta tag leaked onto non-profile route`);
  }

  const jsonLdMatches = [
    ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ];
  const schemas = jsonLdMatches.map((m, idx) => {
    try {
      return JSON.parse(m[1]);
    } catch (err) {
      throw new Error(`${routeLabel}: Invalid JSON-LD block #${idx + 1}: ${err.message}`);
    }
  });

  const types = new Set(schemas.map((s) => s?.["@type"]).filter(Boolean));
  for (const requiredType of expectedSchemaTypes) {
    if (!types.has(requiredType)) {
      throw new Error(`${routeLabel}: Missing required JSON-LD schema @type="${requiredType}"`);
    }
  }

  return schemas;
}

try {
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const template = fs.readFileSync(templatePath, "utf8");

  if (!template.includes("<!--app-html-->")) {
    throw new Error("Expected <!--app-html--> placeholder in dist/index.html");
  }

  // 1. Prerender homepage "/"
  const homeAppHtml = render("/");
  const finalHomeHtml = template
    .replace("<!--app-html-->", () => homeAppHtml)
    .replace(
      "</head>",
      () =>
        `    <link rel="alternate" type="text/plain" title="LLMs Context" href="${SITE_URL}/llms.txt" />\n  </head>`
    );

  const schemaMatches = [
    ...finalHomeHtml.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
    ),
  ];
  const parsedSchemas = schemaMatches.map((match) => JSON.parse(match[1]));
  const personSchema = parsedSchemas.find((s) => s["@type"] === "Person");

  const h1Matches = finalHomeHtml.match(/<h1\b/gi) ?? [];
  const requiredChecks = [
    { label: "Exactly one <h1> tag", ok: h1Matches.length === 1 },
    {
      label: "Jawad Iqbal and title in <h1>",
      ok: /<h1[^>]*>[\s\S]*Jawad Iqbal[\s\S]*Senior Software Engineer[\s\S]*<\/h1>/i.test(
        finalHomeHtml
      ),
    },
    {
      label: "About Jawad Iqbal section",
      ok: finalHomeHtml.includes("About Jawad Iqbal"),
    },
    {
      label: "Connect with Me section",
      ok: finalHomeHtml.includes("Connect with Me"),
    },
    {
      label: "Experience & Education in initial HTML",
      ok:
        finalHomeHtml.includes("Xeven Solutions") &&
        finalHomeHtml.includes("BS in Software Engineering"),
    },
    {
      label: "Canonical URL",
      ok: finalHomeHtml.includes(
        'rel="canonical" href="https://jawad-iqbal.vercel.app/"'
      ),
    },
    {
      label: "Valid Person JSON-LD",
      ok:
        Boolean(personSchema) &&
        personSchema.name === "Jawad Iqbal" &&
        personSchema.url === "https://jawad-iqbal.vercel.app/" &&
        Array.isArray(personSchema.sameAs) &&
        personSchema.sameAs.length === 4,
    },
    {
      label: "rel=me social links",
      ok: finalHomeHtml.includes('rel="me noopener noreferrer"'),
    },
    {
      label: "No hidden opacity:0 sections in SSR HTML",
      ok: !finalHomeHtml.includes("opacity:0"),
    },
    {
      label: "No Noor Mohammad remnant",
      ok: !/noor\s*mohammad|noorjsdivs|reactjsbd|noorlalu/i.test(finalHomeHtml),
    },
    {
      label: "No Lorem ipsum remnant",
      ok: !/lorem\s+ipsum/i.test(finalHomeHtml),
    },
  ];

  const failed = requiredChecks.filter((check) => !check.ok);
  if (failed.length > 0) {
    throw new Error(
      `Prerender verification failed: ${failed.map((c) => c.label).join(", ")}`
    );
  }

  for (const asset of [
    "robots.txt",
    "sitemap.xml",
    "jawad-iqbal-profile.png",
  ]) {
    if (!fs.existsSync(path.join(distDir, asset))) {
      throw new Error(`Missing required build asset in dist/: ${asset}`);
    }
  }

  fs.writeFileSync(templatePath, finalHomeHtml, "utf8");

  // 2. Prerender "/blog" and every "/blog/<slug>" page
  const posts = fs.existsSync(postsJsonPath)
    ? JSON.parse(fs.readFileSync(postsJsonPath, "utf8"))
    : [];

  const blogDir = path.join(distDir, "blog");
  fs.mkdirSync(blogDir, { recursive: true });
  const blogIndexHtml = buildRouteHeadHtml(template, {
    title: "Engineering Blog — Jawad Iqbal",
    description:
      "Technical engineering articles by Jawad Iqbal on React, Next.js, Node.js, MERN architecture, PostgreSQL, and practical AI agents.",
    canonicalUrl: `${SITE_URL}/blog`,
    extraSchemas: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Engineering Blog — Jawad Iqbal",
        url: `${SITE_URL}/blog`,
        author: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        ],
      },
    ],
  }).replace("<!--app-html-->", () => render("/blog"));
  validatePrerenderedBlogPage(blogIndexHtml, {
    routeLabel: "/blog/index.html",
    canonicalUrl: `${SITE_URL}/blog`,
    expectedSchemaTypes: ["CollectionPage", "BreadcrumbList"],
  });
  fs.writeFileSync(path.join(blogDir, "index.html"), blogIndexHtml, "utf8");

  for (const post of posts) {
    if (!post?.slug) continue;
    const postUrl = `${SITE_URL}/blog/${post.slug}`;
    const wordCount = String(post.bodyMd || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    const postSchemas = [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: `${SITE_URL}/jawad-iqbal-profile.png`,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        url: postUrl,
        mainEntityOfPage: postUrl,
        inLanguage: "en",
        isAccessibleForFree: true,
        wordCount,
        articleSection: post.category || "Engineering",
        about: post.primaryKeyword || post.category || "Software Engineering",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".geo-direct-answer", "h2"],
        },
        ...(post.sourceUrl ? { citation: post.sourceUrl } : {}),
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: post.authorName || "Jawad Iqbal",
          url: `${SITE_URL}/`,
        },
        publisher: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Jawad Iqbal",
        },
        keywords: Array.isArray(post.tags) ? post.tags.join(", ") : "",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
      },
    ];

    const normalizedFaqs = Array.isArray(post.faq)
      ? post.faq
          .map((item) => ({
            q: item?.q || item?.question || "",
            a: item?.a || item?.answer || "",
          }))
          .filter((item) => item.q && item.a)
      : [];

    if (normalizedFaqs.length > 0) {
      postSchemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: normalizedFaqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      });
    }

    const postDir = path.join(blogDir, post.slug);
    fs.mkdirSync(postDir, { recursive: true });
    const postHtml = buildRouteHeadHtml(template, {
      title: `${post.title} — Jawad Iqbal`,
      description: post.description,
      canonicalUrl: postUrl,
      keywords: [post.primaryKeyword, ...(Array.isArray(post.tags) ? post.tags : []), "Jawad Iqbal"]
        .filter(Boolean)
        .join(", "),
      ogType: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      articleSection: post.category || "Engineering",
      articleTags: Array.isArray(post.tags) ? post.tags : [],
      extraSchemas: postSchemas,
    }).replace("<!--app-html-->", () => render(`/blog/${post.slug}`));
    const expectedTypes = ["BlogPosting", "BreadcrumbList"];
    if (normalizedFaqs.length > 0) {
      expectedTypes.push("FAQPage");
    }
    const postParsedSchemas = validatePrerenderedBlogPage(postHtml, {
      routeLabel: `/blog/${post.slug}/index.html`,
      canonicalUrl: postUrl,
      expectedSchemaTypes: expectedTypes,
    });
    const blogPostingSchema = postParsedSchemas.find(
      (s) => s?.["@type"] === "BlogPosting"
    );
    if (!blogPostingSchema?.image) {
      throw new Error(`/blog/${post.slug}/index.html: BlogPosting JSON-LD missing image`);
    }
    fs.writeFileSync(path.join(postDir, "index.html"), postHtml, "utf8");
  }

  // 3. Dynamically regenerate dist/sitemap.xml with blog routes
  const today = new Date().toISOString().slice(0, 10);
  const sitemapUrls = [
    `  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
    `  <url>\n    <loc>${SITE_URL}/blog</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
    ...posts
      .filter((p) => p?.slug)
      .map(
        (p) =>
          `  <url>\n    <loc>${SITE_URL}/blog/${escapeHtml(p.slug)}</loc>\n    <lastmod>${String(p.updatedAt || p.publishedAt || today).slice(0, 10)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`
      ),
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

  // 4. Generate GEO / LLM discovery files: /llms.txt and /llms-full.txt
  const llmsIndexLines = [
    "# Jawad Iqbal — Senior Software Engineer & MERN Stack Developer",
    "",
    "> Canonical portfolio, architecture notes, and technical engineering blog by Jawad Iqbal (Xeven Solutions, Lahore, Pakistan). Specializes in React.js, Next.js, TypeScript, Node.js, Express.js, PostgreSQL, MongoDB, FinTech integrations, and deterministic AI/LangGraph workflows.",
    "",
    "## Canonical Pages",
    `- Portfolio & Experience: ${SITE_URL}/`,
    `- Engineering Blog Index: ${SITE_URL}/blog`,
    `- Full Article Corpus (Markdown): ${SITE_URL}/llms-full.txt`,
    "",
    "## Core Expertise & Entities",
    "- Frontend: React.js, Next.js (App Router, SSR/SSG), TypeScript, Tailwind CSS, Core Web Vitals (INP, LCP)",
    "- Backend: Node.js, Express.js, REST APIs, Zod validation, PostgreSQL, Prisma, MongoDB, Idempotent Job Queues",
    "- AI Engineering: Google Gemini API, LangChain, LangGraph, Structured JSON Extraction, Deterministic AI Workflows",
    "",
    "## Published Engineering Articles",
    ...posts
      .filter((p) => p?.slug)
      .flatMap((p) => {
        const takeaways = Array.isArray(p.keyTakeaways)
          ? p.keyTakeaways.map((t) => String(t || "").trim()).filter(Boolean)
          : [];
        const sourcePart = p.sourceName ? `, Source: ${p.sourceName}` : "";
        const lines = [
          `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description} (Category: ${p.category || "Engineering"}, Keyword: ${p.primaryKeyword || "Software Engineering"}${sourcePart})`,
        ];
        if (takeaways.length > 0) {
          lines.push(`  - Key Takeaways: ${takeaways.join(" | ")}`);
        }
        return lines;
      }),
    "",
    "## Profiles",
    "- LinkedIn: https://www.linkedin.com/in/jawadiqbal962/",
    "- GitHub: https://github.com/jawad-stack",
  ];
  fs.writeFileSync(path.join(distDir, "llms.txt"), llmsIndexLines.join("\n"), "utf8");

  const llmsFullSections = [
    "# Jawad Iqbal — Full Engineering Knowledge Base",
    "",
    `Canonical URL: ${SITE_URL}/`,
    `Updated: ${today}`,
    "",
    ...posts
      .filter((p) => p?.slug)
      .flatMap((p) => {
        const faqs = Array.isArray(p.faq)
          ? p.faq
              .map((item) => ({ q: item?.q || item?.question || "", a: item?.a || item?.answer || "" }))
              .filter((f) => f.q && f.a)
          : [];
        const takeaways = Array.isArray(p.keyTakeaways)
          ? p.keyTakeaways.map((t) => String(t || "").trim()).filter(Boolean)
          : [];
        return [
          "---",
          "",
          `## ${p.title}`,
          `- URL: ${SITE_URL}/blog/${p.slug}`,
          `- Author: ${p.authorName || "Jawad Iqbal"}`,
          `- Category: ${p.category || "Engineering"}`,
          `- Published: ${p.publishedAt}`,
          ...(p.sourceName || p.sourceUrl
            ? [
                `- Source: ${[p.sourceName, p.sourceUrl].filter(Boolean).join(" — ")}`,
              ]
            : []),
          `- Summary: ${p.description}`,
          ...(takeaways.length > 0
            ? [
                "",
                "### Key Takeaways",
                ...takeaways.map((t) => `- ${t}`),
              ]
            : []),
          "",
          p.bodyMd || "",
          ...(faqs.length > 0
            ? [
                "",
                "### Frequently Asked Questions",
                ...faqs.flatMap((f) => [`**${f.q}**`, f.a, ""]),
              ]
            : []),
          "",
        ];
      }),
  ];
  fs.writeFileSync(path.join(distDir, "llms-full.txt"), llmsFullSections.join("\n"), "utf8");

  console.log(
    `Prerendered dist/index.html, dist/blog/index.html, ${posts.length} blog article pages, and llms.txt/llms-full.txt; verified all ${requiredChecks.length} SEO checks.`
  );
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}
