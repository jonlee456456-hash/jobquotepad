// Builds dist/ from site/: copies files, writes one landing page per trade, sitemap and robots.
// Usage: SITE_URL=https://you.github.io/jobquotepad node build.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const SITE = (process.env.SITE_URL || 'https://example.github.io/jobquotepad').replace(/\/$/, '');
const trades = {
  plumbing: ['Free Plumbing Quote Template', 'Plumbing quote builder'],
  hvac: ['Free HVAC Quote Template', 'HVAC quote builder'],
  electrical: ['Free Electrical Quote Template', 'Electrical quote builder'],
  painting: ['Free Painting Quote Template', 'Painting quote builder'],
};

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
const base = readFileSync('site/index.html', 'utf8');

const swap = (html, from, to) => {
  if (!html.includes(from)) throw new Error(`build: marker not found: ${from}`);
  return html.replace(from, to);
};

for (const [slug, [title, h1]] of Object.entries(trades)) {
  let h = base;
  h = swap(h, '<html lang="en">', `<html lang="en" data-trade="${slug}">`);
  h = swap(h, '<title>Job Quote Pad</title>', `<title>${title} | Job Quote Pad</title>\n<base href="../">\n<link rel="canonical" href="${SITE}/${slug}/">`);
  h = swap(h, '<h1>Job Quote Pad</h1>', `<h1>${h1}</h1>`);
  h = swap(h, 'content="Free job quote builder for solo tradespeople.', `content="${title} you fill in online.`);
  mkdirSync(`dist/${slug}`, { recursive: true });
  writeFileSync(`dist/${slug}/index.html`, h);
}

const urls = ['', ...Object.keys(trades).map(s => `${s}/`), 'pro.html'];
writeFileSync('dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`built dist/ for ${SITE}: ${urls.length} pages`);
