import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

async function main() {
  const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const { render, getAllStaticRoutes, siteMeta } = await import(
    pathToFileURL(ssrEntryPath).href
  );

  const routes = getAllStaticRoutes();
  const routesToPrerender = [...routes, { path: '/404', inSitemap: false }];

  for (const route of routesToPrerender) {
    const { html, headTags } = render(route.path);

    let pageHtml = templateHtml.replace('<!--app-html-->', html);

    if (headTags) {
      pageHtml = pageHtml.replace(
        /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/,
        headTags
      );
    }
    pageHtml = pageHtml.replace('<!--app-head-->', '');

    let outputFile;
    if (route.path === '/') {
      outputFile = path.join(distDir, 'index.html');
    } else if (route.path === '/404') {
      outputFile = path.join(distDir, '404.html');
    } else {
      const cleanPath = route.path.replace(/^\/+/, '');
      const targetDir = path.join(distDir, cleanPath);
      fs.mkdirSync(targetDir, { recursive: true });
      outputFile = path.join(targetDir, 'index.html');
    }

    fs.writeFileSync(outputFile, pageHtml, 'utf-8');
    console.log(`Prerendered: ${route.path} -> ${path.relative(rootDir, outputFile)}`);
  }

  // Generate sitemap.xml from routes and data
  const today = new Date().toISOString().split('T')[0];
  const sitemapEntries = routes
    .filter((r) => r.inSitemap)
    .map((r) => {
      const loc = r.path === '/' ? `${siteMeta.domain}/` : `${siteMeta.domain}${r.path}`;
      const priority =
        r.path === '/'
          ? '1.0'
          : r.path === '/servicos' || r.path === '/produtos' || r.path.startsWith('/produtos/')
            ? '0.9'
            : '0.8';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log('Generated: public/sitemap.xml & dist/sitemap.xml');

  // Generate robots.txt
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteMeta.domain}/sitemap.xml\n`;
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  console.log('Generated: public/robots.txt & dist/robots.txt');
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
