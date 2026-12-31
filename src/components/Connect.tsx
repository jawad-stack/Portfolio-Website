import {
  FaExternalLinkAlt,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
} from "react-icons/fa";
import { SOCIAL_PROFILES, SocialProfile } from "../constants/seo";
import { FadeIn } from "./FadeIn";
import Title from "./Title";

const CONNECT_ICONS: Record<SocialProfile["name"], JSX.Element> = {
  LinkedIn: <FaLinkedinIn />,
  GitHub: <FaGithub />,
  Instagram: <FaInstagram />,
  TikTok: <FaTiktok />,
};

const Connect = () => {
  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="w-full py-20 border-b-[1px] border-b-gray-700"
    >
      <FadeIn>
        <div className="flex justify-center items-center text-center">
          <Title title="Official Profiles" des="Connect with Me" />
        </div>
        <p
          id="connect-heading"
          className="max-w-2xl mx-auto text-center text-base text-gray-300 mb-12 leading-7"
        >
          Follow or reach out to <strong>Jawad Iqbal</strong> across verified
          developer and social media channels for software engineering projects,
          MERN stack architecture, and collaboration.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {SOCIAL_PROFILES.map((profile) => (
            <a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="me noopener noreferrer"
              aria-label={profile.ariaLabel}
              className="group p-6 rounded-lg shadow-shadowOne bg-gradient-to-r from-[#0B1120] to-[#171d2b] border border-gray-800 hover:border-designColor transition-all duration-300 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between">
                <span className="w-12 h-12 rounded-md bg-black bg-opacity-40 text-designColor text-2xl inline-flex items-center justify-center shadow-shadowOne group-hover:scale-105 transition-transform duration-300">
                  {CONNECT_ICONS[profile.name]}
                </span>
                <FaExternalLinkAlt
                  className="text-sm text-gray-400 group-hover:text-designColor transition-colors duration-300"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl font-bold text-white group-hover:text-designColor transition-colors duration-300">
                  {profile.name}
                </h3>
                <p className="text-sm font-medium text-designColor">
                  {profile.handle}
                </p>
                <p className="text-sm text-gray-300 leading-6 mt-1">
                  {profile.tagline}
                </p>
              </div>
            </a>
          ))}
        </div>
      </FadeIn>
    </section>
  );
};

export default Connect;
