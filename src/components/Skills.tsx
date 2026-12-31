import { motion } from "framer-motion";

interface SkillItem {
  name: string;
  level: string;
}

const FRONTEND_SKILLS: SkillItem[] = [
  { name: "Next.js (App Router, SSR/SSG)", level: "95%" },
  { name: "React.js & React Hooks", level: "96%" },
  { name: "TypeScript & JavaScript (ES6+)", level: "94%" },
  { name: "Tailwind CSS, shadcn/ui & MUI", level: "95%" },
  { name: "Redux Toolkit, React Query & PWAs", level: "90%" },
  { name: "Jest, Cypress & Automated QA", level: "86%" },
];

const BACKEND_AI_SKILLS: SkillItem[] = [
  { name: "Node.js, Express.js & NestJS", level: "94%" },
  { name: "Gen-AI Agents, LangGraph & OpenAI", level: "90%" },
  { name: "Voice AI (Vapi) & Twilio Real-Time", level: "88%" },
  { name: "PostgreSQL, MySQL, MongoDB & Prisma/Drizzle", level: "92%" },
  { name: "AWS S3, GCP, Vercel & Jenkins CI/CD", level: "87%" },
  { name: "Microservices, FinTech APIs & Shopify Sync", level: "90%" },
];

const SkillColumn = ({
  eyebrow,
  heading,
  items,
}: {
  eyebrow: string;
  heading: string;
  items: SkillItem[];
}) => (
  <div className="w-full lgl:w-1/2">
    <div className="py-12 font-titleFont flex flex-col gap-4">
      <p className="text-sm text-designColor tracking-[4px] uppercase">
        {eyebrow}
      </p>
      <h3 className="text-3xl md:text-4xl font-bold">{heading}</h3>
    </div>
    <div className="flex flex-col gap-6">
      {items.map((skill) => (
        <div key={skill.name} className="overflow-x-hidden">
          <p className="text-sm uppercase font-medium flex justify-between">
            <span>{skill.name}</span>
            <span className="text-designColor">{skill.level}</span>
          </p>
          <span className="w-full h-2 bgOpacity rounded-md inline-flex mt-2">
            <motion.span
              initial={false}
              animate={{ width: skill.level, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{ width: skill.level }}
              className="h-full bg-gradient-to-r from-blue-600 via-pink-500 to-red-500 rounded-md relative"
            >
              <span className="w-3 h-3 rounded-full bg-lightText absolute -top-0.5 right-0" />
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
      <SkillColumn
        eyebrow="Frontend & QA Craft"
        heading="Frontend & UI Architecture"
        items={FRONTEND_SKILLS}
      />
      <SkillColumn
        eyebrow="Backend, AI & Cloud Systems"
        heading="MERN, Voice AI & FinTech"
        items={BACKEND_AI_SKILLS}
      />
    </motion.div>
  );
};

export default Skills;
