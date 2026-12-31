import { useState } from "react";
import Title from "./Title";
import ProjectsCard from "./ProjectsCard";
import { projectOne, projectThree, projectTwo } from "../assets";
import { FadeIn } from "./FadeIn";

type ProjectFilter = "all" | "ventures" | "enterprise";

interface PortfolioProject {
  title: string;
  group: "ventures" | "enterprise";
  category: string;
  impact: string;
  des: string;
  src: string;
  alt: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

const PROJECTS: PortfolioProject[] = [
  {
    title: "Murammatwala",
    group: "ventures",
    category: "Marketplace",
    impact: "28 Bilingual SEO/GEO Guides · Urdu & English",
    des: "Hyperlocal home and vehicle repair marketplace across Lahore, Jhelum, Islamabad, and GT Road operated by Hawkative Solutions, with Customer/Provider hubs, Meta Pixel attribution, and SSR/ISR guides.",
    src: projectTwo,
    alt: "Murammatwala repair marketplace built by Jawad Iqbal",
    techStack: ["Next.js 16", "React 19", "Express 5", "PostgreSQL 16", "TypeScript"],
    liveUrl: "https://www.murammatwala.com",
  },
  {
    title: "PostCadence (LinkedIn Autopilot)",
    group: "ventures",
    category: "AI SaaS",
    impact: "Official LinkedIn OAuth 2.0 · Multi-Brand AI",
    des: "AI-powered LinkedIn studio and scheduling platform isolating Personal and Hawkative Solutions voices, with Gemini drafting, RSS research, AES-256-GCM token encryption, Prisma job locking, and PWA support.",
    src: projectThree,
    alt: "PostCadence LinkedIn Autopilot AI SaaS by Jawad Iqbal",
    techStack: ["Next.js", "Express.js", "Prisma", "Neon PostgreSQL", "Gemini AI"],
    githubUrl: "https://github.com/jawad-stack/social-media-automation",
    liveUrl: "https://linkedin-autopilot-smoky.vercel.app",
  },
  {
    title: "Tactical Cricket Stats Engine",
    group: "ventures",
    category: "AI Analytics",
    impact: "1,600 Matches · 379,531 Deliveries · 29 Articles",
    des: "Natural-language IPL and PSL tactical analytics engine combining LangGraph and Google Gemini with deterministic PostgreSQL execution, Recharts visualizations, Playwright E2E, and 29 SQL-backed SEO guides.",
    src: projectOne,
    alt: "Tactical Cricket Stats Engine AI analytics platform by Jawad Iqbal",
    techStack: ["Next.js 15", "TypeScript", "LangGraph", "Neon PostgreSQL", "Recharts"],
    githubUrl: "https://github.com/jawad-stack/cricket-stats",
    liveUrl: "https://tactical-stats-engine.vercel.app",
  },
  {
    title: "StayGuide AI",
    group: "ventures",
    category: "Micro-SaaS",
    impact: "26-Route SaaS · QR Guest Guides & Paddle",
    des: "Mobile-first Micro-SaaS delivering AI-powered QR digital welcome books for US and UK Airbnb hosts, with host dashboards, guest /g/[slug] AI concierge chat, Neon Serverless, and Paddle billing.",
    src: projectThree,
    alt: "StayGuide AI QR welcome book SaaS by Jawad Iqbal",
    techStack: ["Next.js 16", "React 19", "Neon Serverless", "Gemini AI", "Paddle"],
    liveUrl: "https://stayguide-ai-pearl.vercel.app",
  },
  {
    title: "Organic Bazaar",
    group: "ventures",
    category: "D2C Store",
    impact: "10 SEO/GEO Guides · CWV & Product JSON-LD",
    des: "Pakistani D2C e-commerce storefront for Bilona Desi Ghee, raw honey, and farm staples featuring Zustand cart persistence, WhatsApp ordering, Core Web Vitals optimization, and structured Product schema.",
    src: projectTwo,
    alt: "Organic Bazaar e-commerce store by Jawad Iqbal",
    techStack: ["Next.js 15", "React 19", "MongoDB", "Zustand", "Tailwind v4"],
    githubUrl: "https://github.com/jawad-stack/organicbazaar",
    liveUrl: "https://organicbazaar.online",
  },
  {
    title: "Mammoth Household Inventory",
    group: "ventures",
    category: "Offline PWA",
    impact: "Offline-First Sync · Multi-Tenant API",
    des: "Spatial inventory PWA and Express REST API helping multi-person households track items across nested locations with Drizzle ORM, PostgreSQL full-text search, and Dexie IndexedDB offline queue sync.",
    src: projectOne,
    alt: "Mammoth Household Inventory PWA by Jawad Iqbal",
    techStack: ["Next.js 14", "Express.js", "PostgreSQL", "Drizzle ORM", "Dexie"],
    githubUrl: "https://github.com/jawad-stack/house-thing-finder",
    liveUrl: "https://house-thing-finder-web-five.vercel.app",
  },
  {
    title: "Mammoth-AI — J.P. Morgan FinTech",
    group: "enterprise",
    category: "Enterprise FinTech",
    impact: "Multi-Million-Dollar Supplier Volume · J.P. Morgan",
    des: "Enterprise fintech platform processing multi-million-dollar supplier transactions with secure J.P. Morgan banking integrations, automated email data extraction tooling, and Jenkins CI/CD pipelines.",
    src: projectOne,
    alt: "Mammoth-AI enterprise fintech platform engineered by Jawad Iqbal",
    techStack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Jenkins CI/CD"],
  },
  {
    title: "Scaylar — Voice AI SaaS & 20K+ SKU Sync",
    group: "enterprise",
    category: "Voice AI & Commerce",
    impact: "$1M+ ARR · 400K+ Visits · 20K+ Shopify SKUs",
    des: "Scaled a MERN + Vapi real-time Voice AI SaaS to 400,000+ monthly visits and $1M+ ARR (AWS/PostgreSQL/Stripe), and led a bi-directional Shopify 20k+ SKU sync platform on GCP (~40% fewer failures, ~30% faster throughput, 99.9%+ uptime).",
    src: projectThree,
    alt: "Scaylar Voice AI SaaS and Shopify 20k SKU sync architected by Jawad Iqbal",
    techStack: ["MERN", "Vapi Voice AI", "LangGraph", "GCP / AWS", "Shopify & Stripe"],
  },
  {
    title: "Naomi Health & Rehab Flow",
    group: "enterprise",
    category: "Health-Tech SaaS",
    impact: "Live Telehealth · Dynamic SOAP Documentation",
    des: "Scalable healthcare platforms engineered at Xeven Solutions featuring online clinical consultations, patient bookings, Vonage video calls, and dynamic SOAP clinical documentation workflows.",
    src: projectTwo,
    alt: "Naomi Health and Rehab Flow platforms built by Jawad Iqbal",
    techStack: ["React.js", "Node.js", "Express.js", "Vonage Video", "PostgreSQL"],
  },
  {
    title: "Jinnalyst — AI Talent Platform",
    group: "enterprise",
    category: "AI Platform",
    impact: "50% Reduction in Hiring Time",
    des: "AI-driven talent assessment platform featuring conversational AI screening chatbots, automated coding evaluations, and live avatar interviews built with React.js, Redux Toolkit, and generative AI APIs.",
    src: projectThree,
    alt: "Jinnalyst AI Talent Hunt platform built by Jawad Iqbal",
    techStack: ["React.js", "Redux Toolkit", "Gen AI", "RESTful APIs"],
  },
  {
    title: "Zeal Driven — AI Doc Analyzer",
    group: "enterprise",
    category: "AI & Document Ops",
    impact: "35% Better Document Comprehension · 300+ Page PDFs",
    des: "Full-stack AI agreement and document intelligence platform enabling interactive Q&A over complex files, Stripe subscription billing, and automated 300+ page PDF export workflows.",
    src: projectOne,
    alt: "Zeal Driven AI Document Analyzer built by Jawad Iqbal",
    techStack: ["React.js", "Node.js", "Express.js", "Stripe", "PDF Generation"],
  },
  {
    title: "Innotech — AI Doctor Platform",
    group: "enterprise",
    category: "Healthcare",
    impact: "33% Reduction in Appointment Time",
    des: "Global online AI-doctor consultation platform supporting patient registration, triage workflows, and recurring subscription plans built with TypeScript, Next.js, Node.js, and Express.",
    src: projectTwo,
    alt: "Innotech AI Doctor healthcare platform by Jawad Iqbal",
    techStack: ["Next.js", "TypeScript", "Node.js", "Express.js", "Tailwind CSS"],
  },
  {
    title: "Buch International Hospital",
    group: "enterprise",
    category: "Healthcare",
    impact: "250-Bedded Facility · 17% Process Gain",
    des: "Comprehensive facility and clinical workflow management application built for a 250-bedded hospital covering medical, surgical, and administrative coordination.",
    src: projectOne,
    alt: "Buch International Hospital web portal built by Jawad Iqbal",
    techStack: ["React.js", "JavaScript", "Redux Toolkit", "Bootstrap"],
  },
  {
    title: "Pindogo — Video Conferencing",
    group: "enterprise",
    category: "Real-Time",
    impact: "Unlimited Free Meeting Rooms",
    des: "Zoom-style real-time video conferencing platform with unlimited meeting minutes, low-latency Socket.io signaling, and Node.js/Express backend room management.",
    src: projectTwo,
    alt: "Pindogo video conferencing app by Jawad Iqbal",
    techStack: ["React.js", "Socket.io", "Node.js", "Express.js", "Redux Toolkit"],
    githubUrl: "https://github.com/jawad-stack/video-call-be",
  },
  {
    title: "Client Builds: Rathmann SHK & Zoshan",
    group: "enterprise",
    category: "Client Web",
    impact: "Bilingual DE/EN Site & Zero-DB WhatsApp Menu",
    des: "Bilingual German/English Next.js 14 site for Berlin master craftsman Olaf Rathmann SHK alongside a zero-database Next.js 16 restaurant menu and 1-tap WhatsApp cart with FastFoodRestaurant JSON-LD.",
    src: projectThree,
    alt: "Client Next.js websites Olaf Rathmann SHK and Zoshan built by Jawad Iqbal",
    techStack: ["Next.js 14/16", "React 19", "TypeScript", "Tailwind v4", "JSON-LD"],
  },
];

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: `All Projects (${PROJECTS.length})` },
  {
    id: "ventures",
    label: `Live Products & SaaS (${PROJECTS.filter((p) => p.group === "ventures").length})`,
  },
  {
    id: "enterprise",
    label: `FinTech, AI & Enterprise (${PROJECTS.filter((p) => p.group === "enterprise").length})`,
  },
];

const Projects = () => {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-gray-700"
    >
      <FadeIn>
        <div className="flex justify-center items-center text-center">
          <Title
            title="Live Ventures, AI SaaS & Enterprise Delivery"
            des="My Projects"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {FILTERS.map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFilter(tab.id)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-designColor text-white border-designColor"
                    : "bg-[#151c2f] text-gray-300 border-gray-700 hover:border-designColor"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-10">
          {PROJECTS.map((project) => {
            const isVisible = filter === "all" || project.group === filter;
            return (
              <div
                key={project.title}
                className={isVisible ? "block h-full" : "hidden"}
              >
                <ProjectsCard
                  title={project.title}
                  category={project.category}
                  impact={project.impact}
                  des={project.des}
                  src={project.src}
                  alt={project.alt}
                  techStack={project.techStack}
                  githubUrl={project.githubUrl}
                  liveUrl={project.liveUrl}
                />
              </div>
            );
          })}
        </div>
      </FadeIn>
    </section>
  );
};

export default Projects;
