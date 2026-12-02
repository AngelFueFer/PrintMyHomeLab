// Plantilla común de todas las páginas: <head> con SEO, cabecera, pie
import fs from 'fs';
import crypto from 'crypto';
// Versión del CSS para que los navegadores no usen uno antiguo de caché (assets/ se cachea 7 días)
const CSS_V = crypto.createHash('sha1').update(fs.readFileSync(new URL('./site.css', import.meta.url))).digest('hex').slice(0, 8);
export const SITE = {
  url: 'https://pily.es',            // dominio canónico (sin barra final)
  name: 'pily',                     // marca visible (el dominio sigue siendo pily.es)
  tagline: 'Home lab en rack de 10″ impreso en 3D',
  author: 'Ángel',                  // nombre que firma guías y recomendaciones
  locale: 'es_ES',
  github: 'https://github.com/angelfuefer/printmyhomelab',
  // Pon aquí tu correo o un enlace de contacto (formulario, Telegram…) para «Te lo monto».
  // Mientras esté vacío, la web muestra el botón de GitHub en su lugar.
  contact: '',
  // Secciones ocultas (borrado lógico): no se generan, no salen en menú, pie, enlaces ni sitemap.
  // El código sigue en pages.mjs; para volver a publicarlas basta con quitarlas de esta lista.
  hidden: ['/guia/', '/recomendaciones/'],
};

export const isHidden = (p) => SITE.hidden.some(h => p.startsWith(h));
// Devuelve el HTML solo si la sección enlazada está publicada
export const ifShown = (p, html) => isHidden(p) ? '' : html;
// Quita del HTML los enlaces a secciones ocultas: botones y <li> enteros fuera; el resto se queda como texto
export function stripHidden(html) {
  const hid = (h) => h.startsWith('/') && isHidden(h);
  return html
    .replace(/<li><a href="([^"]+)"[^>]*>[\s\S]*?<\/a><\/li>/g, (m, h) => hid(h) ? '' : m)
    .replace(/<a class="btn[^"]*" href="([^"]+)"[^>]*>[\s\S]*?<\/a>/g, (m, h) => hid(h) ? '' : m)
    .replace(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (m, h, t) => hid(h) ? t : m);
}

export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const abs = (p) => SITE.url + p;

