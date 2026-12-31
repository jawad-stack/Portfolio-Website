export interface SocialProfile {
  name: "LinkedIn" | "GitHub" | "Instagram" | "TikTok";
  handle: string;
  url: string;
  tagline: string;
  ariaLabel: string;
}

export const SITE_CONFIG = {
  fullName: "Jawad Iqbal",
  alternateName: "Muhammad Jawad Iqbal",
  primaryRole: "Senior Software Engineer & Full-Stack (MERN + AI) Developer",
  linkedinHeadline:
    "FullStack (MERN + AI) Engineer | Next.js & Node.js | Building Smart Gen-AI Chat & Voice Agents",
  pageTitle:
    "Jawad Iqbal — Senior Software Engineer & Full-Stack MERN + AI Developer",
  metaDescription:
    "Jawad Iqbal is a Senior Full-Stack (MERN + AI) Engineer in Lahore, Pakistan, scaling React, Next.js, Node.js, PostgreSQL, Voice AI & SaaS platforms.",
  url: "https://jawad-iqbal.vercel.app/",
  ogImage: "https://jawad-iqbal.vercel.app/jawad-iqbal-profile.png",
  ogImageAlt:
    "Jawad Iqbal profile photo — Senior Software Engineer & Full-Stack MERN + AI Developer",
  location: "Lahore, Pakistan",
  company: "Mammoth-AI",
  venture: "Hawkative Solutions",
  previousCompanies: "Scaylar Technologies, Xeven Solutions, Glare Technologies & Altegon",
  university: "International Islamic University, Islamabad",
  email: "jawadiqbal962@gmail.com",
  phone: "+92 314 9622724",
  twitterHandle: "@jawadiqbal3621",
  linkedinFollowers: "9,585+",
} as const;

export const SOCIAL_PROFILES: readonly SocialProfile[] = [
  {
    name: "LinkedIn",
    handle: "in/jawadiqbal962 · 9.5K+ followers",
    url: "https://www.linkedin.com/in/jawadiqbal962/",
    tagline:
      "Career history across Mammoth-AI, Scaylar, Xeven Solutions, 11 recommendations & technical articles",
    ariaLabel: "Connect with Jawad Iqbal on LinkedIn",
  },
  {
    name: "GitHub",
    handle: "@jawad-stack",
    url: "https://github.com/jawad-stack",
    tagline:
      "Open-source Next.js, React, TypeScript, Node.js & AI repositories",
    ariaLabel: "View Jawad Iqbal projects on GitHub",
  },
  {
    name: "Instagram",
    handle: "@jawwadiqbal362",
    url: "https://www.instagram.com/jawwadiqbal362",
    tagline: "Product builds, engineering milestones & daily highlights",
    ariaLabel: "Follow Jawad Iqbal on Instagram",
  },
  {
    name: "TikTok",
    handle: "@jawadiqbal362",
    url: "https://www.tiktok.com/@jawadiqbal362",
    tagline: "Short coding clips, AI workflows & full-stack web insights",
    ariaLabel: "Follow Jawad Iqbal on TikTok",
  },
] as const;

export const CORE_SKILLS: readonly string[] = [
  "React.js",
  "Next.js (14–16)",
  "TypeScript",
  "JavaScript (ES6+)",
  "Node.js & NestJS",
  "Express.js",
  "PostgreSQL & MySQL",
  "MongoDB & Prisma/Drizzle",
  "Voice AI (Vapi) & OpenAI",
  "Google Gemini & LangGraph",
  "AWS S3, GCP & Jenkins CI/CD",
  "Technical SEO & GEO",
] as const;
