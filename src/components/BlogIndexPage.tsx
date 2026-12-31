import { useMemo, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaSearch } from "react-icons/fa";
import { getAllBlogPosts, getBlogCategories } from "../data/blog";

interface BlogIndexPageProps {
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

const BlogIndexPage = ({ onNavigate }: BlogIndexPageProps) => {
  const allPosts = getAllBlogPosts();
  const categories = getBlogCategories();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const hasActiveFilter = selectedCategory !== "All" || query.trim().length > 0;

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPosts.filter((post) => {
      const catMatch =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        (post.primaryKeyword?.toLowerCase().includes(q) ?? false) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allPosts, query, selectedCategory]);

  const handleClearFilters = () => {
    setSelectedCategory("All");
    setQuery("");
  };

  return (
    <section className="w-full py-12 sm:py-16 min-h-[70vh]">
      <div className="mb-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-designColor transition-colors duration-200"
        >
          <FaArrowLeft className="text-xs" />
          Back to Portfolio
        </a>
      </div>

      <div className="border-b border-gray-700 pb-10 mb-10">
        <p className="text-sm uppercase font-light text-designColor tracking-wide mb-3">
          Jawad Iqbal · Engineering Blog
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold font-titleFont text-white mb-4">
          Full-Stack Architecture, React, Next.js &amp; AI Notes
        </h1>
        <p className="max-w-2xl text-base text-gray-300 leading-7">
          Practical guides on scalable Node.js backends, Next.js performance,
          MERN architecture, PostgreSQL workflows, and applied AI agents.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-200 ${
                selectedCategory === category
                  ? "bg-designColor text-white"
                  : "bg-[#151c2f] text-gray-300 border border-gray-700 hover:border-designColor"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles or topics..."
            aria-label="Search blog articles"
            className="w-full rounded-lg border border-gray-700 bg-[#151c2f] py-2 pl-9 pr-3 text-sm text-gray-100 placeholder:text-gray-400 focus:border-designColor focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 text-xs sm:text-sm text-gray-400">
        <p>
          Showing{" "}
          <span className="font-semibold text-gray-200">
            {filteredPosts.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-200">{allPosts.length}</span>{" "}
          articles
        </p>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="text-xs font-medium text-designColor hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="rounded-lg border border-gray-700 bg-[#151c2f] p-10 text-center text-gray-300">
          <p className="mb-4">
            No articles matched your filter. Try clearing your category or
            search query.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="inline-flex items-center justify-center rounded-lg bg-designColor px-4 py-2 text-xs sm:text-sm font-medium text-white hover:opacity-90 transition-opacity"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-10 items-stretch">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="w-full h-full p-6 xl:p-8 rounded-lg shadow-shadowOne flex flex-col justify-between bg-gradient-to-r from-bodyColor to-[#202327] group hover:bg-gradient-to-b hover:from-gray-900 hover:to-gray-900 transition-colors duration-500"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-designColor mb-3">
                  <span>{post.category}</span>
                  <span className="text-gray-400">
                    {post.readingTimeMinutes} min read
                  </span>
                </div>
                <h2 className="text-xl font-bold text-gray-100 group-hover:text-designColor transition-colors duration-300 mb-3">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                  >
                    {post.title}
                  </a>
                </h2>
                <p className="text-sm text-gray-300 leading-6 mb-4">
                  {post.description}
                </p>
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-gray-800/80 px-2 py-0.5 text-[11px] text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-700/70 flex items-center justify-between text-xs text-gray-400">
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
      )}
    </section>
  );
};

export default BlogIndexPage;
