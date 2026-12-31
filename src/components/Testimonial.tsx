import { useState } from "react";
import { RiStarFill } from "react-icons/ri";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi";
import { FaLinkedin } from "react-icons/fa";
import Title from "./Title";
import { quote } from "../assets/index";
import { SOCIAL_PROFILES } from "../constants/seo";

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
    initials: "AJ",
    company: "Enterprise AI · Direct Manager",
    name: "Aalishan Jami",
    role: "Digital Transformation Partner | CTO & CAIO",
    category: "Leadership & Technical Depth",
    sourceDate: "LinkedIn Recommendation · Aug 17, 2026",
    text: "Jawad is smart and has excellent professional ethics. For the months I worked with him, I found energy, responsibility, technical depth and willingness to solve new challenges. Lastly, he exhibits teamwork and enjoys training his juniors while at it. I wish him the best for his future.",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
  {
    initials: "FR",
    company: "Jeeny / Xeven Solutions",
    name: "Fahad Riaz",
    role: "Sr. Full Stack Engineer @ Jeeny · Managed Jawad Directly",
    category: "Full-Stack MERN Leadership",
    sourceDate: "LinkedIn Recommendation · Feb 1, 2024",
    text: "I'll highly recommend Jawad for his all rounder skills. He is very collaborative. We worked on couple of projects in team at Xeven Solutions and I was really impressed by seeing his learning passion from his initial project. From his initial days to now, he gathered many skills in frontend and backend technologies. I believe he is a gem for the company.",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
  {
    initials: "AM",
    company: "TU Ilmenau · Full-Stack TypeScript",
    name: "Azhar Mehmood",
    role: "Software Engineer | TypeScript, NestJS, Next.js & PostgreSQL",
    category: "MERN Architecture & Execution",
    sourceDate: "LinkedIn Recommendation · Nov 1, 2024",
    text: "I am pleased to recommend Jawad Iqbal, an accomplished Full Stack MERN developer. I have been consistently impressed by his technical proficiency and commitment to excellence. Jawad excels in developing robust web applications, seamlessly integrating both front-end and back-end technologies. His analytical mindset and attention to detail enable him to tackle challenges effectively, delivering high-quality solutions on time.",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
  {
    initials: "NI",
    company: "Aion Digital · QA Automation & AI",
    name: "Muhammad Najam Iqbal",
    role: "Senior SQA Engineer @ Aion Digital | Playwright, Cypress & AI",
    category: "Quality & Engineering Rigor",
    sourceDate: "LinkedIn Recommendation · Aug 8, 2024",
    text: "I had the pleasure of collaborating with Jawad on several projects, and his skills are truly exceptional. His attention to detail and commitment to delivering top-quality work are impressive. I highly recommend Jawad, as his all-around expertise and dedication are invaluable.",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
  {
    initials: "NK",
    company: "Healthcare SaaS · Stripe & Twilio",
    name: "Muhammad Nouman Khan",
    role: "Senior .NET Engineer | ASP.NET Core, Microservices & SaaS",
    category: "Cross-Stack Backend & Frontend Delivery",
    sourceDate: "LinkedIn Recommendation · Mar 14, 2023",
    text: "As a backend developer, I had the opportunity to collaborate with Jawad on several projects. His attention to detail and dedication to delivering quality work is unparalleled. He has a keen eye for identifying potential issues and is always willing to go the extra mile to ensure that our projects are delivered on time and within budget.",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
  {
    initials: "SN",
    company: "Health-Tech Product Leader",
    name: "Samia Naeem, PMP®",
    role: "Sr. Project Manager, PMP® | HIPAA Certified",
    category: "Ownership & Product Delivery",
    sourceDate: "LinkedIn Recommendation · Jan 16, 2023",
    text: "Jawad worked closely with me and proved himself hardworking and ready to take on hard engineering challenges. I saw in him a consistent habit of taking ownership of everything assigned to him, and that accountability is the true hallmark of a future engineering leader.",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
  {
    initials: "MF",
    company: "Al Khidmat Foundation / Xeven Solutions",
    name: "Muhammad Farhan Aamir",
    role: "Full Stack Engineer · Managed Jawad Directly",
    category: "Communication & Flexible Code",
    sourceDate: "LinkedIn Recommendation · Jan 4, 2023",
    text: "Having worked with Jawad for a year, I must say he is an excellent individual as his ability to overcome challenges with a smile made him stand out as a cut above the rest! He pays attention to user requirements and uses his excellent communication skills to handle every scenario with flexible code. We worked on several projects, and he was the best teammate one can ask for.",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
  {
    initials: "JA",
    company: "High-Concurrency AI & LLMs",
    name: "Jaffer A.",
    role: "Senior Software Engineer | Python, FastAPI, Next.js & LLMs",
    category: "Commitment & Learning Velocity",
    sourceDate: "LinkedIn Recommendation · Jan 4, 2023",
    text: "Jawad is a very bright, eager-to-learn, hardworking, and dedicated engineer who gives 100% to his work and consistently pushes team standards forward.",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
  {
    initials: "AA",
    company: "Jazz · Business Ops & QA",
    name: "Arslan Aslam",
    role: "Business Operations & Performance Reporting Specialist @ Jazz",
    category: "Client Collaboration & Execution",
    sourceDate: "LinkedIn Recommendation · Jan 4, 2023",
    text: "Jawad is amazing at his job! He knows his way around people, he is great with clients, does whatever it takes to help colleagues, and gets things done. He makes sure the team stays on the right path to achieve the goal. His assistance definitely made a huge impact on our success.",
    cardGradient: "from-[#1e2024] to-[#23272b]",
  },
];

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = RECOMMENDATIONS.length;

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonial"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <div className="flex flex-col items-center text-center">
        <Title
          title="11 VERIFIED LINKEDIN RECOMMENDATIONS"
          des="What CTOs, Managers & Peers Say"
        />
        <a
          href={`${
            SOCIAL_PROFILES.find((p) => p.name === "LinkedIn")?.url ??
            "https://www.linkedin.com/in/jawadiqbal962/"
          }details/recommendations/`}
          target="_blank"
          rel="noopener noreferrer"
          className="-mt-8 mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-designColor hover:underline"
        >
          <FaLinkedin /> View all 11 recommendations on LinkedIn →
        </a>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {RECOMMENDATIONS.map((item) => (
              <div key={item.name} className="w-full flex-shrink-0 px-1">
                <div className="w-full h-auto flex flex-col lgl:flex-row justify-between gap-6">
                  <div
                    className={`w-full lgl:w-[35%] h-auto bg-gradient-to-r ${item.cardGradient} p-8 rounded-lg shadow-shadowOne flex flex-col justify-between gap-6`}
                  >
                    <div className="w-20 h-20 rounded-full bg-designColor/15 border border-designColor/40 flex items-center justify-center text-2xl font-bold text-designColor">
                      {item.initials}
                    </div>
                    <div className="flex flex-col justify-end">
                      <p className="text-xs uppercase text-designColor tracking-wide mb-2">
                        {item.company}
                      </p>
                      <h3 className="text-2xl font-bold text-lightText">
                        {item.name}
                      </h3>
                      <p className="text-sm tracking-wide text-gray-400 mt-1">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div className="w-full lgl:w-[62%] h-full flex flex-col justify-between">
                    <div className="hidden lgl:flex justify-between items-center mb-4">
                      <img
                        className="w-16 opacity-60"
                        src={quote}
                        alt="Quotation mark icon"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={prevSlide}
                          aria-label="Previous recommendation"
                          className="w-12 h-10 bg-[#0c1821] hover:bg-black duration-300 rounded-md text-xl text-gray-400 hover:text-designColor flex justify-center items-center shadow-shadowOne cursor-pointer"
                        >
                          <HiArrowLeft />
                        </button>
                        <button
                          type="button"
                          onClick={nextSlide}
                          aria-label="Next recommendation"
                          className="w-12 h-10 bg-[#0c1821] hover:bg-black duration-300 rounded-md text-xl text-gray-400 hover:text-designColor flex justify-center items-center shadow-shadowOne cursor-pointer"
                        >
                          <HiArrowRight />
                        </button>
                      </div>
                    </div>

                    <div className="w-full py-10 bg-gradient-to-r from-[#1e2024] to-[#23272b] rounded-lg shadow-shadowOne p-4 lgl:p-8 flex flex-col justify-center gap-4 lgl:gap-8">
                      <div className="flex flex-col justify-between lgl:items-center py-4 border-b-2 border-b-gray-900 lgl:flex-row gap-3">
                        <div>
                          <h4 className="text-xl lgl:text-2xl font-medium tracking-wide text-lightText">
                            {item.category}
                          </h4>
                          <p className="text-sm text-gray-400 mt-1">
                            {item.sourceDate}
                          </p>
                        </div>
                        <div className="text-yellow-500 flex gap-1">
                          {[...Array(5)].map((_, idx) => (
                            <RiStarFill key={idx} />
                          ))}
                        </div>
                      </div>
                      <p className="text-base font-titleFont text-gray-300 font-medium tracking-wide leading-7">
                        &ldquo;{item.text}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-center gap-3 mt-8">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous recommendation"
            className="lgl:hidden w-10 h-10 bg-[#0c1821] hover:bg-black rounded-md text-lg text-gray-400 hover:text-designColor flex justify-center items-center shadow-shadowOne cursor-pointer"
          >
            <HiArrowLeft />
          </button>
          {RECOMMENDATIONS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View recommendation from ${item.name}`}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "bg-designColor w-6"
                  : "bg-gray-600 hover:bg-gray-400"
              }`}
            />
          ))}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next recommendation"
            className="lgl:hidden w-10 h-10 bg-[#0c1821] hover:bg-black rounded-md text-lg text-gray-400 hover:text-designColor flex justify-center items-center shadow-shadowOne cursor-pointer"
          >
            <HiArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
