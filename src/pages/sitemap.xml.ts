import type { APIRoute } from 'astro';
import { BRANDS } from '@data/brands';
import { GUIDES } from '@data/guides';
import { SITE } from '@data/site';

interface SitemapEntry {
  path: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const GET: APIRoute = () => {
  const staticPages: SitemapEntry[] = [
    { path: '/', lastmod: SITE.updatedAt, changefreq: 'daily', priority: '1.0' },
    { path: '/rankings/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.9' },
    { path: '/brands/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.9' },
    { path: '/plans/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.9' },
    { path: '/cheap-nodes/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/node-lines/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/node-testing/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/vpn-nodes/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/guide/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/clients/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/guides/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/faq/', lastmod: SITE.updatedAt, changefreq: 'weekly', priority: '0.8' },
    { path: '/about/', lastmod: SITE.updatedAt, changefreq: 'monthly', priority: '0.5' },
    { path: '/contact/', lastmod: SITE.updatedAt, changefreq: 'monthly', priority: '0.4' },
    { path: '/privacy/', lastmod: SITE.updatedAt, changefreq: 'monthly', priority: '0.3' },
    { path: '/terms/', lastmod: SITE.updatedAt, changefreq: 'monthly', priority: '0.3' },
  ];

  const brandPages: SitemapEntry[] = BRANDS.map((b) => ({
    path: `/brands/${b.slug}/`,
    lastmod: SITE.updatedAt,
    changefreq: 'weekly',
    priority: b.order <= 3 ? '0.9' : '0.8',
  }));

  const guidePages: SitemapEntry[] = GUIDES.map((g) => ({
    path: `/guides/${g.slug}/`,
    lastmod: g.updatedAt,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const allEntries = [...staticPages, ...brandPages, ...guidePages];

  const xmlBody = allEntries
    .map(
      (item) => `  <url>
    <loc>${SITE.url}${item.path}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlBody}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
