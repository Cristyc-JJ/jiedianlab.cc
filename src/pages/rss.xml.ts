import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { GUIDES } from '@data/guides';
import { SITE } from '@data/site';

export function GET(context: APIContext) {
  return rss({
    title: `${SITE.name} ${SITE.enName}｜机场节点推荐与线路研究博客`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: GUIDES.map((guide) => ({
      title: guide.title,
      pubDate: new Date(guide.publishedAt),
      description: guide.description,
      link: `/guides/${guide.slug}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
