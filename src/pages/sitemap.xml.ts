import type { APIRoute } from 'astro';
import { site } from '../site.config';

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${new URL('/', site.url).href}</loc>
    <changefreq>weekly</changefreq>
  </url>
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
