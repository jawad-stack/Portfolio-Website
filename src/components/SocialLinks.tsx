import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
} from "react-icons/fa";
import { SOCIAL_PROFILES, SocialProfile } from "../constants/seo";

const ICON_MAP: Record<SocialProfile["name"], JSX.Element> = {
  LinkedIn: <FaLinkedinIn />,
  GitHub: <FaGithub />,
  Instagram: <FaInstagram />,
  TikTok: <FaTiktok />,
};

interface SocialLinksProps {
  compact?: boolean;
}

const SocialLinks = ({ compact = false }: SocialLinksProps) => {
  return (
    <div className="flex flex-wrap gap-4">
      {SOCIAL_PROFILES.map((profile) => (
        <a
          key={profile.name}
          href={profile.url}
          target="_blank"
          rel="me noopener noreferrer"
          aria-label={profile.ariaLabel}
          title={`${profile.name} (${profile.handle})`}
        >
          <span
            className={
              compact
                ? "w-12 h-12 bg-black bg-opacity-25 text-gray-200 text-lg inline-flex items-center justify-center rounded-md shadow-shadowOne hover:bg-opacity-40 hover:-translate-y-1 transition-all hover:text-designColor cursor-pointer duration-300"
                : "bannerIcon"
            }
          >
            {ICON_MAP[profile.name]}
          </span>
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
