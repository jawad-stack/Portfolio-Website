import { logo } from "../assets";
import { navLinksdata } from "../constants";
import { SITE_CONFIG, SOCIAL_PROFILES } from "../constants/seo";
import { FadeIn } from "./FadeIn";
import SocialLinks from "./SocialLinks";

const FEATURED_REPOS = [
  {
    label: "Tactical Cricket Stats Engine",
    href: "https://github.com/jawad-stack/cricket-stats",
  },
  {
    label: "Organic Bazaar E-Commerce",
    href: "https://github.com/jawad-stack/organicbazaar",
  },
  {
    label: "LinkedIn Autopilot Platform",
    href: "https://github.com/jawad-stack/social-media-automation",
  },
  {
    label: "Mammoth Household Inventory",
    href: "https://github.com/jawad-stack/house-thing-finder",
  },
  {
    label: "Glare E-Commerce Platform",
    href: "https://github.com/jawad-stack/glare_ecommerce",
  },
];

const Footer = () => {
  return (
    <footer className="w-full py-20 h-auto border-b-[1px] border-b-gray-800">
      <FadeIn className="grid grid-cols-1 md:grid-cols-2 lgl:grid-cols-4 gap-8">
        <div className="w-full h-full flex flex-col gap-6">
          <a href="#home" className="flex gap-3 items-center">
            <img
              src={logo}
              alt="Jawad Iqbal profile photo"
              width={56}
              height={56}
              className="w-14 h-14 rounded-full object-cover"
            />
            <span className="text-2xl font-bold text-white capitalize">
              {SITE_CONFIG.fullName}
            </span>
          </a>
          <p className="text-sm text-gray-300 leading-6">
            {SITE_CONFIG.primaryRole} based in {SITE_CONFIG.location}.
          </p>
          <SocialLinks compact />
        </div>

        <div className="w-full h-full">
          <h3 className="text-xl uppercase text-designColor tracking-wider">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-3 font-titleFont font-medium py-5">
            {navLinksdata.slice(0, 5).map((item) => (
              <li key={item._id}>
                <a
                  href={`#${item.link}`}
                  className="text-base text-gray-300 hover:text-designColor duration-300"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full h-full">
          <h3 className="text-xl uppercase text-designColor tracking-wider">
            Connect
          </h3>
          <ul className="flex flex-col gap-3 font-titleFont font-medium py-5">
            {SOCIAL_PROFILES.map((profile) => (
              <li key={profile.name}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="text-base text-gray-300 hover:text-designColor duration-300"
                >
                  {profile.name} ({profile.handle})
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-base text-gray-300 hover:text-designColor duration-300"
              >
                {SITE_CONFIG.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="w-full h-full">
          <h3 className="text-xl uppercase text-designColor tracking-wider">
            Repositories
          </h3>
          <ul className="flex flex-col gap-3 font-titleFont font-medium py-5">
            {FEATURED_REPOS.map((repo) => (
              <li key={repo.href}>
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-gray-300 hover:text-designColor duration-300"
                >
                  {repo.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </footer>
  );
};

export default Footer;
