import { useState } from "react";
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { logo } from "../assets";
import { navLinksdata } from "../constants";
import { SITE_CONFIG } from "../constants/seo";
import SocialLinks from "./SocialLinks";

interface NavbarProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

const Navbar = ({ currentPath = "/", onNavigate }: NavbarProps) => {
  const [showMenu, setShowMenu] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: string
  ) => {
    if (link.startsWith("/")) {
      if (onNavigate) {
        e.preventDefault();
        onNavigate(link);
        setShowMenu(false);
      }
      return;
    }

    if (currentPath !== "/" && onNavigate) {
      e.preventDefault();
      onNavigate("/");
      setShowMenu(false);
      setTimeout(() => {
        document.getElementById(link)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    }
  };

  return (
    <header className="w-full h-24 sticky top-0 z-50 backdrop-blur-2xl transition-colors bg-bodyColor/80 mx-auto flex justify-between items-center font-titleFont border-b-[1px] border-b-gray-600 px-4">
      <a
        href={currentPath === "/" ? "#home" : "/"}
        onClick={(e) => {
          if (currentPath !== "/" && onNavigate) {
            e.preventDefault();
            onNavigate("/");
          }
        }}
        className="flex gap-3 items-center"
        aria-label="Jawad Iqbal — Home"
      >
        <img
          src={logo}
          alt="Jawad Iqbal profile photo"
          width={56}
          height={56}
          className="w-14 h-14 rounded-full object-cover"
        />
        <span className="text-2xl sm:text-3xl font-bold text-white capitalize">
          {SITE_CONFIG.fullName}
        </span>
      </a>
      <nav aria-label="Primary navigation">
        <ul className="hidden mdl:inline-flex items-center gap-4 lg:gap-7">
          {navLinksdata.map(({ _id, title, link }) => {
            const href = link.startsWith("/")
              ? link
              : currentPath === "/"
              ? `#${link}`
              : `/#${link}`;
            const isActiveRoute =
              link.startsWith("/") && currentPath.startsWith(link);
            return (
              <li
                className={`text-sm lg:text-base font-normal tracking-wide cursor-pointer hover:text-designColor duration-300 ${
                  isActiveRoute ? "text-designColor" : "text-gray-300"
                }`}
                key={_id}
              >
                <a href={href} onClick={(e) => handleLinkClick(e, link)}>
                  {title}
                </a>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          onClick={() => setShowMenu(!showMenu)}
          aria-label="Open navigation menu"
          aria-expanded={showMenu}
          className="text-xl mdl:hidden bg-black w-10 h-10 inline-flex items-center justify-center rounded-full text-designColor cursor-pointer"
        >
          <FiMenu />
        </button>
        {showMenu && (
          <div className="w-[85%] max-w-sm h-screen mdl:hidden overflow-y-auto fixed top-0 left-0 bg-gray-900 p-5 scrollbar-hide z-50 shadow-2xl">
            <div className="flex flex-col gap-8 py-2 relative">
              <div>
                <div className="flex gap-3 items-center">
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
                </div>
                <p className="text-sm text-gray-300 mt-3 leading-6">
                  {SITE_CONFIG.primaryRole} based in {SITE_CONFIG.location}.
                </p>
              </div>
              <ul className="flex flex-col gap-4">
                {navLinksdata.map((item) => {
                  const href = item.link.startsWith("/")
                    ? item.link
                    : currentPath === "/"
                    ? `#${item.link}`
                    : `/#${item.link}`;
                  return (
                    <li
                      key={item._id}
                      className="text-base font-normal text-gray-300 tracking-wide cursor-pointer hover:text-designColor duration-300"
                    >
                      <a
                        href={href}
                        onClick={(e) => {
                          handleLinkClick(e, item.link);
                          setShowMenu(false);
                        }}
                      >
                        {item.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="flex flex-col gap-4">
                <h2 className="text-base uppercase font-titleFont">
                  Find me in
                </h2>
                <SocialLinks compact />
              </div>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setShowMenu(false)}
                className="absolute top-2 right-2 text-gray-400 hover:text-designColor duration-300 text-2xl cursor-pointer"
              >
                <MdClose />
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
