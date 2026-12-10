export type GuideCategory =
  | '机场节点专题'
  | '网络线路专题'
  | '客户端专题'
  | '选购专题'
  | 'AI 与流媒体'
  | '地区与跨境';

export interface GuideSubSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: GuideSubSection[];
  table?: GuideTable;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  category: GuideCategory;
  description: string;
  answerFirst: string;
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  keywords: string[];
  relatedBrands: string[];
  relatedGuideSlugs?: string[];
  relatedTopics?: { label: string; href: string }[];
  diagram?: { src: string; alt: string; caption: string };
  sections: GuideSection[];
  faqs?: GuideFaq[];
}
