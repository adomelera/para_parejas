/** Un fragmento de texto con formato opcional, sin HTML. */
export interface ArticleSpan {
  text: string;
  bold?: boolean;
  italic?: boolean;
  href?: string;
}

export interface ArticleBlock {
  kind: 'heading' | 'paragraph' | 'list' | 'mantra';
  text?: string;
  spans?: ArticleSpan[];
  ordered?: boolean;
  items?: ArticleSpan[][];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  cta: string;
  image: string;
  readingMinutes: number;
  faqs: ArticleFaq[];
  blocks: ArticleBlock[];
}
