import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';

const origin = 'https://valleymedicaregroup.win';
const out = new URL('./dist/', import.meta.url);
await mkdir(out, { recursive: true });
const pages = {
  'index.html': '/',
  'contact.html': '/contact',
  'help.html': '/help',
  'privacy-policy.html': '/privacy-policy',
  'sms-terms.html': '/sms-terms'
};
for (const [file, route] of Object.entries(pages)) {
  let html = await readFile(new URL(file, import.meta.url), 'utf8');
  // Cloudflare Pages serves extensionless URLs; GitHub Pages source keeps .html links.
  for (const [source, destination] of Object.entries(pages)) {
    html = html.replaceAll(`href="${source}"`, `href="${destination}"`);
    html = html.replaceAll(`href="${source}#`, `href="${destination}#`);
  }
  html = html.replace('</head>', `<link rel="canonical" href="${origin}${route}"></head>`);
  await writeFile(new URL(file, out), html);
}
for (const file of ['styles.css', 'contact.js']) {
  await copyFile(new URL(file, import.meta.url), new URL(file, out));
}
for (const file of ['404.html', '_headers']) {
  await copyFile(new URL('cloudflare/' + file, import.meta.url), new URL(file, out));
}
await writeFile(new URL('robots.txt', out), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await writeFile(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(pages).map(route => `  <url><loc>${origin}${route}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log('Cloudflare Pages output ready in dist/');
