import Title from "./Title";
import ProjectsCard from "./ProjectsCard";
import { projectOne, projectThree, projectTwo } from "../assets";
import { FadeIn } from "./FadeIn";

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-gray-700"
    >
      <FadeIn>
        <div className="flex justify-center items-center text-center">
          <Title
            title="Full-Stack React, Next.js & Node.js Work"
            des="My Projects"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">
          <ProjectsCard
            title="Tactical Cricket Stats Engine"
            des="AI-assisted cricket analytics web platform built by Jawad Iqbal with Next.js 15, TypeScript, LangGraph, Neon PostgreSQL, and interactive Recharts visualizations."
            src={projectOne}
            alt="Tactical Cricket Stats Engine project thumbnail by Jawad Iqbal"
            githubUrl="https://github.com/jawad-stack/cricket-stats"
            liveUrl="https://tactical-stats-engine.vercel.app"
          />
          <ProjectsCard
            title="Organic Bazaar E-Commerce"
            des="SEO-optimized full-stack e-commerce storefront developed with Next.js 15, TypeScript, MongoDB, Mongoose, Zustand cart state, and structured Product JSON-LD."
            src={projectTwo}
            alt="Organic Bazaar E-Commerce store thumbnail by Jawad Iqbal"
            githubUrl="https://github.com/jawad-stack/organicbazaar"
          />
          <ProjectsCard
            title="LinkedIn Autopilot Platform"
            des="Multi-brand content studio and automated scheduling platform built with Next.js, Express.js, Prisma, Neon PostgreSQL, and Google Gemini AI workflows."
            src={projectThree}
            alt="LinkedIn Autopilot automation dashboard thumbnail by Jawad Iqbal"
            githubUrl="https://github.com/jawad-stack/social-media-automation"
            liveUrl="https://linkedin-autopilot-smoky.vercel.app"
          />
          <ProjectsCard
            title="Mammoth Household Inventory"
            des="Offline-first Next.js PWA and Express REST API with Drizzle ORM, PostgreSQL, and Dexie IndexedDB synchronization for spatial household item tracking."
            src={projectThree}
            alt="Mammoth Household Inventory PWA thumbnail by Jawad Iqbal"
            githubUrl="https://github.com/jawad-stack/house-thing-finder"
            liveUrl="https://house-thing-finder-web-five.vercel.app"
          />
          <ProjectsCard
            title="Glare E-Commerce Platform"
            des="Full-stack MERN e-commerce application featuring responsive product browsing, shopping cart management, authentication, and RESTful backend services."
            src={projectOne}
            alt="Glare E-Commerce MERN web app thumbnail by Jawad Iqbal"
            githubUrl="https://github.com/jawad-stack/glare_ecommerce"
          />
          <ProjectsCard
            title="Real-Time Video Call Backend"
            des="Node.js and Express.js signaling backend built to support real-time peer-to-peer video communication, room management, and low-latency session coordination."
            src={projectTwo}
            alt="Real-Time Video Call Backend project thumbnail by Jawad Iqbal"
            githubUrl="https://github.com/jawad-stack/video-call-be"
          />
        </div>
      </FadeIn>
    </section>
  );
};

export default Projects;
