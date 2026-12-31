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
            title="Senior Software Engineer"
            subTitle="Mammoth-AI Pvt Ltd - (Present)"
            result="Lahore, Pakistan"
            des="Engineering full-stack AI and Next.js/TypeScript web platforms, offline-first spatial PWAs (Mammoth Household Inventory), PostgreSQL/Drizzle data models, and LLM evaluation tooling."
          />
          <ResumeCard
            title="Founder & Full-Stack Operator"
            subTitle="Hawkative Solutions - (2020 - Present)"
            result="Lahore, Pakistan"
            des="Operating and shipping live SaaS, marketplace, and e-commerce platforms including Murammatwala (murammatwala.com), PostCadence / LinkedIn Autopilot, StayGuide AI, Organic Bazaar, and client websites."
          />
          <ResumeCard
            title="Sr. Software Engineer"
            subTitle="Xeven Solutions - (2022 - 2025)"
            result="Lahore, Pakistan"
            des="Led frontend and MERN stack delivery across enterprise AI and healthcare products including Jinnalyst, Zeal Driven, Innotech AI Doctor, Buch International Hospital, Rehab Flow, and Pindogo video conferencing."
          />
          <ResumeCard
            title="Software Engineer"
            subTitle="Altegon - (2021 - 2022)"
            result="Islamabad, Pakistan"
            des="Engineered responsive React.js web interfaces and integrated RESTful APIs using JavaScript and Node.js while improving component reusability and client-side performance."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
