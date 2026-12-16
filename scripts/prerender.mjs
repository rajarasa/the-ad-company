import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');

const ROUTES = [
  '/',
  '/agency',
  '/services',
  '/services/videography',
  '/services/photography',
  '/services/ai-video-creation',
  '/services/social-media-management',
  '/services/seo',
];

function stripDefaultSeoTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/i, '')
    .replace(/<link\s+rel="canonical"[\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property="og:url"[\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property="og:title"[\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property="og:description"[\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property="og:type"[\s\S]*?\/>\s*/i, '');
}

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const rawTemplate = fs.readFileSync(templatePath, 'utf8');
  const baseTemplate = stripDefaultSeoTags(rawTemplate);

  const entryFile = path.join(SSR_DIR, 'entry-server.js');
  const { render } = await import(pathToFileURL(entryFile).href);

  for (const route of ROUTES) {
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

    const outPath =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, '_routes', `${route.replace(/^\//, '')}.html`);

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
