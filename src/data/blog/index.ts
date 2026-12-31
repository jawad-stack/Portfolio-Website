import rawPosts from "./posts.json";
import type { PortfolioBlogPost } from "./types";

const allPosts: PortfolioBlogPost[] = (rawPosts as PortfolioBlogPost[])
  .slice()
  .sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

export function getAllBlogPosts(): PortfolioBlogPost[] {
  return allPosts;
}

export function getBlogPostBySlug(slug: string): PortfolioBlogPost | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "").toLowerCase();
  return allPosts.find((post) => post.slug.toLowerCase() === normalized);
}

export function getBlogCategories(): string[] {
  const categories = new Set<string>();
  for (const post of allPosts) {
    if (post.category) categories.add(post.category);
  }
  return ["All", ...Array.from(categories)];
}
