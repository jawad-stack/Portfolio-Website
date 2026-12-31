import { useTypewriter, Cursor } from "react-simple-typewriter";
import { FaReact } from "react-icons/fa";
import {
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
} from "react-icons/si";
import { SITE_CONFIG } from "../constants/seo";
import { FadeIn } from "./FadeIn";
import SocialLinks from "./SocialLinks";

const LeftBanner = () => {
  const [text] = useTypewriter({
    words: [
      "React.js & Next.js Frontends.",
      "Scalable MERN Stack Apps.",
      "Node.js & Express APIs.",
    ],
    loop: true,
    typeSpeed: 20,
    deleteSpeed: 10,
    delaySpeed: 2000,
  });

  return (
    <FadeIn immediate className="w-full lgl:w-1/2 flex flex-col gap-12 z-10">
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
          Specializing in <span>{text || "React.js, Next.js & Node.js."}</span>
          <Cursor cursorStyle="|" cursorColor="#ff014f" />
        </h2>
        <p className="text-base font-bodyFont leading-7 tracking-wide text-gray-300">
          Based in {SITE_CONFIG.location} and currently working at{" "}
          {SITE_CONFIG.company}, Jawad Iqbal builds dynamic React.js and Next.js
          web applications, scalable Node.js and Express.js backend APIs, and
          high-performing MongoDB and TypeScript solutions.
        </p>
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
              title="Express.js"
              aria-label="Express.js"
            >
              <SiExpress />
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
