import { logo } from "../assets";
import { navLinksdata } from "../constants";
import { SITE_CONFIG, SOCIAL_PROFILES } from "../constants/seo";
import { FadeIn } from "./FadeIn";
import SocialLinks from "./SocialLinks";

const LIVE_VENTURES = [
  {
    label: "Murammatwala Marketplace",
    href: "https://www.murammatwala.com",
  },
  {
    label: "PostCadence (LinkedIn Autopilot)",
    href: "https://linkedin-autopilot-smoky.vercel.app",
  },
  {
    label: "Tactical Cricket Stats Engine",
    href: "https://tactical-stats-engine.vercel.app",
  },
  {
    label: "StayGuide AI",
    href: "https://stayguide-ai-pearl.vercel.app",
  },
  {
    label: "Organic Bazaar Store",
    href: "https://organicbazaar.online",
  },
  {
    label: "Mammoth Household Inventory",
    href: "https://house-thing-finder-web-five.vercel.app",
  },
];

interface FooterProps {
  onNavigate?: (path: string) => void;
}

const Footer = ({ onNavigate }: FooterProps) => {
  return (
    <footer className="w-full py-20 h-auto border-b-[1px] border-b-gray-800">
      <FadeIn className="grid grid-cols-1 md:grid-cols-2 lgl:grid-cols-4 gap-8">
        <div className="w-full h-full flex flex-col gap-6">
          <a
            href="/"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate("/");
              }
            }}
            className="flex gap-3 items-center"
          >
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
            {SITE_CONFIG.primaryRole} at {SITE_CONFIG.company} &amp;{" "}
            {SITE_CONFIG.venture} in {SITE_CONFIG.location}.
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
                  href={item.link.startsWith("/") ? item.link : `/#${item.link}`}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      if (item.link.startsWith("/")) {
                        onNavigate(item.link);
                      } else {
                        onNavigate("/");
                        setTimeout(() => {
                          document
                            .getElementById(item.link)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }, 60);
                      }
                    }
                  }}
                  className="text-base text-gray-300 hover:text-designColor duration-300"
                >
                  {item.title}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/blog"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate("/blog");
                  }
                }}
                className="text-base text-gray-300 hover:text-designColor duration-300"
              >
                Engineering Blog
              </a>
            </li>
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
            Live Products
          </h3>
          <ul className="flex flex-col gap-3 font-titleFont font-medium py-5">
            {LIVE_VENTURES.map((venture) => (
              <li key={venture.href}>
                <a
                  href={venture.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-gray-300 hover:text-designColor duration-300"
                >
                  {venture.label}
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
