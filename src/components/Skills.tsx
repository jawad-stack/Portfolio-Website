import { motion } from "framer-motion";

interface SkillBar {
  name: string;
  level: string;
  widthClass: string;
}

const FRONTEND_SKILLS: SkillBar[] = [
  { name: "React.js", level: "95%", widthClass: "w-[95%]" },
  { name: "Next.js", level: "85%", widthClass: "w-[85%]" },
  { name: "TypeScript & JavaScript", level: "95%", widthClass: "w-[95%]" },
  { name: "HTML5 & Semantic Markup", level: "95%", widthClass: "w-[95%]" },
  { name: "CSS3 & Tailwind CSS", level: "90%", widthClass: "w-[90%]" },
];

const MERN_SKILLS: SkillBar[] = [
  { name: "React.js", level: "95%", widthClass: "w-[95%]" },
  { name: "Node.js", level: "90%", widthClass: "w-[90%]" },
  { name: "Express.js", level: "90%", widthClass: "w-[90%]" },
  { name: "MongoDB & PostgreSQL", level: "85%", widthClass: "w-[85%]" },
  { name: "JavaScript (ES6+)", level: "95%", widthClass: "w-[95%]" },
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
      <SkillColumn heading="Frontend Skills" skills={FRONTEND_SKILLS} />
      <SkillColumn heading="MERN Stack Skills" skills={MERN_SKILLS} />
    </motion.div>
  );
};

export default Skills;
