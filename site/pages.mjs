// Contenido de las páginas estáticas de pily.es
import { SITE, esc, abs, page, contactHref, ICON_BIG, isHidden, ifShown } from './layout.mjs';
import { DEVICES, DEVICE_CATS, fitIn, uFor, MAX_W_STOPS } from '../src/devices.js';

const ICON = {
  rack: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h8"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/></svg>',
  fan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.5"/></svg>',
  plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v5"/></svg>',
  euro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6.5A7 7 0 1 0 18 17.5M4 10h10M4 14h10"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/></svg>',
};

const num = (v) => String(v).replace('.', ',');
const dims = (d) => `${num(d.w)} × ${num(d.d)} × ${num(d.h)}`;
const FIT_TXT = { si: ['ok', 'Sí'], girado: ['warn', 'Girado'], justo: ['warn', 'Sin topes'], no: ['bad', 'Solo 19″'] };
const fitTag = (d) => { const [c, t] = FIT_TXT[fitIn(d, 10)]; return `<span class="tag ${c}">${t}</span>`; };
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'fuente'; } };
const faqLd = (qs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
const faqHtml = (qs) => qs.map(([q, a]) => `<details class="faq"><summary>${q}</summary><div><p>${a}</p></div></details>`).join('');
const ORG = { '@type': 'Organization', name: SITE.name, url: SITE.url + '/', logo: abs('/apple-touch-icon.png') };
const article = (path, title, description, date) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: title, description, inLanguage: 'es', mainEntityOfPage: abs(path), image: abs('/og.png'), datePublished: date, dateModified: date, author: { '@type': 'Person', name: SITE.author, url: SITE.url + '/' }, publisher: ORG });
const TODAY = '2026-11-30';
const POPULAR = ['lenovo-m720q', 'hp-elitedesk-800-g4-mini', 'dell-optiplex-7070-micro', 'intel-nuc-12-pro-alto', 'minisforum-ms-01', 'beelink-eq12', 'mac-mini-m4', 'raspberry-pi-5', 'tp-link-tl-sg108e', 'mikrotik-crs305'];

function deviceRows(list) {
  return list.map(d => `<tr data-cat="${d.cat}" data-q="${esc((d.name + ' ' + d.brand).toLowerCase())}">
<td><a href="/equipos/${d.id}/">${esc(d.name)}</a></td><td class="hide-s">${DEVICE_CATS[d.cat].short}</td>
<td class="n">${dims(d)}${d.hEst ? '*' : ''}</td><td class="n">${uFor(d.h)}U</td><td>${fitTag(d)}</td>
<td><a href="${esc(d.src)}" rel="nofollow noopener" target="_blank">${esc(host(d.src))}</a></td></tr>`).join('\n');
}
const TABLE_HEAD = '<thead><tr><th>Equipo</th><th class="hide-s">Tipo</th><th>An × Fo × Al (mm)</th><th>Alto</th><th>Rack 10″</th><th>Fuente</th></tr></thead>';

// ------------------------------------------------------------------ Portada
const HOME_FAQ = [
  ['¿Qué es un rack de 10 pulgadas?', 'Es un armario de rack a escala reducida: los paneles miden 254 mm de ancho en lugar de los 482,6 mm de un rack de 19″, y la altura se cuenta igual, en unidades U de 44,45 mm. Cabe en una estantería y es perfecto para mini PC, un switch pequeño y un patch panel.'],
  ['¿Qué impresora 3D necesito?', 'Cualquier impresora con una cama de 220 × 220 mm o más sirve. El configurador parte solo las piezas que no caben en tu cama y las une con colas de milano, así que no hace falta una impresora grande.'],
  ['¿Qué filamento uso?', 'PETG para casi todo, y ASA si el rack va a estar en un sitio caliente. El PLA se deforma con el calor que sueltan los equipos. Imprime los raíles y las bandejas con 4 o 5 perímetros.'],
  ['¿Cabe mi mini PC?', 'En <a href="/equipos/">la lista de equipos</a> tienes las medidas reales de más de 60 modelos y si caben en un rack de 10″. Si el tuyo no está, mete sus medidas a mano en el configurador.'],
  ['¿El configurador es gratis?', 'Sí. Funciona en tu navegador, no pide registro y el código está publicado en GitHub. Descargas un ZIP con todos los STL y la lista de tornillería.'],
  ['¿Me lo podéis montar?', 'Sí. Si no tienes impresora o tiempo, en <a href="/te-lo-monto/">Te lo monto</a> te cuento cómo encargarlo: diseño, impresión, montaje y cableado.'],
];

