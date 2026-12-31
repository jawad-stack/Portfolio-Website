import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Achievement = () => {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col lgl:flex-row gap-10 lgl:gap-20"
    >
      <div>
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2020 - Present</p>
          <h3 className="text-3xl md:text-4xl font-bold">Professional Courses</h3>
        </div>
        <div className="mt-6 lgl:mt-14 w-full min-h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Advance Node.js Course"
            subTitle="ProCodrr"
            result="In Progress"
            des="Deep dive into Node.js internals, event loop architecture, streams, buffers, Express.js performance patterns, and scalable backend design."
          />
          <ResumeCard
            title="Programming with JavaScript"
            subTitle="Meta"
            result="Completed"
            des="Covered modern ES6+ JavaScript fundamentals, functional and object-oriented programming, asynchronous patterns, and unit testing."
          />
          <ResumeCard
            title="ReactJS - Complete Guide for Frontend Web Development"
            subTitle="Udemy"
            result="Completed"
            des="Comprehensive training in React component architecture, hooks, state management, routing, and building responsive single-page applications."
          />
          <ResumeCard
            title="Foundations of User Experience (UX) Design"
            subTitle="Google"
            result="Completed"
            des="Studied user-centered design principles, wireframing, accessibility best practices, and usability testing for web applications."
          />
          <ResumeCard
            title="Introduction to Leadership"
            subTitle="Typsy"
            result="Completed"
            des="Focused on team communication, ownership, mentorship, and collaborative engineering leadership habits."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Achievement;
