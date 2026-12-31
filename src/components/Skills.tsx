import { motion } from "framer-motion";

interface SkillBar {
  name: string;
  level: string;
  widthClass: string;
}

const FRONTEND_SKILLS: SkillBar[] = [
  { name: "React.js & Next.js (14–16)", level: "95%", widthClass: "w-[95%]" },
  { name: "TypeScript & JavaScript (ES6+)", level: "95%", widthClass: "w-[95%]" },
  { name: "HTML5, CSS3 & Tailwind CSS", level: "95%", widthClass: "w-[95%]" },
  { name: "Redux Toolkit, Zustand & PWA", level: "90%", widthClass: "w-[90%]" },
  { name: "Technical SEO, GEO & Core Web Vitals", level: "90%", widthClass: "w-[90%]" },
];

const BACKEND_AI_SKILLS: SkillBar[] = [
  { name: "Node.js & Express.js", level: "90%", widthClass: "w-[90%]" },
  { name: "PostgreSQL (Neon), Prisma & Drizzle", level: "88%", widthClass: "w-[88%]" },
  { name: "MongoDB & Mongoose", level: "85%", widthClass: "w-[85%]" },
  { name: "Google Gemini, OpenAI & LangGraph", level: "88%", widthClass: "w-[88%]" },
  { name: "REST APIs, OAuth 2.0, Stripe & Paddle", level: "90%", widthClass: "w-[90%]" },
];

const SkillColumn = ({
  heading,
  skills,
}: {
  heading: string;
  skills: SkillBar[];
}) => (
  <div className="w-full lgl:w-1/2">
    <div className="py-12 font-titleFont flex flex-col gap-4">
      <p className="text-sm text-designColor tracking-[4px] uppercase">
        Technical Stack
      </p>
      <h3 className="text-3xl md:text-4xl font-bold">{heading}</h3>
    </div>
    <div className="flex flex-col gap-6">
      {skills.map((skill) => (
        <div key={skill.name} className="overflow-x-hidden">
          <p className="text-sm uppercase font-medium">{skill.name}</p>
          <span className="w-full h-2 bgOpacity rounded-md inline-flex mt-2">
            <motion.span
              initial={false}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className={`${skill.widthClass} h-full bg-gradient-to-r from-blue-600 via-pink-500 to-red-500 rounded-md relative`}
            >
              <span className="absolute -top-7 right-0">{skill.level}</span>
            </motion.span>
          </span>
        </div>
      ))}
    </div>
  </div>
);

const Skills = () => {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col lgl:flex-row gap-10 lgl:gap-20"
    >
      <SkillColumn heading="Frontend & SEO Skills" skills={FRONTEND_SKILLS} />
      <SkillColumn
        heading="Backend, Database & AI Skills"
        skills={BACKEND_AI_SKILLS}
      />
    </motion.div>
  );
};

export default Skills;
