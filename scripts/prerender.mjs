import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST_DIR = path.resolve('dist');
const SSR_DIR = path.resolve('dist-ssr');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function inlineBuiltStylesheet(template) {
  const linkMatch = template.match(
    /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/i,
  );
  if (!linkMatch) return template;

  const cssRelPath = linkMatch[1].replace(/^\/+/, '');
  const cssAbsPath = path.join(DIST_DIR, cssRelPath);
  if (!fs.existsSync(cssAbsPath)) return template;

  const cssContent = fs.readFileSync(cssAbsPath, 'utf-8');
  return template.replace(linkMatch[0], `<style>${cssContent}</style>`);
}

function injectMetadataAndBody(template, routePath, { html, meta }) {
  const safeTitle = escapeHtml(meta.title);
  const safeDescription = escapeHtml(meta.description);
  const safeCanonical = escapeHtml(meta.canonical);
  const safeType = escapeHtml(meta.ogType);
  const safePath = escapeHtml(routePath);

  let page = template;
  page = page.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  page = page.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDescription}" />`,
  );
  page = page.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" />`,
  );
  page = page.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${safeType}" />`,
  );
  page = page.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`,
  );
  page = page.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDescription}" />`,
  );
  page = page.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`,
  );
  page = page.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`,
  );
  page = page.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDescription}" />`,
  );
  page = page.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerendered-path="${safePath}">${html}</div>`,
  );
  return page;
}

async function run() {
  const rawTemplate = fs.readFileSync(TEMPLATE_PATH, 'utf-8');
  const template = inlineBuiltStylesheet(rawTemplate);
  const ssrEntry = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href;
  const { getPrerenderRoutes, renderRoute } = await import(ssrEntry);

  const routes = getPrerenderRoutes();
  for (const routePath of routes) {
    const rendered = renderRoute(routePath);
    const outHtml = injectMetadataAndBody(template, routePath, rendered);

    if (routePath === '/') {
      fs.writeFileSync(path.join(DIST_DIR, 'index.html'), outHtml, 'utf-8');
      console.log('Prerendered / -> dist/index.html');
    } else {
      const cleanRoute = routePath.replace(/^\/+/, '');
      const indexFile = path.join(DIST_DIR, cleanRoute, 'index.html');
      const flatFile = path.join(DIST_DIR, `${cleanRoute}.html`);

      fs.mkdirSync(path.dirname(indexFile), { recursive: true });
      fs.writeFileSync(indexFile, outHtml, 'utf-8');
      fs.writeFileSync(flatFile, outHtml, 'utf-8');
      console.log(
        `Prerendered ${routePath} -> ${path.relative(process.cwd(), flatFile)} & ${path.relative(process.cwd(), indexFile)}`,
      );
    }
  }

  const notFoundRendered = renderRoute('/404');
  const notFoundHtml = injectMetadataAndBody(template, '/404', notFoundRendered);
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');
  console.log('Prerendered /404 -> dist/404.html');

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
