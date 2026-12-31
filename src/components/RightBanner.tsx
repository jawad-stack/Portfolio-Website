import { logo } from "../assets";
import { SITE_CONFIG } from "../constants/seo";
import { FadeIn } from "./FadeIn";

const RightBanner = () => {
  return (
    <FadeIn
      immediate
      className="w-full lgl:w-1/2 flex justify-center items-center relative"
    >
      <div className="relative w-[300px] h-[300px] sml:w-[360px] sml:h-[360px] lgl:w-[440px] lgl:h-[440px] rounded-2xl bg-gradient-to-br from-[#1e2024] to-[#0B1120] p-4 shadow-shadowOne flex justify-center items-center border border-gray-800">
        <img
          className="w-full h-full object-cover rounded-xl"
          src={logo}
          width={512}
          height={512}
          alt={SITE_CONFIG.ogImageAlt}
        />
      </div>
    </FadeIn>
  );
};

export default RightBanner;
