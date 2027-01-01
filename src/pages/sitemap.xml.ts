import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { pakaiBahasa } from '../lib/bahasa';
import { filterPublishedProjects } from '../lib/projects';

const staticPaths = ['/', '/proyek', '/keahlian', '/tentang', '/kontak', '/kebijakan-privasi'];

export const GET: APIRoute = async ({ site }) => {
  const publishedProjects = filterPublishedProjects(await getCollection('projects'));
  const projectPaths = publishedProjects.map((p) => `/proyek/${p.data.slug}`);
  const { ke } = pakaiBahasa({ pathname: '/' });
  const allPaths = [...staticPaths, ...projectPaths].flatMap((path) => [path, ke(path, 'en')]);

  const base = site ? site.toString().replace(/\/$/, '') : '';
  const urls = allPaths
    .map((path) => {
      const loc = base ? `${base}${path}` : path;
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
