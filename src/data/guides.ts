import type { GuideArticle, GuideCategory } from './guide-types';
import { GROUP1_ARTICLES } from './articles/group1-selection';
import { GROUP2_ARTICLES } from './articles/group2-lines';
import { GROUP3_ARTICLES } from './articles/group3-testing-plans';
import { GROUP4_ARTICLES } from './articles/group4-free-clients';
import { GROUP5_ARTICLES } from './articles/group5-ai-streaming-region';
import { EXTRA_EXISTING_GUIDES } from './guides-extra';

export type { GuideArticle, GuideCategory };

export const GUIDES: GuideArticle[] = [
  ...GROUP1_ARTICLES,
  ...GROUP2_ARTICLES,
  ...GROUP3_ARTICLES,
  ...GROUP4_ARTICLES,
  ...GROUP5_ARTICLES,
  ...EXTRA_EXISTING_GUIDES,
];

export const GUIDE_CATEGORIES: GuideCategory[] = [
  '机场节点专题',
  '网络线路专题',
  '选购专题',
  '客户端专题',
  'AI 与流媒体',
  '地区与跨境',
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
