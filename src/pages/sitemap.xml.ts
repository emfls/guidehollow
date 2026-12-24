import { publishedArticles, articleUrl, xmlEscape } from '../lib/content';
import { categories, site } from '../config';
import { isIndexableTag } from '../lib/seo';
import { browserTools } from '../lib/tools';
export async function GET() {
  const posts = await publishedArticles();
  const tags = [...new Set(posts.flatMap(p => p.data.tags))].filter(tag => isIndexableTag(posts.filter(p => p.data.tags.includes(tag)).length));
  const staticLastmod = '2026-12-23';
  const paths = ['/', ...categories.map(c => `/${c.slug}/`), '/site-directory/', '/editors/', '/about/', '/contact/', '/privacy-policy/', '/terms/', '/editorial-policy/', '/evidence/', ...browserTools.map(tool => tool.url), ...tags.map(tag => `/tags/${tag}/`)];
  const pages = paths.map(path => `<url><loc>${site.url}${xmlEscape(path)}</loc><lastmod>${staticLastmod}</lastmod></url>`);
  pages.push(...posts.map(post => `<url><loc>${site.url}${articleUrl(post)}</loc><lastmod>${post.data.updatedDate.toISOString().slice(0,10)}</lastmod></url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.join('')}</urlset>`,{headers:{'Content-Type':'application/xml;charset=utf-8'}});
}
