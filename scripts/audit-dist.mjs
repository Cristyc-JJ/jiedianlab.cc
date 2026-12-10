import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const htmlFiles = walk(dist);
const brokenImgs = [];
const seoIssues = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(dist, file);
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) seoIssues.push(`${rel}: h1Count=${h1Count}`);
  if (!html.includes('noindex, nofollow')) seoIssues.push(`${rel}: missing noindex`);
  if (!html.includes('rel="canonical"')) seoIssues.push(`${rel}: missing canonical`);
  if (!html.includes('<title>')) seoIssues.push(`${rel}: missing title`);
  if (!html.includes('name="description"')) seoIssues.push(`${rel}: missing description`);

  const imgs = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  for (const src of imgs) {
    if (src.startsWith('/')) {
      const target = path.join(dist, src);
      if (!fs.existsSync(target)) brokenImgs.push(`${rel} -> ${src}`);
    }
  }
}

console.log('HTML pages audited:', htmlFiles.length);
console.log('Broken local images:', brokenImgs.length);
if (brokenImgs.length) console.log(brokenImgs);
console.log('SEO issues:', seoIssues.length);
if (seoIssues.length) console.log(seoIssues);
console.log('robots.txt:', fs.existsSync(path.join(dist, 'robots.txt')));
console.log('sitemap-index.xml:', fs.existsSync(path.join(dist, 'sitemap-index.xml')));
console.log('rss.xml:', fs.existsSync(path.join(dist, 'rss.xml')));
console.log('pagefind-ui.js:', fs.existsSync(path.join(dist, 'pagefind', 'pagefind-ui.js')));
