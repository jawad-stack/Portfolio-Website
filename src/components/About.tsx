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
              alt="Jawad Iqbal profile photo — Senior Full Stack MERN and AI Engineer in Lahore, Pakistan"
              className="w-full aspect-square object-cover rounded-lg"
            />
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <p>
                <span className="text-gray-400">Name:</span>{" "}
                <strong className="text-white">
                  {SITE_CONFIG.alternateName}
                </strong>
              </p>
              <p>
                <span className="text-gray-400">Role:</span>{" "}
                <span className="text-white">
                  Senior Full Stack (MERN + AI) Engineer
                </span>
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
                  Scaylar Technologies, Xeven Solutions, Glare &amp; Altegon
                </span>
              </p>
              <p>
                <span className="text-gray-400">Community:</span>{" "}
                <span className="text-white">
                  {SITE_CONFIG.linkedinFollowers} LinkedIn Followers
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
              Systems That Scale, Automate Operations &amp; Drive Revenue
            </h3>
            <p className="text-base text-gray-300 leading-7">
              <strong>Jawad Iqbal</strong> ({SITE_CONFIG.alternateName}) is a{" "}
              <strong>Senior Full-Stack (MERN + AI) Engineer</strong> based in{" "}
              <strong>Lahore, Pakistan</strong>, with five years of experience
              operating at the intersection of high-performance web architecture
              and Generative AI.
            </p>
            <p className="text-base text-gray-300 leading-7">
              For high-growth engineering teams, <strong>Jawad Iqbal</strong>{" "}
              brings deep ownership across <strong>React.js</strong>,{" "}
              <strong>Next.js</strong>, <strong>TypeScript</strong>,{" "}
              <strong>Node.js</strong>, <strong>NestJS</strong>,{" "}
              <strong>Express.js</strong>, <strong>PostgreSQL</strong>, and{" "}
              <strong>MongoDB</strong>—shipping secure APIs, deterministic AI
              workflows (<strong>LangGraph</strong>,{" "}
              <strong>Google Gemini</strong>, <strong>OpenAI</strong>), and
              real-time Voice AI (<strong>Vapi</strong>) without breaking core
              codebases.
            </p>
            <p className="text-base text-gray-300 leading-7">
              Currently a <strong>Senior Full Stack Engineer</strong> at{" "}
              <strong>Mammoth-AI</strong> (building multi-million-dollar
              enterprise fintech integrations with J.P. Morgan and automated
              extraction workflows), he previously led architecture at{" "}
              <strong>Scaylar Technologies</strong> (scaling an AI SaaS to
              400,000+ monthly visits and $1M+ ARR plus a 20k+ SKU Shopify sync
              platform) and delivered AI &amp; healthcare products at{" "}
              <strong>Xeven Solutions</strong>, <strong>Glare Technologies</strong>,
              and <strong>Altegon</strong>—while operating ventures at{" "}
              <strong>Hawkative Solutions</strong>.
            </p>

            <div>
              <h4 className="text-sm uppercase tracking-wider text-designColor font-titleFont mb-3">
                The Tech Engine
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
