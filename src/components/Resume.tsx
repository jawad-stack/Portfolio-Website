import { useState } from "react";
import Title from "./Title";
import Education from "./Education";
import Skills from "./Skills";
import Experience from "./Experience";
import Achievement from "./Achievement";
import { FadeIn } from "./FadeIn";

type ResumeTab = "education" | "skills" | "experience" | "courses";

const TABS: { id: ResumeTab; label: string }[] = [
  { id: "education", label: "Education" },
  { id: "skills", label: "Professional Skills" },
  { id: "experience", label: "Experience" },
  { id: "courses", label: "Courses" },
];

const Resume = () => {
  const [activeTab, setActiveTab] = useState<ResumeTab>("education");

  return (
    <section
      id="resume"
      className="w-full py-20 border-b-[1px] border-b-gray-700"
    >
      <FadeIn>
        <div className="flex justify-center items-center text-center">
          <Title title="5+ YEARS OF EXPERIENCE" des="My Resume" />
        </div>
        <div>
          <div
            role="tablist"
            aria-label="Resume sections"
            className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${
                    isSelected
                      ? "border-designColor rounded-lg"
                      : "border-transparent"
                  } resumeLi`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
        <div role="tabpanel" hidden={activeTab !== "education"}>
          <Education />
        </div>
        <div role="tabpanel" hidden={activeTab !== "skills"}>
          <Skills />
        </div>
        <div role="tabpanel" hidden={activeTab !== "experience"}>
          <Experience />
        </div>
        <div role="tabpanel" hidden={activeTab !== "courses"}>
          <Achievement />
        </div>
      </FadeIn>
    </section>
  );
};

export default Resume;
