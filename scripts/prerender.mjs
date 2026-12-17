import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');

const ROUTE_MAP = {
  '/': 'index.html',
  '/agency': 'prerender/agency.html',
  '/services': 'prerender/services.html',
  '/services/videography': 'prerender/services-videography.html',
  '/services/photography': 'prerender/services-photography.html',
  '/services/ai-video-creation': 'prerender/services-ai-video-creation.html',
  '/services/social-media-management':
    'prerender/services-social-media-management.html',
  '/services/seo': 'prerender/services-seo.html',
};

function stripDefaultSeoTags(html) {
  return html
    .replace(/<title[^>]*>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta[^>]*name="description"[\s\S]*?\/>\s*/gi, '')
    .replace(/<link[^>]*rel="canonical"[\s\S]*?\/>\s*/gi, '')
    .replace(/<meta[^>]*property="og:url"[\s\S]*?\/>\s*/gi, '')
    .replace(/<meta[^>]*property="og:title"[\s\S]*?\/>\s*/gi, '')
    .replace(/<meta[^>]*property="og:description"[\s\S]*?\/>\s*/gi, '')
    .replace(/<meta[^>]*property="og:type"[\s\S]*?\/>\s*/gi, '');
}

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const rawTemplate = fs.readFileSync(templatePath, 'utf8');
  const baseTemplate = stripDefaultSeoTags(rawTemplate);

  const entryFile = path.join(SSR_DIR, 'entry-server.js');
  const { render } = await import(pathToFileURL(entryFile).href);

  for (const [route, relOut] of Object.entries(ROUTE_MAP)) {
    const { html, title, meta, link } = render(route);
    const headTags = [title, meta, link].filter(Boolean).join('\n    ');

    let pageHtml = baseTemplate.replace(
      /(<meta\s+name="viewport"[^>]*>)/i,
      `$1\n    ${headTags}`
    );
    pageHtml = pageHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>`
    );

    const outPath = path.join(DIST_DIR, relOut);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf8');
    console.log(`Pre-rendered ${route} -> ${path.relative(ROOT_DIR, outPath)}`);
  }

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
