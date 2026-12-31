export interface PortfolioBlogFaq {
  q: string;
  a: string;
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
  authorName: string;
  aiAssisted?: boolean;
}
