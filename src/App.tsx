import { useCallback, useEffect, useState } from "react";
import About from "./components/About";
import Banner from "./components/Banner";
import BlogIndexPage from "./components/BlogIndexPage";
import BlogPostPage from "./components/BlogPostPage";
import Connect from "./components/Connect";
import Contact from "./components/Contact";
import Feature from "./components/Feature";
import Footer from "./components/Footer";
import FooterBottom from "./components/FooterBottom";
import LatestBlogPosts from "./components/LatestBlogPosts";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Testimonial from "./components/Testimonial";
import { SITE_CONFIG } from "./constants/seo";
import { getBlogPostBySlug } from "./data/blog";

interface AppProps {
  initialPath?: string;
}

function normalizePath(path: string): string {
  const cleaned = path.split("?")[0].replace(/\/+$/, "");
  return cleaned || "/";
}

function App({ initialPath = "/" }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(initialPath)
  );

  useEffect(() => {
    const syncPath = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", syncPath);
    return () => window.removeEventListener("popstate", syncPath);
  }, []);

  useEffect(() => {
    if (currentPath === "/blog") {
      document.title = `Engineering Blog — ${SITE_CONFIG.fullName}`;
    } else if (currentPath.startsWith("/blog/")) {
      const slug = currentPath.slice("/blog/".length);
      const post = getBlogPostBySlug(slug);
      document.title = post
        ? `${post.title} — ${SITE_CONFIG.fullName}`
        : `Article Not Found — ${SITE_CONFIG.fullName}`;
    } else {
      document.title = SITE_CONFIG.pageTitle;
    }
  }, [currentPath]);

  const navigate = useCallback((nextPath: string) => {
    const normalized = normalizePath(nextPath);
    if (typeof window !== "undefined" && window.location.pathname !== normalized) {
      window.history.pushState({}, "", normalized);
    }
    setCurrentPath(normalized);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const isBlogIndex = currentPath === "/blog";
  const isBlogPost = currentPath.startsWith("/blog/");
  const blogSlug = isBlogPost ? currentPath.slice("/blog/".length) : "";

  return (
    <div className="font-bodyFont w-full h-auto bg-bodyColor text-lightText">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="px-4">
        <div className="max-w-screen-xl mx-auto">
          {isBlogIndex ? (
            <BlogIndexPage onNavigate={navigate} />
          ) : isBlogPost ? (
            <BlogPostPage slug={blogSlug} onNavigate={navigate} />
          ) : (
            <>
              <Banner />
              <About />
              <Feature />
              <Projects />
              <LatestBlogPosts onNavigate={navigate} />
              <Resume />
              <Testimonial />
              <Connect />
              <Contact />
            </>
          )}
        </div>
      </main>
      <div className="px-4">
        <div className="max-w-screen-xl mx-auto">
          <Footer onNavigate={navigate} />
          <FooterBottom />
        </div>
      </div>
    </div>
  );
}

export default App;
