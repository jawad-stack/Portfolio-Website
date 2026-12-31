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
    "Jawad Iqbal is a Senior Software Engineer & MERN Stack Developer in Lahore, Pakistan, specializing in React, Next.js, Node.js, and scalable web apps.",
  url: "https://jawad-iqbal.vercel.app/",
  ogImage: "https://jawad-iqbal.vercel.app/jawad-iqbal-profile.png",
  ogImageAlt:
    "Jawad Iqbal profile photo — Senior Software Engineer & MERN Stack Developer",
  location: "Lahore, Pakistan",
  company: "Xeven Solutions",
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
    tagline: "Career history, Xeven Solutions experience & peer endorsements",
    ariaLabel: "Connect with Jawad Iqbal on LinkedIn",
  },
  {
    name: "GitHub",
    handle: "@jawad-stack",
    url: "https://github.com/jawad-stack",
    tagline: "Full-stack React, Next.js, TypeScript & Node.js repositories",
    ariaLabel: "View Jawad Iqbal projects on GitHub",
  },
  {
    name: "Instagram",
    handle: "@jawwadiqbal362",
    url: "https://www.instagram.com/jawwadiqbal362",
    tagline: "Developer life, software engineering updates & daily highlights",
    ariaLabel: "Follow Jawad Iqbal on Instagram",
  },
  {
    name: "TikTok",
    handle: "@jawadiqbal362",
    url: "https://www.tiktok.com/@jawadiqbal362",
    tagline: "Short coding tips, web development insights & tech clips",
    ariaLabel: "Follow Jawad Iqbal on TikTok",
  },
] as const;

export const CORE_SKILLS: readonly string[] = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript (ES6+)",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "RESTful APIs",
  "PostgreSQL",
] as const;
