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

export const LOGO = `<svg viewBox="0 0 200 200" xmlns:c2pa="http://c2pa.org/manifest"><defs><linearGradient id="pyg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3ed3c5"/><stop offset="1" stop-color="#157aa3"/></linearGradient><clipPath id="pyc"><rect width="200" height="200" rx="56"/></clipPath></defs><rect width="200" height="200" rx="56" fill="url(#pyg)"/><g clip-path="url(#pyc)"><path d="M128 50 C168 44 182 82 170 116 C164 134 150 140 142 136 C156 120 158 96 146 80 C140 72 132 66 124 64 Z" fill="#1d2b36"/><circle cx="140" cy="60" r="7" fill="#7fffd4"/><path d="M40 210 C40 166 70 152 100 152 C130 152 160 166 160 210 Z" fill="#0e4f6b"/><path d="M84 153 L100 178 L116 153 Z" fill="#fff"/><rect x="91" y="128" width="18" height="28" rx="6" fill="#f0bfa3"/><ellipse cx="100" cy="98" rx="35" ry="39" fill="#ffdcc7"/><path d="M63 104 C56 62 78 48 104 48 C132 48 144 66 138 100 C132 84 118 74 100 72 C92 86 78 96 63 104 Z" fill="#1d2b36"/><path d="M81 101 q7 -7 14 0 M105 101 q7 -7 14 0" fill="none" stroke="#1d2b36" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="113" r="6" fill="#ff8f8f" opacity=".45"/><circle cx="120" cy="113" r="6" fill="#ff8f8f" opacity=".45"/><path d="M91 117 q9 8 18 0" fill="none" stroke="#c4574f" stroke-width="3.5" stroke-linecap="round"/><path d="M60 98 C60 42 140 42 140 98" fill="none" stroke="#7fffd4" stroke-width="7" stroke-linecap="round"/><rect x="53" y="88" width="14" height="26" rx="7" fill="#fff"/><rect x="133" y="88" width="14" height="26" rx="7" fill="#fff"/><path d="M60 112 C60 132 74 138 88 135" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="90" cy="135" r="5" fill="#fff"/></g><metadata><c2pa:manifest>AAAWgmp1bWIAAAAeanVtZGMycGEAEQAQgAAAqgA4m3EDYzJwYQAAABZcanVtYgAAAEdqdW1kYzJtYQARABCAAACqADibcQN1cm46YzJwYTpmYWMzZDc5YS1iNDc0LTQ3ZjMtOGNkZC1mZDljNjdhNjVkMDYAAAADl2p1bWIAAAApanVtZGMyYXMAEQAQgAAAqgA4m3EDYzJwYS5hc3NlcnRpb25zAAAAALxqdW1iAAAARGp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuaW5ncmVkaWVudC52MwAAAAAYYzJzaFg7KSK4z3xYabEuGGNYXNAAAABwY2JvcqNpZGM6Zm9ybWF0bWltYWdlL3N2Zyt4bWxqaW5zdGFuY2VJRHgseG1wOmlpZDpmZjA0NzBiYS1jYWRiLTRkMzUtOTIzYS1mNGJmYzFmNzEwZmJscmVsYXRpb25zaGlwaHBhcmVudE9mAAAB4mp1bWIAAABBanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5hY3Rpb25zLnYyAAAAABhjMnNosZEO73Wkl6yZOlT4S8lE0gAAAZljYm9yomdhY3Rpb25zgqJmYWN0aW9ua2MycGEub3BlbmVkanBhcmFtZXRlcnOha2luZ3JlZGllbnRzgaJjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggb56Rxv6Lb7IZj7llcwxC3kQPhQ308SdRpH+FTIXhhxikZmFjdGlvbngdY29tLmFudGhyb3BpYy5jbGF1ZGUucHJvdmlkZWRqcGFyYW1ldGVyc6F4H2NvbS5hbnRocm9waWMub3JpZ2luLWNvbmZpZGVuY2VndW5rbm93bmtkZXNjcmlwdGlvbnhmQ2xhdWRlIHByb3ZpZGVkIHRoaXMgZmlsZSBhdCB0aGUgcmVxdWVzdCBvZiBhIHVzZXIgYW5kIG1heSBoYXZlIGNyZWF0ZWQgb3IgbW9kaWZpZWQgdGhlIGZpbGUgY29udGVudHMubXNvZnR3YXJlQWdlbnShZG5hbWVmQ2xhdWRlcmFsbEFjdGlvbnNJbmNsdWRlZPUAAADIanVtYgAAAEBqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmhhc2guZGF0YQAAAAAYYzJzaMxFOqUgBdM4hNG/UHC+fKoAAACAY2JvcqVjYWxnZnNoYTI1NmNwYWRMAAAAAAAAAAAAAAAAZGhhc2hYIODhFSJl7p5pi1eDQmmup72UBTelw1z3y8ywnspa1YhVZG5hbWVuanVtYmYgbWFuaWZlc3RqZXhjbHVzaW9uc4GiZXN0YXJ0GQbOZmxlbmd0aBkeBAAAAj5qdW1iAAAAJ2p1bWRjMmNsABEAEIAAAKoAOJtxA2MycGEuY2xhaW0udjIAAAACD2Nib3KlY2FsZ2ZzaGEyNTZpc2lnbmF0dXJleE1zZWxmI2p1bWJmPS9jMnBhL3VybjpjMnBhOmZhYzNkNzlhLWI0NzQtNDdmMy04Y2RkLWZkOWM2N2E2NWQwNi9jMnBhLnNpZ25hdHVyZWppbnN0YW5jZUlEeCx4bXA6aWlkOmViMzZmNmJjLTk5MDktNDcwYy04MzU0LWYwYjVhY2U3NzNiMHJjcmVhdGVkX2Fzc2VydGlvbnODomN1cmx4LXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M2RoYXNoWCBvnpHG/otvshmPuWVzDELeRA+FDfTxJ1Gkf4VMheGHGKJjdXJseCpzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmFjdGlvbnMudjJkaGFzaFggOkGbWZz2af50DT22+7zcK8TGbOkcCl8TduCGG9gC6kWiY3VybHgpc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5oYXNoLmRhdGFkaGFzaFggRpzitdLCl33i8LxfjN2BD0tKTVDFlQCS9iGfavfT9al0Y2xhaW1fZ2VuZXJhdG9yX2luZm+jZG5hbWVvQW50aHJvcGljIEZpbGVzZ3ZlcnNpb25lMS4wLjBrc3BlY1ZlcnNpb25lMi40LjAAABA4anVtYgAAAChqdW1kYzJjcwARABCAAACqADibcQNjMnBhLnNpZ25hdHVyZQAAABAIY2JvctKEWQISogEmGCFZAgowggIGMIIBjaADAgECAhRA5aAK7sI50L64g/oGQgU9Z1UTADAKBggqhkjOPQQDAzBJMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEuMCwGA1UEAxMlQW50aHJvcGljIENvbnRlbnQgQ3JlZGVudGlhbHMgUm9vdCBDQTAeFw0yNjA4MDcxODQzNTZaFw0yODA4MDYxOTQzNTZaMEQxFzAVBgNVBAoTDkFudGhyb3BpYywgUEJDMSkwJwYDVQQDEyBBbnRocm9waWMgQ2xhdWRlIENvbnRlbnQgU2lnbmluZzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABJh6CmvLUBgFFNU0vUKlOVtE6djd17L5SuwX0LemFisBM3dkd/3cyjxFA3Qo5S46fX0/ihY0VZ7mfb9KF703t5OjWDBWMA4GA1UdDwEB/wQEAwIHgDAVBgNVHSUEDjAMBgorBgEEAYPoXgIBMAwGA1UdEwEB/wQCMAAwHwYDVR0jBBgwFoAUzlHiBIFOZFsj+OPEz5o+nMHXXMIwCgYIKoZIzj0EAwMDZwAwZAIwMXMdFJ4BetLLVY7ORuE9noqbbAZOZn/aArXyTwFAZfKrPzxF2vPoJNf1+UCdg1XGAjBwX1zd9WGqYkqmL5SFqw1QySjr1zJfpJM9+1rdDwSPLMOPOjKuiXjoU/pUUeG9RwmhY3BhZFkNngAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPZYQJEAv9bvwYKVlia0Hnj2kGHXX37pQLinyttB9lyOMGoElqSJjOcIo+s97ScMHtC9wyYhZlZ4tFlkyKwrqWNAuaY=</c2pa:manifest></metadata></svg>`;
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
