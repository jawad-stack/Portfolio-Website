import { useTypewriter, Cursor } from "react-simple-typewriter";
import { FaReact } from "react-icons/fa";
import {
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiTypescript,
} from "react-icons/si";
import { SITE_CONFIG } from "../constants/seo";
import { FadeIn } from "./FadeIn";
import SocialLinks from "./SocialLinks";

const HERO_METRICS = [
  { value: "5+", label: "Years Experience" },
  { value: "15+", label: "Projects Delivered" },
  { value: "30%", label: "Faster Load Times" },
  { value: "90+", label: "Technical SEO / GEO" },
];

const LeftBanner = () => {
  const [text] = useTypewriter({
    words: [
      "Next.js, React.js & TypeScript.",
      "Scalable MERN & PostgreSQL Apps.",
      "Google Gemini & LangGraph AI.",
      "Technical SEO & Core Web Vitals.",
    ],
    loop: true,
    typeSpeed: 20,
    deleteSpeed: 10,
    delaySpeed: 2000,
  });

  return (
    <FadeIn immediate className="w-full lgl:w-1/2 flex flex-col gap-10 z-10">
      <div className="flex flex-col gap-5">
        <p className="text-sm uppercase tracking-[3px] text-designColor font-medium">
          Welcome to my portfolio
        </p>
        <h1 className="text-4xl sm:text-5xl lgl:text-6xl font-bold text-white leading-tight">
          Hi, I&apos;m{" "}
          <span className="text-designColor">{SITE_CONFIG.fullName}</span>
          <span className="block text-2xl sm:text-3xl lgl:text-4xl font-semibold text-gray-200 mt-3">
            {SITE_CONFIG.primaryRole}
          </span>
        </h1>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-300 min-h-[2rem]">
          Specializing in{" "}
          <span>{text || "Next.js, React.js, Node.js & AI."}</span>
          <Cursor cursorStyle="|" cursorColor="#ff014f" />
        </h2>
        <p className="text-base font-bodyFont leading-7 tracking-wide text-gray-300">
          Based in {SITE_CONFIG.location} with 5+ years of experience across{" "}
          {SITE_CONFIG.company}, {SITE_CONFIG.previousCompanies}, and{" "}
          {SITE_CONFIG.venture}, Jawad Iqbal builds production React.js and
          Next.js web applications, Node.js and Express APIs, PostgreSQL and
          MongoDB data architectures, and applied Google Gemini AI platforms.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {HERO_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg bg-black bg-opacity-30 border border-gray-800 px-3 py-3 shadow-shadowOne"
          >
            <p className="text-2xl font-bold text-designColor font-titleFont">
              {metric.value}
            </p>
            <p className="text-xs text-gray-300 mt-1">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col xl:flex-row gap-6 lgl:gap-4 justify-between">
        <div>
          <h2 className="text-base uppercase font-titleFont mb-4">
            Find me in
          </h2>
          <SocialLinks />
        </div>
        <div>
          <h2 className="text-base uppercase font-titleFont mb-4">
            Best Skill On
          </h2>
          <div className="flex flex-wrap gap-4">
            <span className="bannerIcon" title="React.js" aria-label="React.js">
              <FaReact />
            </span>
            <span className="bannerIcon" title="Next.js" aria-label="Next.js">
              <SiNextdotjs />
            </span>
            <span
              className="bannerIcon"
              title="TypeScript"
              aria-label="TypeScript"
            >
              <SiTypescript />
            </span>
            <span className="bannerIcon" title="Node.js" aria-label="Node.js">
              <SiNodedotjs />
            </span>
            <span
              className="bannerIcon"
              title="PostgreSQL"
              aria-label="PostgreSQL"
            >
              <SiPostgresql />
            </span>
            <span className="bannerIcon" title="MongoDB" aria-label="MongoDB">
              <SiMongodb />
            </span>
          </div>
        </div>
      </div>
    </FadeIn>
  );
};

export default LeftBanner;
