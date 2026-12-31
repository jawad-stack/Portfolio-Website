import { BsGithub } from "react-icons/bs";
import { FaGlobe } from "react-icons/fa";

interface Props {
  title: string;
  des: string;
  src: string;
  alt: string;
  category?: string;
  impact?: string;
  techStack?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

const ProjectsCard = ({
  title,
  des,
  src,
  alt,
  category,
  impact,
  techStack,
  githubUrl,
  liveUrl,
}: Props) => {
  return (
    <article className="w-full p-4 xl:px-8 h-full xl:py-8 rounded-lg shadow-shadowOne flex flex-col justify-between bg-gradient-to-r from-bodyColor to-[#202327] group hover:bg-gradient-to-b hover:from-gray-900 hover:to-gray-900 transition-colors duration-500 border border-gray-800/80">
      <div>
        <div className="w-full h-56 overflow-hidden rounded-lg relative">
          <img
            className="w-full h-56 object-cover group-hover:scale-110 duration-300"
            src={src}
            alt={alt}
            loading="lazy"
          />
          {category && (
            <span className="absolute top-3 left-3 rounded-md bg-black/80 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-designColor border border-gray-700">
              {category}
            </span>
          )}
        </div>
        <div className="w-full mt-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base uppercase text-designColor font-semibold leading-6">
              {title}
            </h3>
            <div className="flex gap-2 shrink-0">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} GitHub repository by Jawad Iqbal`}
                >
                  <span className="text-lg w-9 h-9 rounded-full bg-black inline-flex justify-center items-center text-gray-400 hover:text-designColor duration-300 cursor-pointer">
                    <BsGithub />
                  </span>
                </a>
              )}
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} live website by Jawad Iqbal`}
                >
                  <span className="text-lg w-9 h-9 rounded-full bg-black inline-flex justify-center items-center text-gray-400 hover:text-designColor duration-300 cursor-pointer">
                    <FaGlobe />
                  </span>
                </a>
              )}
            </div>
          </div>
          {impact && (
            <p className="text-xs font-medium text-emerald-400 tracking-wide">
              {impact}
            </p>
          )}
          <p className="text-sm tracking-wide text-gray-300 hover:text-gray-100 duration-300 leading-6">
            {des}
          </p>
        </div>
      </div>

      {techStack && techStack.length > 0 && (
        <ul className="mt-5 pt-4 border-t border-gray-800 flex flex-wrap gap-1.5">
          {techStack.map((tech) => (
            <li
              key={tech}
              className="px-2 py-0.5 text-[11px] rounded bg-black/50 text-gray-300 border border-gray-700/80"
            >
              {tech}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
};

export default ProjectsCard;
