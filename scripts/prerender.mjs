import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const templatePath = path.join(distDir, "index.html");
const serverEntryPath = path.join(ssrDir, "entry-server.js");

try {
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = render();
  const template = fs.readFileSync(templatePath, "utf8");

  if (!template.includes("<!--app-html-->")) {
    throw new Error("Expected <!--app-html--> placeholder in dist/index.html");
  }

  const finalHtml = template.replace("<!--app-html-->", appHtml);

  // Parse and validate JSON-LD blocks
  const schemaMatches = [
    ...finalHtml.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
    ),
  ];
  const parsedSchemas = schemaMatches.map((match) => JSON.parse(match[1]));
  const personSchema = parsedSchemas.find((s) => s["@type"] === "Person");

  // Verify critical SEO, schema, and crawlability output
  const h1Matches = finalHtml.match(/<h1\b/gi) ?? [];
  const requiredChecks = [
    { label: "Exactly one <h1> tag", ok: h1Matches.length === 1 },
    {
      label: "Jawad Iqbal and title in <h1>",
      ok: /<h1[^>]*>[\s\S]*Jawad Iqbal[\s\S]*Senior Software Engineer[\s\S]*<\/h1>/i.test(
        finalHtml
      ),
    },
    {
      label: "About Jawad Iqbal section",
      ok: finalHtml.includes("About Jawad Iqbal"),
    },
    {
      label: "Connect with Me section",
      ok: finalHtml.includes("Connect with Me"),
    },
    {
      label: "Experience & Education in initial HTML",
      ok:
        finalHtml.includes("Xeven Solutions") &&
        finalHtml.includes("BS in Software Engineering"),
    },
    {
      label: "Canonical URL",
      ok: finalHtml.includes(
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
      ok: finalHtml.includes('rel="me noopener noreferrer"'),
    },
    {
      label: "No hidden opacity:0 sections in SSR HTML",
      ok: !finalHtml.includes("opacity:0"),
    },
    {
      label: "No Noor Mohammad remnant",
      ok: !/noor\s*mohammad|noorjsdivs|reactjsbd|noorlalu/i.test(finalHtml),
    },
    {
      label: "No Lorem ipsum remnant",
      ok: !/lorem\s+ipsum/i.test(finalHtml),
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

  fs.writeFileSync(templatePath, finalHtml, "utf8");
  console.log(
    `Prerendered dist/index.html (${Buffer.byteLength(
      finalHtml,
      "utf8"
    )} bytes) and verified all ${requiredChecks.length} SEO checks.`
  );
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}