export function home() {
  const pop = POPULAR.map(id => DEVICES.find(d => d.id === id)).filter(Boolean);
  const nComp = DEVICES.filter(d => !['switch', 'router'].includes(d.cat)).length;
  const body = `
<section class="hero on-grad">
  <div class="wrap">
    <div class="app-icon">${ICON_BIG}</div>
    <h1>Tu home lab en un rack de 10″ impreso en 3D</h1>
    <p class="lead">Diseña un mini rack a la medida de tus equipos, descarga los STL ya partidos para tu impresora y móntalo en una tarde. O deja que te lo monte yo.</p>
    <div class="btns"><a class="btn-l" href="/configurador/">Diseñar mi rack</a><a class="btn-l" href="/te-lo-monto/">Que me lo monten</a></div>
    <div class="facts"><div><b>${DEVICES.length}</b>equipos con medidas reales</div><div><b>10″ y 19″</b>de 1 a 42 U</div><div><b>STL</b>partidos para tu cama</div></div>
  </div>
</section>

<section class="section">
  <div class="wrap showcase">
    <div class="shot"><img src="/assets/rack-3d.webp" width="1200" height="1020" alt="Rack de 10 pulgadas de 14U con mini PC, discos, placa base y router, visto en 3D en el configurador" fetchpriority="high"></div>
    <div>
      <span class="eyebrow">El configurador</span>
      <h2>Así es tu rack antes de imprimirlo</h2>
      <p class="lead">Lo ves en 3D, lo giras, lo despiezas y ves cómo queda cada pieza en la cama de tu impresora. Cuando te guste, descargas un ZIP con todos los STL.</p>
      <ul class="muted" style="padding-left:20px;margin:0 0 24px">
        <li>Raíles metálicos o impresos</li><li>Ventiladores, rejillas, patch panel y pasacables</li><li>Piezas grandes partidas con colas de milano</li><li>Lista de tornillos y gramos de filamento</li>
      </ul>
      <a class="btn-l primary" href="/configurador/">Abrir el configurador</a>
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <span class="eyebrow">Cómo funciona</span>
    <h2>De la estantería desordenada a un rack en cuatro pasos</h2>
    <ol class="steps" style="margin-top:28px">
      <li><h3>Elige el tamaño</h3><p class="muted">10″ o 19″, de 1 a 42 U de alto y el fondo que necesites. Con raíles metálicos o impresos.</p></li>
      <li><h3>Coloca tus equipos</h3><p class="muted">Escoge tu mini PC, switch, NAS o Raspberry Pi del catálogo y el configurador le pone una balda con topes a su medida.</p></li>
      <li><h3>Diseña las tapas</h3><p class="muted">Ventiladores de 40 a 140 mm, rejillas, patch panel con keystones, pasacables de cepillo o tu propio DXF/SVG.</p></li>
      <li><h3>Imprime y monta</h3><p class="muted">Descarga un ZIP con los STL orientados y partidos para tu cama, más la lista de tornillos.</p></li>
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <span class="eyebrow">Por qué 10 pulgadas</span>
    <h2>Un rack pequeño para un home lab de verdad</h2>
    <div class="grid g3" style="margin-top:28px">
      <div class="card"><div class="ico">${ICON.rack}</div><h3>Cabe en una estantería</h3><p class="muted">254 mm de ancho. Un rack de 14U mide unos 65 cm de alto: lo pones en el salón, en el despacho o en un armario.</p></div>
      <div class="card"><div class="ico">${ICON.box}</div><h3>Hecho para mini PC</h3><p class="muted">Los mini PC de 1 litro (Lenovo Tiny, HP Mini, Dell Micro) entran tumbados con sitio de sobra para los cables.</p></div>
      <div class="card"><div class="ico">${ICON.fan}</div><h3>Ventilación a tu gusto</h3><p class="muted">Pon ventiladores donde hagan falta y rejillas en el resto. El aire entra por delante y sale por detrás.</p></div>
      <div class="card"><div class="ico">${ICON.plug}</div><h3>Cables ordenados</h3><p class="muted">Patch panel con keystones, pasacables de cepillo y huecos traseros para que cada cable tenga su sitio.</p></div>
      <div class="card"><div class="ico">${ICON.euro}</div><h3>Barato</h3><p class="muted">Pagas el filamento y la tornillería. El configurador te dice cuántos gramos y tornillos necesitas.</p></div>
      <div class="card"><div class="ico">${ICON.print}</div><h3>Modular</h3><p class="muted">Cada tapa y cada balda es una pieza. Cambias de equipo, reimprimes una bandeja y listo.</p></div>
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <span class="eyebrow">Equipos</span>
    <h2>¿Cabe tu equipo? Medidas reales de ${nComp} ordenadores y ${DEVICES.length - nComp} switches y routers</h2>
    <p class="lead">Cada medida sale de la ficha del fabricante o de una review que la publica, con su enlace. Estos son los más habituales en un home lab:</p>
    <div class="tablebox" style="margin-top:22px"><table class="data">${TABLE_HEAD}<tbody>${deviceRows(pop)}</tbody></table></div>
    <p style="margin-top:18px"><a class="btn-l" href="/equipos/">Ver los ${DEVICES.length} equipos</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <span class="eyebrow">Dos caminos</span>
    <h2>Hazlo tú o encárgamelo</h2>
    <div class="paths" style="margin-top:28px">
      <div class="path"><h3>Hazlo tú mismo</h3><p class="muted">Todo lo necesario para hacerlo en casa, gratis:</p>
        <ul><li>Configurador con descarga de STL</li>${ifShown('/guia/', '<li>Guía paso a paso: impresión, montaje y cableado</li>')}${ifShown('/recomendaciones/', '<li>Qué comprar y por qué</li>')}<li>Medidas reales de ${DEVICES.length} equipos</li></ul>
        <div class="btns"><a class="btn-l primary" href="/guia/rack-10-pulgadas-impreso-3d/">Leer la guía</a><a class="btn-l" href="/configurador/">Abrir el configurador</a></div></div>
      <div class="path dark"><h3>Te lo monto</h3><p class="muted">Me cuentas qué equipos tienes y te entrego el rack terminado:</p>
        <ul><li>Diseño a medida de tus equipos</li><li>Impresión en PETG o ASA</li><li>Montaje, cableado y ventilación</li></ul>
        <div class="btns"><a class="btn-l" href="/te-lo-monto/">Ver cómo funciona</a></div></div>
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap" style="max-width:860px">
    <span class="eyebrow">Preguntas frecuentes</span>
    <h2>Lo que más se pregunta</h2>
    <div style="margin-top:24px">${faqHtml(HOME_FAQ)}</div>
  </div>
</section>`;
  return { path: '/', html: page({ path: '/', title: 'Rack de 10″ impreso en 3D para tu home lab · Configurador gratis | pily.es',
    description: `Diseña un rack de 10 o 19 pulgadas impreso en 3D para tu home lab: ${DEVICES.length} mini PC, NAS y switches con medidas reales, tapas con ventiladores y patch panel, y STL partidos para tu impresora.`,
    body, jsonld: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url + '/', inLanguage: 'es', description: SITE.tagline, publisher: ORG },
      faqLd(HOME_FAQ),
    ] }) };
}

