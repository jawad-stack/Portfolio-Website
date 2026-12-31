import { logo } from "../assets";
import { CORE_SKILLS, SITE_CONFIG } from "../constants/seo";
import { FadeIn } from "./FadeIn";
import Title from "./Title";

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full py-20 border-b-[1px] border-b-gray-700"
    >
      <FadeIn immediate>
        <div className="flex justify-center items-center text-center">
          <Title title="Introduction" des="About Jawad Iqbal" />
        </div>
        <div className="grid grid-cols-1 lgl:grid-cols-12 gap-10 items-start">
          <div className="lgl:col-span-4 bg-gradient-to-r from-[#0B1120] to-[#131b2e] p-6 rounded-lg shadow-shadowOne border border-gray-800 flex flex-col gap-5">
            <img
              src={logo}
              width={512}
              height={512}
              alt="Jawad Iqbal profile photo — Senior Software Engineer in Lahore, Pakistan"
              className="w-full aspect-square object-cover rounded-lg"
            />
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <p>
                <span className="text-gray-400">Name:</span>{" "}
                <strong className="text-white">{SITE_CONFIG.fullName}</strong>
              </p>
              <p>
                <span className="text-gray-400">Role:</span>{" "}
                <span className="text-white">{SITE_CONFIG.primaryRole}</span>
              </p>
              <p>
                <span className="text-gray-400">Experience:</span>{" "}
                <span className="text-white">5+ Years (15+ Projects)</span>
              </p>
              <p>
                <span className="text-gray-400">Current:</span>{" "}
                <span className="text-white">
                  {SITE_CONFIG.company} &amp; {SITE_CONFIG.venture}
                </span>
              </p>
              <p>
                <span className="text-gray-400">Previous:</span>{" "}
                <span className="text-white">
                  {SITE_CONFIG.previousCompanies}
                </span>
              </p>
              <p>
                <span className="text-gray-400">Location:</span>{" "}
                <span className="text-white">{SITE_CONFIG.location}</span>
              </p>
              <p>
                <span className="text-gray-400">Education:</span>{" "}
                <span className="text-white">
                  BS Software Engineering, IIUI
                </span>
              </p>
            </div>
          </div>

          <div className="lgl:col-span-8 bg-gradient-to-r from-[#0B1120] to-[#131b2e] p-6 md:p-8 rounded-lg shadow-shadowOne border border-gray-800 flex flex-col gap-6">
            <h3
              id="about-heading"
              className="text-2xl md:text-3xl font-bold text-white font-titleFont"
            >
              Full-Stack Next.js, MERN &amp; AI Product Engineering
            </h3>
            <p className="text-base text-gray-300 leading-7">
              <strong>Jawad Iqbal</strong> (Muhammad Jawad Iqbal) is a{" "}
              <strong>Senior Software Engineer &amp; MERN Stack Developer</strong>{" "}
              based in <strong>Lahore, Pakistan</strong>, with more than five
              years of experience designing, building, and scaling production
              web applications, SaaS products, and AI-powered platforms.
            </p>
            <p className="text-base text-gray-300 leading-7">
              With deep specialization in <strong>React.js</strong>,{" "}
              <strong>Next.js (14–16)</strong>, <strong>TypeScript</strong>, and{" "}
              <strong>Tailwind CSS</strong> on the frontend—paired with{" "}
              <strong>Node.js</strong>, <strong>Express.js</strong>,{" "}
              <strong>PostgreSQL (Neon)</strong>, <strong>MongoDB</strong>,{" "}
              <strong>Prisma / Drizzle ORM</strong>, and{" "}
              <strong>Google Gemini &amp; LangGraph</strong> on the
              backend—Jawad Iqbal delivers fast, accessible, and SEO/GEO-ready
              digital systems end to end.
            </p>
            <p className="text-base text-gray-300 leading-7">
              After earning his Bachelor of Science in Software Engineering from{" "}
              <strong>International Islamic University, Islamabad</strong>, Jawad
              Iqbal engineered web platforms at <strong>Altegon</strong> and led
              enterprise AI and healthcare delivery at{" "}
              <strong>Xeven Solutions</strong> (including Jinnalyst, Zeal Driven,
              Innotech AI Doctor, Buch International Hospital, Rehab Flow, and
              Pindogo). Today, he builds full-stack AI systems at{" "}
              <strong>Mammoth-AI Pvt Ltd</strong> and operates{" "}
              <strong>Hawkative Solutions</strong>—powering live ventures
              including <strong>Murammatwala</strong>,{" "}
              <strong>PostCadence (LinkedIn Autopilot)</strong>,{" "}
              <strong>Tactical Cricket Stats Engine</strong>,{" "}
              <strong>StayGuide AI</strong>, and{" "}
              <strong>Organic Bazaar</strong>.
            </p>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-designColor font-titleFont mb-3">
                Core Technologies
              </h4>
              <ul className="flex flex-wrap gap-2">
                {CORE_SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-md bg-black bg-opacity-40 text-gray-200 border border-gray-700"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
};

export default About;
