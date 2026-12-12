// Gera o HTML pronto de cada página depois do `vite build`.
// Sem isso o site entrega uma página vazia que só ganha conteúdo com JavaScript,
// e o Google e as IAs (ChatGPT, Claude, Perplexity) não leem o texto.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const server = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, head, PAGES, NOT_FOUND, SITE } = server;

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('index.html sem os marcadores <!--app-head--> e <!--app-html-->');
}

const build = (page, routePath) =>
  template.replace('<!--app-head-->', head(page)).replace('<!--app-html-->', render(routePath));

for (const page of PAGES) {
  const html = build(page, page.path);
  const outDir = path.join(dist, ...page.path.split('/').filter(Boolean));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log('página', page.path);
}

// GitHub Pages usa o 404.html para endereços que não existem.
fs.writeFileSync(path.join(dist, '404.html'), build(NOT_FOUND, '/pagina-inexistente/'));

const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.filter((p) => !p.noindex)
  .map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`ok: ${PAGES.length} páginas, 404.html, sitemap.xml e robots.txt`);
