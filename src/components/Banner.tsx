import { HiArrowCircleDown } from "react-icons/hi";
import LeftBanner from "./LeftBanner";
import RightBanner from "./RightBanner";

const Banner = () => {
  return (
    <section
      id="home"
      className="w-full pt-8 pb-16 flex flex-col gap-10 border-b-[1px] font-titleFont border-b-gray-700"
    >
      <div className="w-full flex flex-col gap-10 xl:gap-0 lgl:flex-row items-center">
        <LeftBanner />
        <RightBanner />
      </div>
      <div className="flex justify-center">
        <a
          href="#about"
          aria-label="Scroll to About Jawad Iqbal section"
          className="text-gray-400 hover:text-designColor transition-colors duration-300"
        >
          <HiArrowCircleDown size={48} />
        </a>
      </div>
    </section>
  );
};

export default Banner;
