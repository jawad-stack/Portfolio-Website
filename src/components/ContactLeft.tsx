import { contactImg } from "../assets";
import { SITE_CONFIG } from "../constants/seo";
import SocialLinks from "./SocialLinks";

const ContactLeft = () => {
  return (
    <div className="w-full lgl:w-[35%] h-full bg-gradient-to-r from-[#0B1120] to-[#0B1120] p-4 lgl:p-8 rounded-lg shadow-shadowOne flex flex-col gap-8 justify-center">
      <img
        className="w-full h-64 object-cover rounded-lg mb-2"
        src={contactImg}
        alt="Contact Jawad Iqbal — Senior Software Engineer collaboration"
      />
      <div className="flex flex-col gap-4">
        <h3 className="text-3xl font-bold text-white">
          {SITE_CONFIG.fullName}
        </h3>
        <p className="text-lg font-normal text-designColor">
          {SITE_CONFIG.primaryRole}
        </p>
        <p className="text-base text-gray-300 tracking-wide leading-6">
          Senior Full Stack Engineer at {SITE_CONFIG.company} and operator of{" "}
          {SITE_CONFIG.venture}. Available for senior engineering roles, Gen-AI
          Chat &amp; Voice Agent builds, and architecture consulting.
        </p>
        <p className="text-base text-gray-400 flex items-center gap-2">
          Location: <span className="text-lightText">{SITE_CONFIG.location}</span>
        </p>
        <p className="text-base text-gray-400 flex items-center gap-2">
          Phone:{" "}
          <a
            className="text-lightText hover:text-designColor transition-colors"
            href="tel:+923149622724"
          >
            {SITE_CONFIG.phone}
          </a>
        </p>
        <p className="text-base text-gray-400 flex items-center gap-2">
          Email:{" "}
          <a
            className="text-lightText hover:text-designColor transition-colors"
            href={`mailto:${SITE_CONFIG.email}`}
          >
            {SITE_CONFIG.email}
          </a>
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="text-base uppercase font-titleFont mb-2">Find me in</h2>
        <SocialLinks />
      </div>
    </div>
  );
};

export default ContactLeft;
