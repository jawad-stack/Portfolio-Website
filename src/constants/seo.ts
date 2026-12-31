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
  primaryRole: "Senior Software Engineer & MERN Stack Developer",
  pageTitle: "Jawad Iqbal — Senior Software Engineer & MERN Stack Developer",
  metaDescription:
    "Jawad Iqbal is a Senior Software Engineer & MERN Stack Developer in Lahore, Pakistan, building scalable Next.js, React, Node.js, PostgreSQL & AI apps.",
  url: "https://jawad-iqbal.vercel.app/",
  ogImage: "https://jawad-iqbal.vercel.app/jawad-iqbal-profile.png",
  ogImageAlt:
    "Jawad Iqbal profile photo — Senior Software Engineer & MERN Stack Developer",
  location: "Lahore, Pakistan",
  company: "Mammoth-AI Pvt Ltd",
  venture: "Hawkative Solutions",
  previousCompanies: "Xeven Solutions & Altegon",
  university: "International Islamic University, Islamabad",
  email: "jawadiqbal962@gmail.com",
  phone: "+92 340 1501493",
  twitterHandle: "@jawadiqbal3621",
} as const;

export const SOCIAL_PROFILES: readonly SocialProfile[] = [
  {
    name: "LinkedIn",
    handle: "in/jawadiqbal962",
    url: "https://www.linkedin.com/in/jawadiqbal962/",
    tagline:
      "Career history across Mammoth-AI, Xeven Solutions, Altegon & endorsements",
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
  "Node.js",
  "Express.js",
  "PostgreSQL (Neon)",
  "MongoDB & Mongoose",
  "Prisma & Drizzle ORM",
  "Google Gemini & LangGraph",
  "Tailwind CSS",
  "Technical SEO & GEO",
] as const;
