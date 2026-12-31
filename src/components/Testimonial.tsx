import { useState } from "react";
import { RiStarFill } from "react-icons/ri";
import { HiArrowRight, HiArrowLeft } from "react-icons/hi";
import Title from "./Title";
import { quote } from "../assets";
import { FadeIn } from "./FadeIn";

interface Recommendation {
  initials: string;
  company: string;
  name: string;
  role: string;
  category: string;
  sourceDate: string;
  text: string;
  cardGradient: string;
}

const RECOMMENDATIONS: Recommendation[] = [
  {
    initials: "MF",
    company: "Xeven Solutions",
    name: "Muhammad Farhan Amir",
    role: "Head of Frontend Department",
    category: "Frontend Development",
    sourceDate: "via LinkedIn - Jan, 2023",
    text: "Having worked with Jawad for a year, I must say he is an excellent Individual as His ability to overcome challenges with a smile made him stand out as a cut above the rest!. I am impressed by his work ethic and communication skills. He is always eager to learn new technologies and clicks every little detail. We worked on several projects, and he was the best team mate one can ask for.",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
  {
    initials: "SN",
    company: "Xeven Solutions",
    name: "Samia Naeem",
    role: "Sr. Project Manager",
    category: "MERN Stack Development",
    sourceDate: "via LinkedIn - Jan 16, 2023",
    text: "Jawad is recently working on a project with me an I found me hardworking and a person who can take challenges. I saw in him a habit of taking ownership of things that I am assigning to him and it's a attribute of a future leader",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
  {
    initials: "FR",
    company: "Xeven Solutions",
    name: "Fahad Riaz",
    role: "Lead FullStack Engineer",
    category: "MERN Stack Development",
    sourceDate: "via LinkedIn - Feb 1, 2024",
    text: "I'll highly recommend Jawad for his all rounder skills. He is very collaborative. We worked on couple of projects in team at Xeven Solutions and I was really impressed by seeing his learning passion from his initial project. From his initial days to now, he gathered many skills in frontend and backend technologies. I believe he is a gem for the company.",
    cardGradient: "from-[#020617] to-[#23272b]",
  },
  {
    initials: "JA",
    company: "Xeven Solutions",
    name: "Jaffer Ali",
    role: "Sr. Software Engineer",
    category: "MERN Stack Development",
    sourceDate: "via LinkedIn - Jan 4, 2023",
    text: "Jawad is one very bright and eager to learn person and he is very hard working and dedicated person and gives 100% to his work.",
    cardGradient: "from-[#020617] to-[#23272b]",
  },
  {
    initials: "NI",
    company: "Xeven Solutions",
    name: "Najam Iqbal",
    role: "Software Quality Assurance Engineer",
    category: "MERN Stack Development",
    sourceDate: "via LinkedIn - Aug 8, 2024",
    text: "I had the pleasure of collaborating with Jawad on several projects, and his skills are truly exceptional. His attention to detail and commitment to delivering top-quality work are impressive. I highly recommend Jawad, as his all-around expertise and dedication are invaluable.",
    cardGradient: "from-[#020617] to-[#23272b]",
  },
];

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = RECOMMENDATIONS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonial"
      className="w-full py-20 border-b-[1px] border-b-gray-700"
    >
      <FadeIn>
        <div className="flex justify-center items-center text-center">
          <Title
            title="WHAT COLLEAGUES SAY"
            des="Testimonials & Recommendations"
          />
        </div>
        <div className="max-w-6xl mx-auto relative">
          <div className="flex justify-end gap-4 mb-6">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={handlePrev}
              className="w-14 h-12 bg-[#0c1821] hover:bg-black duration-300 rounded-md text-2xl text-gray-400 hover:text-white flex justify-center items-center shadow-shadowOne cursor-pointer"
            >
              <HiArrowLeft />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={handleNext}
              className="w-14 h-12 bg-[#0c1821] hover:bg-black duration-300 rounded-md text-2xl text-gray-400 hover:text-white flex justify-center items-center shadow-shadowOne cursor-pointer"
            >
              <HiArrowRight />
            </button>
          </div>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {RECOMMENDATIONS.map((item) => (
                <div key={item.name} className="w-full shrink-0">
                  <div className="w-full h-auto flex flex-col lgl:flex-row justify-between gap-6">
                    <div
                      className={`w-full lgl:w-[35%] bg-gradient-to-r ${item.cardGradient} p-8 rounded-lg shadow-shadowOne flex flex-col md:flex-row lgl:flex-col gap-6 justify-center md:justify-start lgl:justify-center`}
                    >
                      <div
                        role="img"
                        aria-label={`${item.name} — ${item.role} recommending Jawad Iqbal`}
                        className="w-24 h-24 md:w-28 md:h-28 rounded-xl bg-gradient-to-br from-[#0B1120] to-[#1e293b] border border-gray-700 flex items-center justify-center text-3xl font-bold text-designColor shadow-shadowOne shrink-0"
                      >
                        {item.initials}
                      </div>
                      <div className="w-full flex flex-col justify-end">
                        <p className="text-xs uppercase text-designColor tracking-wide mb-2">
                          {item.company}
                        </p>
                        <h3 className="text-2xl font-bold text-white">
                          {item.name}
                        </h3>
                        <p className="text-base tracking-wide text-gray-400">
                          {item.role}
                        </p>
                      </div>
                    </div>
                    <div className="w-full lgl:w-[60%] flex flex-col justify-between gap-4">
                      <img
                        className="w-16 bg-[#23272b] rounded-md p-2"
                        src={quote}
                        alt="Recommendation quote for Jawad Iqbal"
                      />
                      <div className="w-full py-8 bg-gradient-to-r from-[#0B1120] to-[#1e2024] rounded-lg shadow-shadowOne p-4 lgl:p-8 flex flex-col justify-center gap-6">
                        <div className="flex flex-col justify-between lgl:items-center py-4 border-b-2 border-b-gray-900">
                          <div>
                            <h3 className="text-xl lgl:text-2xl font-medium tracking-wide text-white text-center">
                              {item.category}
                            </h3>
                            <p className="text-base text-gray-400 mt-2 text-center">
                              {item.sourceDate}
                            </p>
                          </div>
                          <div
                            className="text-yellow-500 flex gap-1 mt-3"
                            aria-label="5 out of 5 stars"
                          >
                            <RiStarFill />
                            <RiStarFill />
                            <RiStarFill />
                            <RiStarFill />
                            <RiStarFill />
                          </div>
                        </div>
                        <p className="text-base font-titleFont text-gray-300 font-medium tracking-wide leading-7">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-3 mt-8">
            {RECOMMENDATIONS.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                aria-label={`View recommendation from ${item.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 cursor-pointer ${
                  idx === activeIndex ? "bg-designColor" : "bg-gray-600"
                }`}
              />
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};

export default Testimonial;