export const LOGO = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3ed3c5"/><stop offset="1" stop-color="#157aa3"/></linearGradient></defs><rect width="64" height="64" rx="18" fill="url(#pg)"/><rect x="16" y="12" width="32" height="40" rx="6" fill="#fff"/><rect x="21" y="18" width="22" height="7" rx="2.5" fill="#3ed3c5"/><rect x="21" y="28.5" width="22" height="7" rx="2.5" fill="#1c8fb5"/><rect x="21" y="39" width="22" height="7" rx="2.5" fill="#157aa3"/><circle cx="38.5" cy="21.5" r="1.7" fill="#fff"/><circle cx="38.5" cy="32" r="1.7" fill="#fff"/></svg>`;
// Icono grande (va sobre la baldosa con degradado de .app-icon)
export const ICON_BIG = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="6" width="44" height="52" rx="9" fill="#fff"/><rect x="17" y="14" width="30" height="9" rx="3" fill="#3ed3c5"/><rect x="17" y="27.5" width="30" height="9" rx="3" fill="#1c8fb5"/><rect x="17" y="41" width="30" height="9" rx="3" fill="#157aa3"/><circle cx="41" cy="18.5" r="2.2" fill="#fff"/><circle cx="41" cy="32" r="2.2" fill="#fff"/><circle cx="41" cy="45.5" r="2.2" fill="#fff"/></svg>`;

const NAV = [
  ['/configurador/', 'Configurador'],
  ['/equipos/', 'Equipos'],
  ['/guia/rack-10-pulgadas-impreso-3d/', 'Guía'],
  ['/recomendaciones/', 'Qué compro'],
].filter(([h]) => !isHidden(h));

const FONTS = 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap';

export function contactHref() { return SITE.contact ? (SITE.contact.includes('@') && !SITE.contact.includes('/') ? 'mailto:' + SITE.contact : SITE.contact) : '/te-lo-monto/#contacto'; }

export function page({ path, title, description, body, jsonld = [], crumbs = null, app = false, extraHead = '', ogImage = '/og.png', type = 'website', noindex = false, css = '' }) {
  const url = abs(path);
  const fullTitle = path === '/' ? title : `${title} | ${SITE.name}`;
  const ld = [...jsonld];
  if (crumbs) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['/', 'Inicio'], ...crumbs].map(([p, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(p) })) });
  const nav = NAV.map(([h, n]) => `<a href="${h}"${path.startsWith(h) ? ' aria-current="page"' : ''}>${n}</a>`).join('');
  const crumbHtml = crumbs ? `<nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a>${crumbs.map(([p, n], i) => i === crumbs.length - 1 ? ` / <span aria-current="page">${esc(n)}</span>` : ` / <a href="${p}">${esc(n)}</a>`).join('')}</nav>` : '';
  let html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index,follow,max-image-preview:large">'}
<meta name="theme-color" content="#1679a3">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="${SITE.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="/assets/site.css?v=${CSS_V}">
${css ? `<style>${css}</style>` : ''}
${ld.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
${extraHead}
</head>
<body${app ? ' class="app-page"' : ''}>
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="site-head">
  <div class="wrap">
    <a class="logo" href="/" aria-label="${SITE.name}, inicio">${LOGO}<span class="wm">pily</span></a>
    <nav class="nav" aria-label="Principal">${nav}<a class="cta" href="/te-lo-monto/">Te lo monto</a></nav>
    <details class="menu"><summary>Menú</summary><div class="menu-list">${nav}<a href="/te-lo-monto/">Te lo monto</a></div></details>
  </div>
</header>
<main id="contenido">
${body.replace('%%CRUMBS%%', crumbHtml)}
</main>
${app ? '' : footer()}
</body>
</html>
`;
  html = stripHidden(html);
  if (path.endsWith('.html')) return html;
  // Enlaces relativos: la web funciona igual en pily.es que en una subcarpeta (GitHub Pages)
  const depth = path.split('/').filter(Boolean).length;
  const rel = depth ? '../'.repeat(depth) : './';
  return html.replace(/(href|src)="\/(?!\/)/g, `$1="${rel}`);
}

function footer() {
  return `<footer class="site-foot">
  <div class="wrap">
    <div class="cols">
      <div>
        <a class="logo" href="/">${LOGO}<span class="wm">pily</span></a>
        <p class="muted" style="margin-top:12px;max-width:36ch">Home lab en casa con un rack de 10″ impreso en 3D: diseña el tuyo${ifShown('/guia/', ', sigue la guía')} o deja que te lo monte.</p>
      </div>
      <div><h4>Herramientas</h4><ul>
        <li><a href="/configurador/">Configurador de rack</a></li>
        <li><a href="/equipos/">Medidas de equipos</a></li>
      </ul></div>
      ${SITE.hidden.includes('/guia/') && SITE.hidden.includes('/recomendaciones/') ? '' : `<div><h4>Aprende</h4><ul>
        <li><a href="/guia/rack-10-pulgadas-impreso-3d/">Guía: rack de 10″ impreso</a></li>
        <li><a href="/guia/rack-10-vs-19-pulgadas/">Rack de 10″ o de 19″</a></li>
        <li><a href="/recomendaciones/">Qué compro y por qué</a></li>
      </ul></div>`}
      <div><h4>Proyecto</h4><ul>
        <li><a href="/te-lo-monto/">Te lo monto</a></li>
        <li><a href="${SITE.github}" rel="noopener">Código en GitHub</a></li>
      </ul></div>
    </div>
    <p class="legal">© ${new Date().getFullYear()} ${SITE.name} · Las medidas de los equipos vienen de las fichas enlazadas; mide el tuyo antes de imprimir.</p>
  </div>
</footer>`;
}
