import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Achievement = () => {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col lgl:flex-row gap-10 lgl:gap-20"
    >
      <div className="w-full lgl:w-1/2">
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px] uppercase">
            Verified Credentials
          </p>
          <h3 className="text-3xl md:text-4xl font-bold">
            Professional Certifications & Courses
          </h3>
        </div>
        <div className="mt-6 lgl:mt-14 w-full border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="AWS S3 Basics"
            subTitle="Coursera — Issued Aug 2025"
            result="ID: WP5A0JOK4AC8"
            des="Hands-on cloud object storage architecture, bucket security policies, lifecycle management, and media delivery pipelines on Amazon Web Services."
          />
          <ResumeCard
            title="JavaScript — Advanced"
            subTitle="Naukrigulf — Issued Sep 2024"
            result="Verified Assessment"
            des="Validated deep proficiency in asynchronous JavaScript, closures, memory optimization, ESNext patterns, and runtime execution internals."
          />
          <ResumeCard
            title="Programming with JavaScript"
            subTitle="Meta — Issued Feb 2024"
            result="Coursera / Meta"
            des="Meta engineering certification covering functional programming, automated unit testing with Jest, DOM architecture, and modern JS modules."
          />
        </div>
      </div>

      <div className="w-full lgl:w-1/2">
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px] uppercase">
            Frontend, React & UX
          </p>
          <h3 className="text-3xl md:text-4xl font-bold">
            Frontend & Design Foundations
          </h3>
        </div>
        <div className="mt-6 lgl:mt-14 w-full border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="React JS Certificate"
            subTitle="HackerRank — Issued Sep 2023"
            result="ID: 85a6af3d4284"
            des="Timed technical assessment verifying state management, component lifecycle optimization, hooks, and interactive SPA architecture."
          />
          <ResumeCard
            title="ReactJS — Complete Guide for Frontend Web Development"
            subTitle="Udemy — Issued Sep 2022"
            result="UC-b58e23c2..."
            des="Credential ID UC-b58e23c2-8d93-48b2-8d7b-7a0548cca80f — comprehensive training across React hooks, Redux Toolkit, client-side routing, Babel.js, and scalable frontend architectures."
          />
          <ResumeCard
            title="Foundations of User Experience (UX) Design"
            subTitle="Google — Issued Jul 2022"
            result="ID: V4E3CCEEPDQK"
            des="Google UX credential focused on user-centered product research, wireframing, accessibility principles, and conversion-focused UI workflows."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Achievement;
