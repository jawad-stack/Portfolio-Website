import {
  FaArrowLeft,
  FaCalendarAlt,
  FaClock,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { logo } from "../assets";
import { getAllBlogPosts, getBlogPostBySlug } from "../data/blog";
import { extractHeadings } from "../data/blog/headings";
import { SITE_CONFIG } from "../constants/seo";
import MarkdownArticle from "./MarkdownArticle";

interface BlogPostPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

function formatDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate.slice(0, 10);
  }
}

const BlogPostPage = ({ slug, onNavigate }: BlogPostPageProps) => {
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <section className="w-full py-20 min-h-[60vh] text-center">
        <h1 className="text-3xl font-bold text-white mb-4">
          Article Not Found
        </h1>
        <p className="text-gray-300 mb-8">
          The article you requested could not be found.
        </p>
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/blog");
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-designColor px-5 py-3 text-sm font-medium text-white"
        >
          <FaArrowLeft className="text-xs" />
          Browse All Articles
        </a>
      </section>
    );
  }

  const relatedPosts = getAllBlogPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);
  const headings = extractHeadings(post.bodyMd);
  const hasToc = headings.length > 0;

  return (
    <article className="w-full py-12 sm:py-16">
      <div
        className={
          hasToc
            ? "max-w-6xl mx-auto xl:grid xl:grid-cols-[minmax(0,48rem)_17rem] xl:justify-center xl:gap-10 xl:items-start"
            : "max-w-3xl mx-auto"
        }
      >
        <div className="max-w-3xl mx-auto xl:mx-0 w-full">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="hover:text-designColor transition-colors"
          >
            Home
          </a>
          <span>/</span>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/blog");
            }}
            className="hover:text-designColor transition-colors"
          >
            Blog
          </a>
          <span>/</span>
          <span className="text-gray-200 truncate max-w-[260px] sm:max-w-none">
            {post.title}
          </span>
        </nav>

        <header className="border-b border-gray-700 pb-8 mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider text-designColor mb-4">
            <span>{post.category}</span>
            {post.aiAssisted && (
              <span className="rounded-full border border-gray-700 bg-gray-900 px-2.5 py-0.5 text-[11px] normal-case text-gray-300">
                AI-Assisted Engineering Note
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold font-titleFont text-white leading-tight mb-5">
            {post.title}
          </h1>

          <p className="geo-direct-answer text-base sm:text-lg text-gray-200 leading-7 mb-6 rounded-lg border border-gray-700/80 bg-[#111827] px-4 py-3.5">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-designColor mb-1">
              Quick Summary · By {post.authorName || SITE_CONFIG.fullName}
            </span>
            {post.description}
          </p>

          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <div className="mb-6 rounded-lg border border-gray-700/80 bg-[#151c2f] px-4 py-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-designColor mb-2">
                Key Takeaways
              </p>
              <ul className="space-y-1.5 text-sm text-gray-200 leading-6">
                {post.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-designColor shrink-0"
                    />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt={post.authorName}
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover border border-gray-700"
              />
              <div>
                <p className="text-sm font-semibold text-white">
                  {post.authorName || SITE_CONFIG.fullName}
                </p>
                <p className="text-xs text-gray-400">
                  {SITE_CONFIG.primaryRole}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 text-xs text-gray-400">
              <span className="inline-flex items-center gap-1.5">
                <FaCalendarAlt />
                <time dateTime={post.publishedAt}>
                  {formatDate(post.publishedAt)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaClock />
                {post.readingTimeMinutes} min read
              </span>
            </div>
          </div>
        </header>

        {hasToc && (
          <details className="xl:hidden mb-8 rounded-xl border border-gray-700/80 bg-[#111827] px-5 py-4">
            <summary className="cursor-pointer select-none text-xs font-semibold uppercase tracking-wider text-designColor flex items-center justify-between">
              <span>On This Page ({headings.length})</span>
              <span className="text-[11px] font-normal text-gray-400">
                Toggle
              </span>
            </summary>
            <nav aria-label="Table of contents" className="mt-3 pt-3 border-t border-gray-800">
              <ul className="space-y-2 text-sm">
                {headings.map((heading) => (
                  <li
                    key={heading.id}
                    className={heading.level === 3 ? "pl-4" : ""}
                  >
                    <a
                      href={`#${heading.id}`}
                      className="block text-gray-300 hover:text-designColor transition-colors leading-6"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        )}

        <MarkdownArticle markdown={post.bodyMd} />

        {(post.sourceUrl || post.sourceName) && (
          <div className="mt-8 rounded-lg border border-gray-700/80 bg-[#151c2f] p-4 text-sm text-gray-300 flex flex-wrap items-center justify-between gap-4">
            <span>
              Reference inspiration &amp; industry source
              {post.sourceName ? (
                <>
                  :{" "}
                  <strong className="font-semibold text-white">
                    {post.sourceName}
                  </strong>
                </>
              ) : (
                ":"
              )}
            </span>
            {post.sourceUrl && (
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-designColor hover:underline shrink-0"
              >
                {post.sourceName ? `Read on ${post.sourceName}` : "Read source"}
                <FaExternalLinkAlt className="text-xs" />
              </a>
            )}
          </div>
        )}

        {post.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gray-700 bg-[#151c2f] px-3 py-1 text-xs text-gray-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {post.faq && post.faq.length > 0 && (
          <section className="mt-12 rounded-xl border border-gray-700/80 bg-[#111827] p-6 sm:p-8">
            <h2 className="font-titleFont text-2xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {post.faq.map((item, idx) => {
                const question = item.q || item.question || "";
                const answer = item.a || item.answer || "";
                if (!question || !answer) return null;
                return (
                  <div
                    key={idx}
                    className="border-b border-gray-800 pb-5 last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-base sm:text-lg font-semibold text-gray-100 mb-2">
                      {question}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-300 leading-7">
                      {answer}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {relatedPosts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-gray-700">
            <h2 className="font-titleFont text-xl font-bold text-white mb-6">
              More Engineering Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <a
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${related.slug}`);
                  }}
                  className="rounded-lg border border-gray-700/80 bg-[#151c2f] p-5 hover:border-designColor transition-colors"
                >
                  <p className="text-xs uppercase text-designColor mb-2">
                    {related.category}
                  </p>
                  <h3 className="text-base font-semibold text-white mb-2">
                    {related.title}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {related.readingTimeMinutes} min read
                  </p>
                </a>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10 pt-6 border-t border-gray-800 flex items-center justify-between">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/blog");
            }}
            className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-designColor transition-colors"
          >
            <FaArrowLeft className="text-xs" />
            All Articles
          </a>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
              setTimeout(() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }, 80);
            }}
            className="text-sm font-medium text-designColor hover:underline"
          >
            Get in touch &rarr;
          </a>
        </div>
        </div>

        {hasToc && (
          <aside className="hidden xl:block sticky top-28">
            <div className="rounded-xl border border-gray-700/80 bg-[#111827] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-designColor mb-3">
                On This Page
              </p>
              <nav aria-label="Table of contents">
                <ul className="space-y-2 text-sm">
                  {headings.map((heading) => (
                    <li
                      key={heading.id}
                      className={
                        heading.level === 3
                          ? "pl-3.5 border-l border-gray-800"
                          : ""
                      }
                    >
                      <a
                        href={`#${heading.id}`}
                        className="block text-gray-300 hover:text-designColor transition-colors leading-snug"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        )}
      </div>
    </article>
  );
};

export default BlogPostPage;
