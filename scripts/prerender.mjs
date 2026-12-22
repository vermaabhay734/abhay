import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = resolve(process.cwd());
const distDir = resolve(rootDir, 'dist');
const distAssetsDir = resolve(distDir, 'assets');
const distHtmlPath = resolve(distDir, 'index.html');
const ssrEntryPath = resolve(rootDir, 'dist-ssr/entry-server.js');
const ssrDir = resolve(rootDir, 'dist-ssr');

let html = readFileSync(distHtmlPath, 'utf-8');
const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

if (!html.includes('<!--prerender-outlet-->')) {
  throw new Error('Could not find <!--prerender-outlet--> placeholder in dist/index.html');
}

html = html.replace('<!--prerender-outlet-->', appHtml);

// Automatically preload self-hosted latin variable webfonts for faster FCP/LCP.
const assetFiles = readdirSync(distAssetsDir);
const preloadFonts = assetFiles.filter(
  (file) =>
    file.endsWith('.woff2') &&
    (file.startsWith('bricolage-grotesque-latin-wght-normal-') ||
      file.startsWith('instrument-sans-latin-wght-normal-')),
);

const preloadTags = preloadFonts
  .map(
    (file) =>
      `    <link rel="preload" href="/abhay/assets/${file}" as="font" type="font/woff2" crossorigin />`,
  )
  .join('\n');

if (preloadTags) {
  html = html.replace('</head>', `${preloadTags}\n  </head>`);
}

writeFileSync(distHtmlPath, html, 'utf-8');
rmSync(ssrDir, { recursive: true, force: true });

console.log(
  `Prerendered ${appHtml.length} bytes of HTML and added ${preloadFonts.length} font preloads into dist/index.html`,
);
