import { FaArrowRight } from "react-icons/fa";
import { getAllBlogPosts } from "../data/blog";
import { FadeIn } from "./FadeIn";
import Title from "./Title";

interface LatestBlogPostsProps {
  onNavigate: (path: string) => void;
}

function formatDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate.slice(0, 10);
  }
}

const LatestBlogPosts = ({ onNavigate }: LatestBlogPostsProps) => {
  const posts = getAllBlogPosts().slice(0, 3);

  if (posts.length === 0) {
    return null;
  }

  return (
    <section
      id="blog"
      className="w-full py-20 border-b-[1px] border-b-gray-700"
    >
      <FadeIn>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <Title
            title="Engineering Notes & Technical Writing"
            des="Latest Articles"
          />
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/blog");
            }}
            className="mb-14 inline-flex items-center gap-2 self-start md:self-auto rounded-lg border border-gray-700 bg-[#151c2f] px-5 py-3 text-sm font-medium text-gray-200 hover:border-designColor hover:text-designColor transition-colors duration-300"
          >
            View All Articles
            <FaArrowRight className="text-xs" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-10">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="w-full p-6 xl:p-8 rounded-lg shadow-shadowOne flex flex-col justify-between bg-gradient-to-r from-bodyColor to-[#202327] group hover:bg-gradient-to-b hover:from-gray-900 hover:to-gray-900 transition-colors duration-500"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-designColor mb-3">
                  <span>{post.category}</span>
                  <span className="text-gray-400">
                    {post.readingTimeMinutes} min read
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-100 group-hover:text-designColor transition-colors duration-300 mb-3">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                  >
                    {post.title}
                  </a>
                </h3>
                <p className="text-sm text-gray-300 leading-6 line-clamp-3">
                  {post.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-700/70 flex items-center justify-between text-xs text-gray-400">
                <time dateTime={post.publishedAt}>
                  {formatDate(post.publishedAt)}
                </time>
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 font-medium text-designColor hover:underline"
                >
                  Read article
                  <FaArrowRight className="text-[11px]" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </FadeIn>
    </section>
  );
};

export default LatestBlogPosts;
