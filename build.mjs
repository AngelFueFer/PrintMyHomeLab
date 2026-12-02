// Genera la web estática completa (pily.es) en dist/ (lo que publica Vercel).
// Uso: npm install && npm run build      (o: node build.mjs <carpeta>)
//  - configurador/  app del rack (index.html + app.js + manifold.wasm)
//  - index.html, equipos/, guia/, recomendaciones/, te-lo-monto/, 404.html
//  - assets/, favicon.svg, sitemap.xml, robots.txt
import fs from 'fs';
import path from 'path';
import { SITE, page, isHidden } from './site/layout.mjs';
import * as P from './site/pages.mjs';

const OUT = process.argv[2] || 'dist';
if (path.resolve(OUT) === process.cwd() || process.cwd().startsWith(path.resolve(OUT) + path.sep)) throw new Error('La carpeta de salida no puede ser el repo ni una carpeta superior');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const write = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
const toFile = (p) => p.endsWith('.html') ? p.slice(1) : p.slice(1) + 'index.html';

// ---------------------------------------------------------------- configurador
const strip = (f) => fs.readFileSync(f, 'utf8').replace(/^import .*$/mg, '').replace(/^export /mg, '');
const app = fs.readFileSync('src/app.js', 'utf8');
const imports = app.match(/^import .*$/mg).join('\n');
const js = [imports, strip('src/devices.js'), strip('src/geo.js'), strip('src/kernel.js'), strip('src/pipeline.js'), app.replace(/^import .*$/mg, '')].join('\n');
write('configurador/app.js', js);
fs.copyFileSync('node_modules/manifold-3d/manifold.wasm', path.join(OUT, 'configurador/manifold.wasm'));

const tpl = fs.readFileSync('src/template.html', 'utf8');
const css = tpl.match(/<style>([\s\S]*?)<\/style>/)[1];
let markup = tpl.replace(/<style>[\s\S]*?<\/style>/, '')
  .replace(/<script type="module">\s*%%APP%%\s*<\/script>/, '<script type="module" src="app.js"></script>')
  .replace('<div class="editor"', P.CONFIG_INFO + '\n<div class="editor"');
const pages = [{ path: '/configurador/', html: page({ path: '/configurador/', ...P.CONFIG_META, body: markup, css, app: true,
  crumbs: null, extraHead: '<link rel="preload" href="manifold.wasm" as="fetch" type="application/wasm" crossorigin>' }) }];

// ---------------------------------------------------------------- páginas
pages.push(...[P.home(), P.devicesIndex(), ...P.devicePages(), P.guideRack10(), P.guide10vs19(), P.recommendations(), P.service(), P.notFound()]
  .filter(p => !isHidden(p.path)));   // secciones ocultas en SITE.hidden: no se publican
for (const p of pages) write(toFile(p.path), p.html);

// ---------------------------------------------------------------- estáticos
write('assets/site.css', fs.readFileSync('site/site.css'));
for (const f of fs.readdirSync('site/static')) {
  const src = path.join('site/static', f);
  write(f.startsWith('rack-') ? 'assets/' + f : f, fs.readFileSync(src));
}
write('.nojekyll', '');
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
const prio = (p) => p === '/' ? '1.0' : p === '/configurador/' ? '0.9' : p.split('/').length > 3 ? '0.5' : '0.8';
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(p => !p.path.endsWith('.html')).map(p => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod><priority>${prio(p.path)}</priority></url>`).join('\n')}
</urlset>
`);
console.log(`${pages.length} páginas, configurador/app.js ${(js.length / 1024).toFixed(0)} KB`);
