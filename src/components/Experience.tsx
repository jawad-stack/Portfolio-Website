import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Experience = () => {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col lgl:flex-row gap-10 lgl:gap-20"
    >
      <div>
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2020 - Present</p>
          <h3 className="text-3xl md:text-4xl font-bold">Job Experience</h3>
        </div>
        <div className="mt-6 lgl:mt-14 w-full border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Senior Full Stack Engineer"
            subTitle="Mammoth-AI - (May 2026 - Present)"
            result="Lahore, Pakistan · Hybrid"
            des="Engineering enterprise fintech platforms processing multi-million-dollar transactions across multiple suppliers, building secure payment workflows and J.P. Morgan integrations, automated email extraction tooling, and Jenkins CI/CD pipelines."
          />
          <ResumeCard
            title="Senior Software Engineer"
            subTitle="Scaylar Technologies - (Aug 2025 - Apr 2026)"
            result="Lahore, Pakistan · Hybrid"
            des="Built a bi-directional commerce platform integrating 3+ suppliers and syncing 20k+ SKUs with Shopify (~40% fewer sync failures, ~30% higher throughput) on GCP (99.9%+ uptime). Architected an AI Voice SaaS (MERN + Vapi Voice AI, AWS, PostgreSQL, Stripe) scaling to 400k+ monthly visits and $1M+ ARR, while mentoring engineers."
          />
          <ResumeCard
            title="Founder & Full-Stack Operator"
            subTitle="Hawkative Solutions - (2020 - Present)"
            result="Lahore, Pakistan"
            des="Operating and shipping live SaaS, marketplace, and e-commerce platforms including Murammatwala (murammatwala.com), PostCadence / LinkedIn Autopilot, StayGuide AI, Organic Bazaar, and client products."
          />
          <ResumeCard
            title="Software Engineer (MERN & React.js)"
            subTitle="Xeven Solutions - (Jan 2022 - Jul 2025 · 3 yrs 7 mos)"
            result="Lahore, Pakistan"
            des="Led frontend and MERN teams of 3-5 engineers across enterprise AI and health-tech platforms: Zeal Driven (AI agreement analysis), Jinnalyst (AI interviewing), Naomi Health (consultations & video calls), Rehab Flow (dynamic SOAP clinical docs), Buch International Hospital, and Pindogo."
          />
          <ResumeCard
            title="Frontend Developer (React.js)"
            subTitle="Glare Technologies - (Aug 2023 - Mar 2024 · Part-time)"
            result="Dubai, UAE · Remote"
            des="Delivered responsive React.js web applications and reusable component architectures across international client engagements."
          />
          <ResumeCard
            title="Frontend Developer (React.js)"
            subTitle="Altegon - (Jun 2021 - Dec 2021)"
            result="Islamabad, Pakistan · Remote"
            des="Engineered responsive React.js user interfaces using React Hooks, modular state management, and RESTful API integrations."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
