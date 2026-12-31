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
          <p className="text-sm text-designColor tracking-[4px]">2021 - Present</p>
          <h3 className="text-3xl md:text-4xl font-bold">Job Experience</h3>
        </div>
        <div className="mt-6 lgl:mt-14 w-full min-h-[750px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Sr. Software Engineer"
            subTitle="Xeven Solutions - (2022 - Present)"
            result="Lahore, Pakistan"
            des="Leading frontend and MERN stack web application development with React.js, Next.js, TypeScript, and Node.js. Collaborating with cross-functional teams to ship scalable, maintainable, and high-performing production software."
          />
          <ResumeCard
            title="Software Engineer"
            subTitle="Altegon - (2021 - 2022)"
            result="Islamabad, Pakistan"
            des="Engineered responsive web interfaces and integrated RESTful APIs using React.js, JavaScript, and Node.js while improving component reusability and client-side performance."
          />
          <ResumeCard
            title="MERN Stack Developer"
            subTitle="Independent & Freelance - (2020 - Present)"
            result="Remote"
            des="Designing and delivering end-to-end full-stack applications using MongoDB, Express.js, React.js, Next.js, and Node.js, including e-commerce platforms, dashboards, and SEO-ready web apps."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
