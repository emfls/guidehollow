import { site } from '../config';
export function GET() {
  return new Response(
    `User-agent: *\nAllow: /\n\nUser-agent: Mediapartners-Google\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
    { headers: { 'Content-Type': 'text/plain;charset=utf-8' } },
  );
}