// ------------------------------------------------------------------ Equipos
export function devicesIndex() {
  const cats = Object.entries(DEVICE_CATS).filter(([k]) => DEVICES.some(d => d.cat === k));
  const body = `
<section class="article"><div class="wrap" style="max-width:var(--wrap)">
%%CRUMBS%%
<h1>Medidas de mini PC, NAS y switches para home lab</h1>
<p class="lead">${DEVICES.length} equipos con su ancho, fondo y alto reales, cuántas U ocupan en una balda y si caben en un rack de 10″. Cada medida enlaza a su fuente.</p>
<div class="chips" role="group" aria-label="Filtrar por tipo"><button type="button" data-c="" aria-pressed="true">Todos</button>${cats.map(([k, c]) => `<button type="button" data-c="${k}" aria-pressed="false">${c.short}</button>`).join('')}</div>
<input class="search" type="search" id="q" placeholder="Buscar modelo o marca…" aria-label="Buscar equipo">
<div class="tablebox"><table class="data" id="tbl">${TABLE_HEAD}<tbody>${deviceRows(DEVICES)}</tbody></table></div>
<h2 style="margin-top:44px">Cómo leer la tabla</h2>
<ul class="prose" style="font-size:16px">
<li><b>An × Fo × Al</b> es el ancho, el fondo y el alto del equipo tumbado, en milímetros, tal como lo publica la fuente. Con * el alto es aproximado porque el fabricante solo da la medida de la placa.</li>
<li><b>Alto</b> son las unidades de rack que ocupa la balda: el equipo, la bandeja de 3 mm y un margen de aire.</li>
<li><b>Rack 10″</b>: «Sí» cabe a lo ancho con topes laterales (hasta ${MAX_W_STOPS[10]} mm). «Girado» cabe si lo giras 90°. «Sin topes» entra justo entre los bordes de la bandeja. «Solo 19″» necesita un rack de 19″.</li>
</ul>
<p class="muted">¿Falta tu equipo? Mete sus medidas a mano en el <a href="/configurador/">configurador</a>. Y si tienes una medida mejor, avísame en <a href="${SITE.github}/issues" rel="noopener">GitHub</a>.</p>
</div></section>
<script>
(() => {
  const rows = [...document.querySelectorAll('#tbl tbody tr')], q = document.getElementById('q'), chips = document.querySelectorAll('.chips button');
  let cat = '';
  const run = () => { const t = q.value.trim().toLowerCase(); for (const r of rows) r.hidden = (cat && r.dataset.cat !== cat) || (t && !r.dataset.q.includes(t)); };
  chips.forEach(b => b.addEventListener('click', () => { cat = b.dataset.c; chips.forEach(x => x.setAttribute('aria-pressed', String(x === b))); run(); }));
  q.addEventListener('input', run);
})();
</script>`;
  return { path: '/equipos/', html: page({ path: '/equipos/', title: `Medidas de ${DEVICES.length} mini PC, NAS y switches para home lab`,
    description: `Ancho, fondo y alto reales de ${DEVICES.length} equipos de home lab (Lenovo Tiny, HP Mini, Dell Micro, NUC, Minisforum, Beelink, Raspberry Pi, Synology, UniFi, MikroTik) y si caben en un rack de 10 pulgadas.`,
    body, crumbs: [['/equipos/', 'Equipos']],
    jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Medidas de equipos para home lab', numberOfItems: DEVICES.length,
      itemListElement: DEVICES.map((d, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/equipos/${d.id}/`), name: d.name })) }] }) };
}

export function devicePages() {
  return DEVICES.map(d => {
    const fit = fitIn(d, 10), fit19 = fitIn(d, 19), u = uFor(d.h), cat = DEVICE_CATS[d.cat];
    const depth = Math.max(180, Math.ceil((Math.max(d.d, fit === 'girado' ? d.w : d.d) + 40) / 5) * 5);
    const fitText = {
      si: `Cabe tumbado en un rack de 10″: mide ${num(d.w)} mm de ancho y la bandeja admite hasta ${MAX_W_STOPS[10]} mm con topes laterales que lo sujetan.`,
      girado: `En un rack de 10″ cabe girado 90°: así ocupa ${num(d.d)} mm de ancho y ${num(d.w)} mm de fondo.`,
      justo: `En un rack de 10″ entra muy justo, sin topes laterales, entre los bordes de la bandeja (215 mm). Si puedes, ve a 19″.`,
      no: `No cabe en un rack de 10″: necesitas un rack de 19″, donde entra de sobra.`,
    }[fit];
    const similar = DEVICES.filter(x => x.cat === d.cat && x.id !== d.id).slice(0, 6);
    const title = `${d.name}: medidas y cómo montarlo en un rack de 10″`;
    const description = `${d.name} mide ${dims(d)} mm (ancho × fondo × alto). ${fit === 'no' ? 'Necesita un rack de 19″.' : `Ocupa ${u}U en un rack de 10″ impreso en 3D.`} Abre el configurador con este equipo ya colocado.`;
    const body = `
<section class="article"><div class="wrap">
%%CRUMBS%%
<span class="eyebrow">${esc(cat.name)}</span>
<h1>${esc(title)}</h1>
<dl class="spec">
  <div><dt>Ancho</dt><dd>${num(d.w)} <small>mm</small></dd></div>
  <div><dt>Fondo</dt><dd>${num(d.d)} <small>mm</small></dd></div>
  <div><dt>Alto</dt><dd>${num(d.h)}${d.hEst ? '*' : ''} <small>mm</small></dd></div>
  <div><dt>En el rack</dt><dd>${u}U <small>balda</small></dd></div>
</dl>
<div class="prose">
<p>${fitText} Con la bandeja de 3 mm y aire por encima, la balda ocupa <b>${u}U</b> (${num((u * 44.45).toFixed(2))} mm). Para que no toque la trasera, deja el rack con al menos <b>${depth} mm</b> de fondo.${d.ports ? ` Tiene ${esc(d.ports)}.` : ''}</p>
${d.note ? `<p class="note">${esc(d.note)}</p>` : ''}
${d.alias ? `<p>${esc(d.alias)}</p>` : ''}
${d.hEst ? '<p class="note warn">* El fabricante no publica el alto con disipador o caja. Mide el tuyo antes de imprimir.</p>' : ''}
<p class="btns"><a class="btn-l primary" href="/configurador/?equipo=${d.id}">Abrir en el configurador</a><a class="btn-l" href="/equipos/">Todos los equipos</a></p>
<h2>De dónde sale la medida</h2>
<p>Medidas exteriores según <a href="${esc(d.src)}" rel="nofollow noopener" target="_blank">${esc(host(d.src))}</a>. Pueden variar unos milímetros según la versión o las patas de goma: comprueba el tuyo con un calibre antes de imprimir los topes.</p>
<h2>En un rack de 19″</h2>
<p>${fit19 === 'si' ? `En 19″ sobra sitio: caben ${Math.max(1, Math.floor(431 / (d.w + 12)))} en la misma balda, uno al lado del otro.` : 'También cabe en 19″.'}</p>
${similar.length ? `<h2>Equipos parecidos</h2><ul>${similar.map(x => `<li><a href="/equipos/${x.id}/">${esc(x.name)}</a> · ${dims(x)} mm</li>`).join('')}</ul>` : ''}
</div>
</div></section>`;
    return { path: `/equipos/${d.id}/`, html: page({ path: `/equipos/${d.id}/`, title, description, body,
      crumbs: [['/equipos/', 'Equipos'], [`/equipos/${d.id}/`, d.name]] }) };
  });
}

// ------------------------------------------------------------------ Guías
export function guideRack10() {
  const path = '/guia/rack-10-pulgadas-impreso-3d/';
  const title = 'Cómo hacer un rack de 10″ impreso en 3D para tu home lab';
  const description = 'Guía paso a paso para imprimir y montar un mini rack de 10 pulgadas: qué comprar, ajustes de impresión, raíles, montaje, cableado y ventilación.';
  const body = `
<article class="article"><div class="wrap">
%%CRUMBS%%
<h1>${title}</h1>
<p class="meta">Por ${SITE.author} · Actualizado el 30 de noviembre de 2026 · 12 min de lectura</p>
<div class="prose">
<p class="lead">Un rack de 10″ impreso en 3D ordena tu home lab en el espacio de una estantería. Esta guía va de cero a rack montado: qué necesitas, cómo imprimirlo y cómo dejarlo bien ventilado y con los cables en su sitio.</p>
<nav class="toc" aria-label="Índice"><b>Índice</b><ol>
<li><a href="#necesitas">Qué necesitas</a></li><li><a href="#planifica">Planifica el rack</a></li><li><a href="#railes">Raíles metálicos o impresos</a></li>
<li><a href="#configura">Diséñalo en el configurador</a></li><li><a href="#imprime">Ajustes de impresión</a></li><li><a href="#monta">Montaje</a></li>
<li><a href="#cables">Cableado y ventilación</a></li><li><a href="#errores">Errores habituales</a></li></ol></nav>

<h2 id="necesitas">1. Qué necesitas</h2>
<ul>
<li><b>Impresora 3D</b> con cama de 220 × 220 mm o más. Las piezas más grandes se parten solas para tu cama.</li>
<li><b>Filamento PETG</b> (o ASA si el rack va a estar en un sitio caliente). Para un 14U cuenta con 2 a 3 kg; el configurador te da la cifra exacta.</li>
<li><b>Raíles de esquina</b>: cuatro raíles en L de la altura del rack, metálicos o impresos.</li>
<li><b>Tornillería</b>: tuercas enjauladas M6 con tornillos M6×12 para las tapas, M4 para los laterales, M3 para las bandejas e insertos roscados de latón.</li>
<li><b>Herramientas</b>: soldador para los insertos, destornillador, calibre y, si usas raíles metálicos, un taladro con broca de 4,5 mm.</li>
</ul>

<h2 id="planifica">2. Planifica el rack</h2>
<p>Haz una lista de tus equipos con sus medidas. En la <a href="/equipos/">tabla de equipos</a> tienes más de 60 modelos. Para cada uno apunta cuántas U ocupa su balda; una U son 44,45 mm. Un home lab típico queda así:</p>
<div class="tablebox"><table class="data"><thead><tr><th>U</th><th>Qué va</th></tr></thead><tbody>
<tr><td class="n">14</td><td>Patch panel de keystones</td></tr>
<tr><td class="n">12–13</td><td>Router o firewall</td></tr>
<tr><td class="n">10–11</td><td>Switch</td></tr>
<tr><td class="n">7–9</td><td>Mini PC (uno por balda de 2U)</td></tr>
<tr><td class="n">1–6</td><td>Discos o NAS abajo, que es lo más pesado</td></tr>
</tbody></table></div>
<p>Deja una o dos U libres: siempre acaba llegando otro equipo. Para el fondo, suma 40 mm al equipo más profundo para los cables de atrás.</p>

<h2 id="railes">3. Raíles metálicos o impresos</h2>
<p>Los <b>raíles metálicos</b> son lo más rígido y alinean las tapas al milímetro. Son raíles en L con agujero cuadrado para tuerca enjaulada M6; un 14U mide 622,3 mm. Los venden marcas como Penn Elcom o Hammond, y si los compras más largos los cortas a medida.</p>
<p>Los <b>raíles impresos</b> salen en L de 5 mm de grueso, partidos en tramos que caben en tu cama y unidos con espigas de acero de 3 mm. Llevan insertos M5 para las tapas y M4 para los laterales. Sirven bien para racks de hasta 8 o 10U con equipos ligeros.</p>

<h2 id="configura">4. Diséñalo en el configurador</h2>
<ol>
<li>Abre el <a href="/configurador/">configurador</a> y elige 10″, la altura en U y el fondo.</li>
<li>Elige raíles metálicos o impresos.</li>
<li>Añade una balda por equipo y escoge el modelo en la lista: se ponen solas las medidas y los topes.</li>
<li>Diseña cada tapa: ventilador delante, rejilla o ranuras en los laterales, patch panel arriba, pasacables detrás.</li>
<li>Escoge tu impresora para que las piezas se partan a la medida de tu cama.</li>
<li>Descarga el ZIP: trae los STL orientados para imprimir, la configuración y la lista de tornillería.</li>
</ol>

<h2 id="imprime">5. Ajustes de impresión</h2>
<div class="tablebox"><table class="data"><thead><tr><th>Ajuste</th><th>Valor</th><th>Por qué</th></tr></thead><tbody>
<tr><td>Material</td><td>PETG o ASA</td><td>El PLA se ablanda con el calor de los equipos</td></tr>
<tr><td>Altura de capa</td><td class="n">0,2 mm</td><td>Buen equilibrio entre tiempo y acabado</td></tr>
<tr><td>Perímetros</td><td class="n">4–5</td><td>La resistencia está en las paredes, sobre todo en raíles y bandejas</td></tr>
<tr><td>Relleno</td><td class="n">20–30 % giroide</td><td>Rígido en todas las direcciones</td></tr>
<tr><td>Soportes</td><td>No</td><td>Las piezas ya salen orientadas para no necesitarlos</td></tr>
<tr><td>Borde (brim)</td><td>En piezas largas</td><td>Evita que las esquinas se levanten</td></tr>
</tbody></table></div>
<p>Las piezas partidas se unen con colas de milano. Pega cada unión con cianoacrilato o epoxi y apriétala unos minutos.</p>

<h2 id="monta">6. Montaje</h2>
<ol>
<li>Pon los insertos de latón con el soldador a unos 220 °C, rectos y a ras.</li>
<li>Monta la base: placa inferior, patas y bloques de esquina.</li>
<li>Coloca los cuatro raíles en sus huecos y cierra con la placa superior.</li>
<li>Atornilla los laterales al ala lateral de los raíles.</li>
<li>Mete las bandejas de abajo arriba y atorníllalas a su tapa frontal y trasera con M3.</li>
<li>Pon las tapas frontales y traseras con tuercas enjauladas M6.</li>
</ol>

<h2 id="cables">7. Cableado y ventilación</h2>
<p>Haz que el aire vaya en una dirección: entra por delante y sale por detrás. Un ventilador de 80 o 92 mm en la trasera, a la altura de los mini PC, basta para un home lab normal. Usa ventiladores de 12 V a baja velocidad o de 5 V por USB para que no hagan ruido.</p>
<p>En la parte de arriba pon un patch panel con keystones: los cables cortos van del switch al panel y desde ahí sale todo hacia la casa. Detrás, un pasacables de cepillo deja pasar los cables de corriente sin dejar el hueco abierto.</p>

<h2 id="errores">8. Errores habituales</h2>
<ul>
<li><b>Imprimir en PLA</b>: a los pocos meses las bandejas se comban.</li>
<li><b>No medir el equipo</b>: las fichas no cuentan las patas de goma ni los conectores que sobresalen.</li>
<li><b>Fondo justo</b>: los cables de corriente y red necesitan 30 a 40 mm detrás.</li>
<li><b>Todo el peso arriba</b>: NAS, discos y fuentes van abajo.</li>
</ul>
<p class="btns"><a class="btn-l primary" href="/configurador/">Empezar mi diseño</a><a class="btn-l" href="/te-lo-monto/">Prefiero que me lo monten</a></p>
</div></div></article>`;
  return { path, html: page({ path, title, description, body, type: 'article', crumbs: [[path, 'Guía: rack de 10″ impreso']], jsonld: [article(path, title, description, TODAY)] }) };
}

export function guide10vs19() {
  const path = '/guia/rack-10-vs-19-pulgadas/';
  const title = 'Rack de 10″ o de 19″: cuál elegir para tu home lab';
  const description = 'Medidas exactas de un rack de 10 y de 19 pulgadas, qué es una U y qué equipos caben en cada uno. Comparativa para elegir el rack de tu home lab.';
  const body = `
<article class="article"><div class="wrap">
%%CRUMBS%%
<h1>${title}</h1>
<p class="meta">Por ${SITE.author} · Actualizado el 30 de noviembre de 2026 · 6 min de lectura</p>
<div class="prose">
<p class="lead">Los dos se miden igual en altura, en unidades U, pero uno mide la mitad de ancho. Si tu home lab son mini PC, un switch y un router, casi seguro te basta con 10″.</p>
<h2>Medidas exactas</h2>
<div class="tablebox"><table class="data"><thead><tr><th>Medida</th><th>10″</th><th>19″</th></tr></thead><tbody>
<tr><td>Ancho del panel frontal</td><td class="n">254 mm</td><td class="n">482,6 mm</td></tr>
<tr><td>Hueco entre raíles</td><td class="n">222,25 mm</td><td class="n">450,85 mm</td></tr>
<tr><td>Distancia entre agujeros</td><td class="n">236,525 mm</td><td class="n">465,1 mm</td></tr>
<tr><td>1U de alto</td><td class="n">44,45 mm</td><td class="n">44,45 mm</td></tr>
<tr><td>Ancho útil en una bandeja impresa</td><td class="n">≈ 215 mm</td><td class="n">≈ 444 mm</td></tr>
</tbody></table></div>
<h2>Qué es una U</h2>
<p>Una U (unidad de rack) son 1,75 pulgadas, 44,45 mm. Un equipo «de 1U» mide algo menos para dejar holgura. Un rack de 14U mide 622,3 mm de raíl, unos 65 cm con la base y la tapa.</p>
<h2>Cuándo elegir 10″</h2>
<ul>
<li>Tu home lab son mini PC de 1 litro, NUC, Raspberry Pi o thin clients.</li>
<li>Tu switch es de sobremesa (8 o 16 puertos) y no de rack.</li>
<li>Quieres que quepa en una estantería o en un mueble del salón.</li>
<li>Lo vas a imprimir: las piezas de 10″ caben en camas de 250 mm casi sin partir.</li>
</ul>
<h2>Cuándo elegir 19″</h2>
<ul>
<li>Tienes servidores o switches de rack de verdad (1U de 19″).</li>
<li>Quieres dos o tres mini PC lado a lado en la misma balda.</li>
<li>Vas a meter una placa ATX o un NAS de 4 bahías.</li>
</ul>
<h2>Qué cabe en un rack de 10″</h2>
<p>Con topes laterales, la bandeja admite equipos de hasta ${MAX_W_STOPS[10]} mm de ancho. Entran todos los mini PC de 1 litro, los NUC, el Mac mini y casi todos los switches de sobremesa. Algunos switches anchos caben girados 90°. Lo tienes equipo por equipo en <a href="/equipos/">la tabla de medidas</a>.</p>
<p class="btns"><a class="btn-l primary" href="/configurador/">Probar 10″ y 19″ en el configurador</a></p>
</div></div></article>`;
  return { path, html: page({ path, title, description, body, type: 'article', crumbs: [[path, 'Rack de 10″ o 19″']], jsonld: [article(path, title, description, TODAY)] }) };
}

// ------------------------------------------------------------------ Qué compro
export function recommendations() {
  const path = '/recomendaciones/';
  const title = 'Qué compro para mi home lab y por qué';
  const description = 'El equipo que uso en mi home lab y cómo elegir mini PC, switch, raíles, filamento y tornillería para un rack de 10 pulgadas impreso en 3D.';
  const body = `
<article class="article"><div class="wrap">
%%CRUMBS%%
<h1>${title}</h1>
<p class="meta">Por ${SITE.author} · Actualizado el 30 de noviembre de 2026</p>
<div class="prose">
<p class="lead">Aquí apunto lo que uso, lo que compraría otra vez y en qué me fijo al elegir cada cosa. Sin enlaces de afiliado.</p>
<h2>Mi montaje</h2>
<ul>
<li><b>Rack</b>: 10″ de 14U impreso en PETG, con raíles de esquina metálicos de agujero cuadrado.</li>
<li><b>Servidor principal</b>: un HP EliteDesk 800 con mis servicios.</li>
<li><b>Placa base</b>: una placa micro-ATX de HP en vertical, con fuente SFX, en 6U.</li>
<li><b>Red</b>: el router de mi operadora en su propia balda.</li>
<li><b>Impresoras</b>: Bambu Lab X1 Carbon y Prusa Core One.</li>
</ul>
<h2>Mini PC: cómo elegir</h2>
<ul>
<li><b>Mini PC de empresa de segunda mano</b> (Lenovo Tiny, HP Mini, Dell Micro): baratos, silenciosos, de 1 litro y con piezas fáciles de encontrar. Lo más sensato para empezar con Proxmox o Docker.</li>
<li><b>Mini PC con Intel N100/N150</b> (Beelink EQ, GMKtec G3): gastan muy poco, ideales para Home Assistant, Pi-hole o un NAS ligero.</li>
<li><b>Con 10 GbE</b> (Minisforum MS-01 o MS-A2): si quieres un clúster o almacenamiento rápido.</li>
</ul>
<p>Antes de comprar mira sus medidas en <a href="/equipos/">la tabla de equipos</a>.</p>
<h2>Switch</h2>
<p>Para un home lab conviene que sea gestionable para separar redes con VLAN. Un TP-Link TL-SG108E o un Netgear GS308E cubren lo básico; para 10 GbE, un MikroTik CRS305 con SFP+.</p>
<h2>Raíles</h2>
<p>Raíles en L con agujero cuadrado para tuerca enjaulada M6, de 2 mm de grosor. Busca «rack rail 14U square hole» o mira Penn Elcom o Hammond. Si no quieres imprimir la estructura, el DeskPi RackMate es un rack de 10″ metálico completo.</p>
<h2>Filamento y tornillería</h2>
<ul>
<li>PETG de una marca fiable para todo; ASA si el rack va cerca de una fuente de calor.</li>
<li>Insertos de latón M3, M4 y M5, tornillos M3×10, M4×10 y M6×12, y tuercas enjauladas M6.</li>
</ul>
<p class="btns"><a class="btn-l primary" href="/configurador/">Diseñar mi rack</a><a class="btn-l" href="/te-lo-monto/">Que me lo monten</a></p>
</div></div></article>`;
  return { path, html: page({ path, title, description, body, type: 'article', crumbs: [[path, 'Qué compro']], jsonld: [article(path, title, description, TODAY)] }) };
}

// ------------------------------------------------------------------ Te lo monto
const SERVICE_FAQ = [
  ['¿Qué necesito saber antes de pedirlo?', 'Qué equipos quieres meter (modelo o medidas), dónde va a ir el rack y si quieres ventiladores o patch panel. Con eso te paso un diseño en el configurador para que lo revises.'],
  ['¿Puedo darte mis propios equipos?', 'Sí. Me los mandas o los llevo, los monto en el rack y te lo devuelvo cableado.'],
  ['¿Y si luego cambio de equipo?', 'Cada balda y cada tapa es una pieza suelta. Te paso los STL para que puedas reimprimir solo lo que cambie.'],
];
export function service() {
  const path = '/te-lo-monto/';
  const title = 'Te monto tu home lab en un rack de 10″';
  const description = 'Encarga tu rack de home lab impreso en 3D: diseño a medida de tus equipos, impresión en PETG o ASA, montaje, cableado y ventilación.';
  const contact = SITE.contact
    ? `<a class="btn-l primary" href="${esc(contactHref())}">Escríbeme</a>`
    : `<a class="btn-l primary" href="${SITE.github}/issues/new?title=Quiero%20un%20rack%20montado" rel="noopener">Escríbeme en GitHub</a>`;
  const body = `
<section class="hero on-grad"><div class="wrap">
<div>%%CRUMBS%%
<div class="app-icon">${ICON_BIG}</div>
<h1>${title}</h1>
<p class="lead">Si no tienes impresora o no te apetece pasar el fin de semana con el soldador, te lo dejo hecho: diseñado para tus equipos, impreso, montado y con los cables en su sitio.</p>
<div class="btns"><a class="btn-l" href="#contacto">Pedir el mío</a><a class="btn-l" href="/configurador/">Diseñarlo antes yo</a></div></div>
</div></section>
<section class="section"><div class="wrap">
<h2>Qué incluye</h2>
<div class="grid g3" style="margin-top:22px">
<div class="card"><div class="ico">${ICON.rack}</div><h3>Diseño a medida</h3><p class="muted">Una balda para cada equipo, tapas con la ventilación que necesita y hueco para crecer.</p></div>
<div class="card"><div class="ico">${ICON.print}</div><h3>Impresión</h3><p class="muted">En PETG o ASA, con los ajustes de la guía y raíles metálicos o impresos.</p></div>
<div class="card"><div class="ico">${ICON.plug}</div><h3>Montaje y cableado</h3><p class="muted">Insertos, tornillería, patch panel, latiguillos cortos y ventiladores conectados.</p></div>
</div>
<h2 style="margin-top:56px">Cómo funciona</h2>
<ol class="steps" style="margin-top:22px">
<li><h3>Me cuentas</h3><p class="muted">Qué equipos tienes o quieres comprar y dónde va el rack.</p></li>
<li><h3>Te paso el diseño</h3><p class="muted">Lo ves en 3D en el configurador y lo ajustamos juntos.</p></li>
<li><h3>Lo imprimo y monto</h3><p class="muted">Con tus equipos dentro, si quieres.</p></li>
<li><h3>Te lo entrego</h3><p class="muted">Listo para enchufar, con los STL para reimprimir piezas.</p></li>
</ol>
</div></section>
<section class="section alt" id="contacto"><div class="wrap" style="max-width:860px">
<h2>Pide el tuyo</h2>
<p class="lead">Cuéntame qué equipos tienes y te digo cómo quedaría. Si ya lo has diseñado, adjunta el archivo <code>configuracion.json</code> del ZIP.</p>
<p class="btns">${contact}</p>
<h2 style="margin-top:48px">Preguntas frecuentes</h2>
${faqHtml(SERVICE_FAQ)}
</div></section>`;
  return { path, html: page({ path, title, description, body, crumbs: [[path, 'Te lo monto']],
    jsonld: [{ '@context': 'https://schema.org', '@type': 'Service', name: title, serviceType: 'Montaje de rack para home lab', areaServed: 'ES', provider: { '@type': 'Person', name: SITE.author, url: SITE.url + '/' }, url: abs(path), description }, faqLd(SERVICE_FAQ)] }) };
}

export function notFound() {
  const body = `<section class="article"><div class="wrap" style="text-align:center;padding:60px 0">
<span class="eyebrow">Error 404</span><h1>Esta U está vacía</h1><p class="lead" style="margin-inline:auto">La página que buscas no existe o ha cambiado de sitio.</p>
<p class="btns" style="justify-content:center"><a class="btn-l primary" href="/">Ir al inicio</a><a class="btn-l" href="/configurador/">Abrir el configurador</a></p></div></section>`;
  return { path: '/404.html', html: page({ path: '/404.html', title: 'Página no encontrada', description: 'Página no encontrada.', body, noindex: true }) };
}

// Bloque de texto indexable bajo el configurador
export const CONFIG_INFO = `
<section class="app-info"><div class="wrap">
<h2>Cómo usar el configurador de rack</h2>
<ol class="steps" style="margin-top:20px">
<li><h3>Rack</h3><p class="muted">Elige 10″ o 19″, la altura en U y el fondo. Raíles metálicos o impresos.</p></li>
<li><h3>Baldas</h3><p class="muted">Añade una balda y escoge tu equipo en la lista: ${DEVICES.length} modelos con medidas reales.</p></li>
<li><h3>Tapas</h3><p class="muted">Pulsa «Diseñar» o haz doble clic en una tapa del 3D para poner ventiladores, rejillas, keystones o tu DXF.</p></li>
<li><h3>Descarga</h3><p class="muted">Elige tu impresora y descarga el ZIP con todos los STL y la tornillería.</p></li>
</ol>
<p class="muted" style="margin-top:24px">Todo se calcula en tu navegador con <a href="https://github.com/elalish/manifold" rel="noopener">Manifold</a> y <a href="https://threejs.org/" rel="noopener">three.js</a>; tu diseño se guarda en este navegador. ${isHidden('/guia/') ? '¿Buscas un equipo concreto? Mira' : '¿Dudas con la impresión o el montaje? Lee la <a href="/guia/rack-10-pulgadas-impreso-3d/">guía paso a paso</a> o mira'} <a href="/equipos/">las medidas de los equipos</a>.</p>
</div></section>`;

export const CONFIG_META = {
  title: 'Configurador de rack de 10″ y 19″ para imprimir en 3D (STL gratis)',
  description: `Diseña online un rack de 10 o 19 pulgadas para tu home lab: ${DEVICES.length} equipos con medidas reales, tapas con ventiladores, patch panel y pasacables. Descarga los STL partidos para tu impresora.`,
  jsonld: [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Configurador de rack para home lab', url: abs('/configurador/'), applicationCategory: 'DesignApplication', operatingSystem: 'Cualquiera (navegador)', inLanguage: 'es', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: ORG }],
};
