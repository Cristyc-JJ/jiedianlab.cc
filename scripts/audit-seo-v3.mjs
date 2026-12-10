import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');

function walkHtml(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walkHtml(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const htmlFiles = walkHtml(dist);
const brokenImgs = [];
const brokenLinks = [];
const seoIssues = [];
const missingAlt = [];
const guideStats = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(dist, file).replace(/\\/g, '/');

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) seoIssues.push(`${rel}: h1Count=${h1Count}`);
  const isExcluded = rel === '404.html' || rel === 'search/index.html';
  if (isExcluded) {
    if (!html.includes('noindex, follow')) seoIssues.push(`${rel}: expected noindex, follow`);
  } else {
    if (!html.includes('index, follow')) seoIssues.push(`${rel}: missing index, follow`);
    if (html.includes('noindex')) seoIssues.push(`${rel}: unexpected noindex on production page`);
  }
  if (!html.includes('rel="canonical"')) seoIssues.push(`${rel}: missing canonical`);
  if (!html.includes('<title>')) seoIssues.push(`${rel}: missing title`);
  if (!html.includes('name="description"')) seoIssues.push(`${rel}: missing description`);

  // Image check + ALT check
  const imgTags = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  for (const tag of imgTags) {
    const srcMatch = tag.match(/src="([^"]+)"/);
    const altMatch = tag.match(/alt="([^"]*)"/);
    if (!altMatch || !altMatch[1].trim()) missingAlt.push(`${rel}: ${tag.slice(0, 80)}`);
    if (srcMatch && srcMatch[1].startsWith('/')) {
      const target = path.join(dist, srcMatch[1]);
      if (!fs.existsSync(target)) brokenImgs.push(`${rel} -> ${srcMatch[1]}`);
    }
  }

  // Internal link check
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href === '/') continue;
    const clean = href.replace(/^\//, '');
    const candidateFile = path.join(dist, clean);
    const candidateIndex = path.join(dist, clean, 'index.html');
    if (!fs.existsSync(candidateFile) && !fs.existsSync(candidateIndex)) {
      brokenLinks.push(`${rel} -> ${href}`);
    }
  }

  // Guide article Chinese char count inside <article>
  if (rel.startsWith('guides/') && rel !== 'guides/index.html') {
    const artMatch = html.match(/<article[^>]*>([\s\S]*?)<\/article>/);
    if (artMatch) {
      const text = artMatch[1].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, '');
      const cnChars = (text.match(/[\u4e00-\u9fff]/g) || []).length;
      const slug = rel.replace(/^guides\//, '').replace(/\/index\.html$/, '');
      guideStats.push({ slug, cnChars });
    }
  }
}

// Sitemap check
const sitemap0Path = path.join(dist, 'sitemap-0.xml');
let sitemapUrls = [];
let sitemapIssues = [];
if (fs.existsSync(sitemap0Path)) {
  const xml = fs.readFileSync(sitemap0Path, 'utf8');
  sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const uniq = new Set(sitemapUrls);
  if (uniq.size !== sitemapUrls.length) sitemapIssues.push('duplicate URLs in sitemap');
  for (const u of sitemapUrls) {
    if (!u.startsWith('https://jiedianlab.cc/')) sitemapIssues.push(`non-canonical domain: ${u}`);
    if (u.includes('127.0.0.1') || u.includes('localhost')) sitemapIssues.push(`local URL: ${u}`);
    if (u.includes('/404') || u.includes('/search/')) sitemapIssues.push(`excluded URL present: ${u}`);
  }
} else {
  sitemapIssues.push('sitemap-0.xml missing');
}

console.log('=== V3.0 FULL SEO & CONTENT AUDIT ===');
console.log('HTML pages audited:', htmlFiles.length);
console.log('Broken local images:', brokenImgs.length);
if (brokenImgs.length) console.log('  Broken imgs:', brokenImgs);
console.log('Missing ALT tags:', missingAlt.length);
if (missingAlt.length) console.log('  Missing ALT:', missingAlt);
console.log('Broken internal links:', brokenLinks.length);
if (brokenLinks.length) console.log('  Broken links:', brokenLinks.slice(0, 20));
console.log('SEO tag issues:', seoIssues.length);
if (seoIssues.length) console.log('  SEO issues:', seoIssues);
console.log('Sitemap URLs:', sitemapUrls.length, '| Sitemap issues:', sitemapIssues.length);
if (sitemapIssues.length) console.log('  Sitemap issues:', sitemapIssues);
console.log('robots.txt:', fs.existsSync(path.join(dist, 'robots.txt')));
console.log('rss.xml:', fs.existsSync(path.join(dist, 'rss.xml')));
console.log('pagefind-ui.js:', fs.existsSync(path.join(dist, 'pagefind', 'pagefind-ui.js')));
console.log('\n--- Guide Article Chinese Character Counts (' + guideStats.length + ' articles) ---');
guideStats.sort((a, b) => b.cnChars - a.cnChars);
for (const g of guideStats) {
  console.log(`${String(g.cnChars).padStart(5, ' ')} chars | ${g.slug}`);
}
