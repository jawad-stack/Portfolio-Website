export interface PortfolioBlogFaq {
  q?: string;
  a?: string;
  question?: string;
  answer?: string;
}

export interface PortfolioBlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  primaryKeyword?: string;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  bodyMd: string;
  faq: PortfolioBlogFaq[];
  sourceUrl?: string;
  sourceName?: string;
  keyTakeaways?: string[];
  trendingScore?: number;
  authorName: string;
  aiAssisted?: boolean;
}
