// ============================================================
//  Plantillas HTML del sitio. Todo el HTML se genera aquí.
// ============================================================
import { SITE, ADS_ENABLED } from '../site.config.mjs';
import { ICONS, icon, logoMark } from './icons.mjs';

let ROOT = './';
let ASSETS = { css: '', js: '', diet: '' };

export function setRoot(depth) { ROOT = depth ? '../' : './'; }
export function setAssets(a) { ASSETS = a; }
export { ROOT as currentRoot };

/* ---------------- Utilidades ---------------- */
export function esc(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
export function absUrl(path = '/') {
  return SITE.url.replace(/\/$/, '') + (path.startsWith('/') ? path : '/' + path);
}
export function stripHtml(html = '') {
  return html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
}
export function wordCount(html) { return stripHtml(html).split(/\s+/).filter(Boolean).length; }
export function readingMinutes(html) { return Math.max(1, Math.ceil(wordCount(html) / 200)); }
export function slugify(text) {
  return stripHtml(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
export function fmtDate(iso, style = 'long') {
  const d = new Date(iso + 'T12:00:00Z');
  const opts = style === 'short'
    ? { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }
    : { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' };
  try { return new Intl.DateTimeFormat('es-ES', opts).format(d).replace('.', ''); }
  catch (e) { return iso; }
}
export function jsonLd(obj) {
  const data = Array.isArray(obj) ? obj : [obj];
  return data.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
}
// Convierte enlaces internos absolutos ("/articulos/x.html") en relativos para que
// el sitio funcione también abierto desde file:// o en un subdirectorio.
export function rewriteLinks(html) {
  return html
    .replace(/href="\/(?!\/)/g, `href="${ROOT}`)
    .replace(/src="\/(?!\/)/g, `src="${ROOT}`);
}
export function processHeadings(html) {
  const toc = [];
  const out = html.replace(/<h2(?:\s+id="([^"]+)")?\s*>([\s\S]*?)<\/h2>/g, (m, id, inner) => {
    const text = stripHtml(inner);
    const hid = id || slugify(text);
    toc.push({ id: hid, text });
    return `<h2 id="${hid}">${inner}</h2>`;
  });
  return { html: out, toc };
}

/* ---------------- Anuncios ---------------- */
export function adSlot(position) {
  if (ADS_ENABLED) {
    const slot = SITE.adsense.slots[position];
    if (!slot) return '';
    return `<aside class="ad-slot" aria-label="Publicidad">
  <span class="ad-label">Publicidad</span>
  <ins class="adsbygoogle" style="display:block" data-ad-client="${esc(SITE.adsense.client)}" data-ad-slot="${esc(slot)}" data-ad-format="auto" data-full-width-responsive="true"></ins>
</aside>`;
  }
  return `<aside class="ad-slot" aria-label="Espacio publicitario">
  <span class="ad-label">Publicidad</span>
  <div class="ad-placeholder">Espacio reservado para publicidad<small>Google AdSense</small></div>
</aside>`;
}

/* ---------------- Navegación ---------------- */
const NAV = [
  { key: 'inicio', label: 'Inicio', href: 'index.html' },
  { key: 'disciplinas', label: 'Disciplinas', href: 'disciplinas.html' },
  { key: 'entrenamiento', label: 'Entrenamiento', href: 'categoria/entrenamiento.html' },
  { key: 'nutricion', label: 'Nutrición', href: 'categoria/nutricion.html' },
  { key: 'perdida-de-peso', label: 'Pérdida de peso', href: 'categoria/perdida-de-peso.html' },
  { key: 'bienestar', label: 'Bienestar', href: 'categoria/bienestar.html' },
];

function header(activeNav) {
  const items = NAV.map((n) =>
    `<li><a href="${ROOT}${n.href}"${activeNav === n.key ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('');
  return `<header class="site-header">
  <div class="read-progress" aria-hidden="true"><span data-read-progress></span></div>
  <div class="container header-inner">
    <a class="brand" href="${ROOT}index.html" aria-label="${esc(SITE.name)} — Inicio">
      ${logoMark(38)}
      <span>${esc(SITE.name)}<small>Salud · Nutrición · Fitness</small></span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Abrir menú de navegación">
      <span></span><span></span><span></span>
    </button>
    <nav aria-label="Navegación principal">
      <ul class="nav-links" id="nav-links">
        ${items}
        <li class="nav-cta"><a href="${ROOT}index.html#herramientas"${activeNav === 'tools' ? ' aria-current="page"' : ''}>Calculadoras</a></li>
      </ul>
    </nav>
  </div>
</header>`;
}

function footer(ctx) {
  const cats = ctx.categories.map((c) => `<li><a href="${ROOT}categoria/${c.slug}.html">${esc(c.name)}</a></li>`).join('');
  const discs = (ctx.disciplines || []).map((d) => `<li><a href="${ROOT}disciplinas/${d.slug}.html">${esc(d.name)}</a></li>`).join('');
  const tools = ctx.tools.map((t) => `<li><a href="${ROOT}herramientas/${t.slug}.html">${esc(t.name)}</a></li>`).join('');
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div>
        <a class="footer-brand" href="${ROOT}index.html">${logoMark(34)}<span>${esc(SITE.name)}<small>Salud · Nutrición · Fitness</small></span></a>
        <p>${esc(SITE.description)}</p>
      </div>
      <nav class="footer-col" aria-label="Categorías">
        <h2>Categorías</h2>
        <ul>${cats}</ul>
      </nav>
      ${discs ? `<nav class="footer-col" aria-label="Disciplinas">
        <h2>Disciplinas</h2>
        <ul>
          <li><a href="${ROOT}disciplinas.html">Todas las disciplinas</a></li>
          ${discs}
        </ul>
      </nav>` : ''}
      <nav class="footer-col" aria-label="Herramientas">
        <h2>Calculadoras</h2>
        <ul>${tools}</ul>
      </nav>
      <nav class="footer-col" aria-label="Información del sitio">
        <h2>${esc(SITE.name)}</h2>
        <ul>
          <li><a href="${ROOT}articulos.html">Todos los artículos</a></li>
          <li><a href="${ROOT}sobre-nosotros.html">Sobre nosotros</a></li>
          <li><a href="${ROOT}politica-editorial.html">Política editorial</a></li>
          <li><a href="${ROOT}contacto.html">Contacto</a></li>
        </ul>
      </nav>
    </div>
    <p class="footer-disclaimer"><strong>Aviso médico:</strong> los contenidos de ${esc(SITE.name)} tienen finalidad informativa y educativa y no sustituyen el diagnóstico, tratamiento o consejo de un profesional sanitario. Antes de iniciar una dieta, un suplemento o un programa de ejercicio, consulta con tu médico o dietista-nutricionista. Si tienes una urgencia médica, acude a los servicios de emergencia.</p>
    <div class="footer-bottom">
      <p>© <span data-year>${new Date().getFullYear()}</span> ${esc(SITE.name)}. Todos los derechos reservados.</p>
      <p>
        <a href="${ROOT}aviso-legal.html">Aviso legal</a> ·
        <a href="${ROOT}politica-de-privacidad.html">Privacidad</a> ·
        <a href="${ROOT}politica-de-cookies.html">Cookies</a> ·
        <a href="${ROOT}terminos-de-uso.html">Términos</a> ·
        <button type="button" data-cookie-settings>Preferencias de cookies</button>
      </p>
    </div>
  </div>
</footer>`;
}

function cookieBanner() {
  return `<div class="cookie-banner" id="cookie-banner" role="dialog" aria-label="Preferencias de cookies">
  <p><strong>Cookies y privacidad.</strong> Usamos cookies propias y de terceros (Google) para analizar el tráfico y mostrar anuncios. Puedes aceptarlas o rechazarlas; si las rechazas solo se usarán las imprescindibles. Más información en nuestra <a href="${ROOT}politica-de-cookies.html">política de cookies</a>.</p>
  <div class="cookie-actions">
    <button class="btn btn-ghost btn-sm" type="button" data-consent="reject">Rechazar</button>
    <button class="btn btn-primary btn-sm" type="button" data-consent="accept">Aceptar todas</button>
  </div>
</div>`;
}

/* ---------------- Layout principal ---------------- */
export function layout({
  title,
  fullTitle = '',
  description,
  path,
  depth = 0,
  body,
  activeNav = '',
  ctx,
  jsonld: jsonLdItems = [],
  ogType = 'website',
  ogImage = '/assets/img/og-default.png',
  noindex = false,
  published = '',
  modified = '',
  baseHref = '',
  extraScripts = '',
}) {
  setRoot(depth);
  // Con <base href="/"> los recursos relativos se resuelven desde la raíz del dominio.
  const brandSuffix = ` | ${SITE.name}`;
  const pageTitle = fullTitle || ((title + brandSuffix).length <= 65 ? title + brandSuffix : title);
  const canonical = absUrl(path === '/' ? '/' : path);
  const ogImageAbs = absUrl(ogImage);
  const adsConfig = JSON.stringify({ enabled: ADS_ENABLED, client: SITE.adsense.client, ga4: SITE.ga4 });

  const articleMeta = ogType === 'article'
    ? `\n  <meta property="article:published_time" content="${published}">\n  <meta property="article:modified_time" content="${modified || published}">\n  <meta property="article:section" content="Salud y fitness">`
    : '';

  return `<!DOCTYPE html>
<html lang="${SITE.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
${baseHref ? `  <base href="${baseHref}">\n` : ''}  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
  <link rel="canonical" href="${canonical}">
  <meta name="theme-color" content="${SITE.themeColor}">
  <meta name="author" content="${esc(SITE.author.name)}">
  <link rel="icon" href="${ROOT}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="${ROOT}assets/img/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="${ROOT}assets/img/apple-touch-icon.png">
  <link rel="manifest" href="${ROOT}site.webmanifest">
  <link rel="stylesheet" href="${ROOT}assets/styles.css?v=${ASSETS.css}">

  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:locale" content="${SITE.locale}">
  <meta property="og:title" content="${esc(pageTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImageAbs}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(pageTitle)}">${articleMeta}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(pageTitle)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${ogImageAbs}">
${SITE.twitter ? `  <meta name="twitter:site" content="${esc(SITE.twitter)}">\n` : ''}${jsonLdItems.length ? jsonLdItems.map((o) => '  ' + jsonLd(o)).join('\n') + '\n' : ''}
  <!-- Consent Mode v2: todo denegado hasta que el usuario acepte -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });
    window.SA_ADS = ${adsConfig};
  </script>
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  ${header(activeNav)}
  <main id="contenido">
${body}
  </main>
  ${footer(ctx)}
  ${cookieBanner()}
  <script src="${ROOT}assets/app.js?v=${ASSETS.js}" defer></script>
${extraScripts}</body>
</html>
`;
}

/* ---------------- Migas de pan ---------------- */
export function breadcrumbsHtml(items) {
  const lis = items.map((it, i) => (i === items.length - 1
    ? `<li aria-current="page">${esc(it.name)}</li>`
    : `<li><a href="${ROOT}${it.href}">${esc(it.name)}</a></li>`)).join('');
  return `<nav class="breadcrumbs" aria-label="Migas de pan"><ol>${lis}</ol></nav>`;
}
export function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      ...(it.href ? { item: absUrl(it.href === 'index.html' ? '/' : '/' + it.href) } : {}),
    })),
  };
}

/* ---------------- Componentes reutilizables ---------------- */
export function articleCard(a, headingLevel = 3) {
  const cat = a.categoryObj;
  const h = `h${headingLevel}`;
  return `<article class="card">
  <a class="card-cover cat-${cat.slug}" href="${ROOT}articulos/${a.slug}.html" tabindex="-1" aria-hidden="true">
    <span class="cover-icon">${ICONS[a.icon] || ICONS[cat.icon]}</span>
    <span class="cover-word">${esc(cat.name)}</span>
  </a>
  <div class="card-body">
    <a class="chip" href="${ROOT}categoria/${cat.slug}.html">${esc(cat.name)}</a>
    <${h} class="card-title"><a href="${ROOT}articulos/${a.slug}.html">${esc(a.title)}</a></${h}>
    <p class="card-excerpt">${esc(a.excerpt)}</p>
    <div class="card-meta">
      <span>${a.readingMin} min de lectura</span>
      <span>Actualizado el ${fmtDate(a.updated, 'short')}</span>
    </div>
  </div>
</article>`;
}

export function featuredCard(a) {
  const cat = a.categoryObj;
  return `<article class="featured-card">
  <a class="card-cover cat-${cat.slug}" href="${ROOT}articulos/${a.slug}.html" tabindex="-1" aria-hidden="true">
    <span class="cover-icon">${ICONS[a.icon] || ICONS[cat.icon]}</span>
    <span class="cover-word">Destacado · ${esc(cat.name)}</span>
  </a>
  <div class="card-body">
    <a class="chip" href="${ROOT}categoria/${cat.slug}.html">${esc(cat.name)}</a>
    <h3 class="card-title"><a href="${ROOT}articulos/${a.slug}.html">${esc(a.title)}</a></h3>
    <p class="card-excerpt">${esc(a.excerpt)}</p>
    <div class="card-meta">
      <span>${a.readingMin} min de lectura</span>
      <span>Actualizado el ${fmtDate(a.updated, 'short')}</span>
    </div>
    <p style="margin:6px 0 0"><a class="btn btn-primary btn-sm" href="${ROOT}articulos/${a.slug}.html">Leer la guía completa ${icon('arrow-right')}</a></p>
  </div>
</article>`;
}

export function toolCard(t) {
  return `<a class="tool-card" href="${ROOT}herramientas/${t.slug}.html">
  <span class="tool-ico">${ICONS[t.icon]}</span>
  <strong>${esc(t.name)}</strong>
  <span>${esc(t.excerpt)}</span>
  <em>${esc(t.cta || 'Usar calculadora →')}</em>
</a>`;
}

export function faqBlock(faq, title = 'Preguntas frecuentes') {
  if (!faq || !faq.length) return '';
  return `<h2 id="preguntas-frecuentes">${title}</h2>
<div class="faq">${faq.map((f) => `<details><summary>${esc(f.q)}</summary><div class="faq-a"><p>${esc(f.a)}</p></div></details>`).join('')}</div>`;
}

export function faqLd(faq) {
  if (!faq || !faq.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function authorBox() {
  return `<div class="author-box">
  <div class="author-avatar" aria-hidden="true">SA</div>
  <div>
    <strong>${esc(SITE.author.name)}</strong>
    <span class="role">${esc(SITE.author.role)}</span>
    <p>${esc(SITE.author.bio)}</p>
  </div>
</div>`;
}

export function medicalDisclaimer() {
  return `<p class="disclaimer"><strong>Aviso médico:</strong> este contenido tiene fines informativos y educativos y no sustituye el consejo de un profesional sanitario. Consulta con tu médico o dietista-nutricionista antes de iniciar una dieta, un programa de ejercicio o si tienes alguna condición de salud.</p>`;
}

export function ctaBand() {
  return `<section class="section section-tight">
  <div class="container">
    <div class="cta-band">
      <h2>Contenido claro, con fuentes y sin promesas milagro</h2>
      <p>En ${esc(SITE.name)} explicamos salud, nutrición y entrenamiento con la evidencia científica por delante. Así elaboramos y revisamos cada guía.</p>
      <p><a class="btn btn-accent" href="${ROOT}sobre-nosotros.html">Conoce cómo trabajamos ${icon('arrow-right')}</a></p>
    </div>
  </div>
</section>`;
}

export function sidebarTools(currentSlug, ctx, slugs = null, title = 'Herramientas gratuitas') {
  const list = Array.isArray(slugs) ? slugs.map((s) => ctx.tools.find((t) => t.slug === s)).filter(Boolean) : ctx.tools;
  if (!list.length) return '';
  const links = list.map((t) => `<a href="${ROOT}herramientas/${t.slug}.html"${t.slug === currentSlug ? ' aria-current="page"' : ''}>${ICONS[t.icon]}<span>${esc(t.name)}</span></a>`).join('');
  return `<div class="side-card">
  <h3>${esc(title)}</h3>
  <div class="side-tools">${links}</div>
  <p class="side-note">Resultados orientativos, sin registro y sin coste.</p>
</div>`;
}

function demoteHeadings(html) {
  // Dentro de una pestaña de nivel, los h2 del contenido pasan a h3 y los h3 a h4.
  return html
    .replace(/<h3(\s[^>]*)?>/g, '<h4$1>').replace(/<\/h3>/g, '</h4>')
    .replace(/<h2(\s[^>]*)?>/g, '<h3$1>').replace(/<\/h2>/g, '</h3>');
}

function levelsTocCard(d) {
  const levels = d.levels || [];
  if (!levels.length) return '';
  const items = levels.map((l) => `<li><a href="#nivel-${l.id}" data-level-link="${l.id}">${esc(l.name)}</a><span>${esc(l.frequency)} · ${esc(l.duration)}</span></li>`).join('');
  const faq = d.faq && d.faq.length ? '<li><a href="#preguntas-frecuentes">Preguntas frecuentes</a></li>' : '';
  return `<nav class="side-card" aria-label="Contenido de la disciplina">
  <h2>En esta disciplina</h2>
  <ul class="side-list">${items}${faq}</ul>
</nav>`;
}

function tocCard(toc, title = 'En este artículo') {
  if (!toc || toc.length < 2) return '';
  return `<nav class="side-card" aria-label="Contenido del artículo">
  <h2>${esc(title)}</h2>
  <ul class="side-list">${toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join('')}</ul>
</nav>`;
}

export function disciplineCard(d) {
  const levels = (d.levels || []).map((l) => l.name).join(' · ');
  return `<a class="tool-card" href="${ROOT}disciplinas/${d.slug}.html">
  <span class="tool-ico">${ICONS[d.icon] || ICONS.dumbbell}</span>
  <strong>${esc(d.name)}</strong>
  <span>${esc(d.short)}</span>
  <span class="disc-meta">${esc(levels)}</span>
  <em>Ver planes de entrenamiento →</em>
</a>`;
}

function relatedCardList(slugs, ctx, title = 'Sigue leyendo') {
  const items = slugs.map((s) => ctx.articlesBySlug.get(s)).filter(Boolean);
  if (!items.length) return '';
  return `<div class="side-card">
  <h3>${esc(title)}</h3>
  <ul class="side-list">${items.map((a) => `<li><a href="${ROOT}articulos/${a.slug}.html">${esc(a.title)}</a><span>${esc(a.categoryObj.name)} · ${a.readingMin} min</span></li>`).join('')}</ul>
</div>`;
}

/* ============================================================
   PÁGINAS
   ============================================================ */

/* ---------- Inicio ---------- */
export function homePage(ctx) {
  const featured = ctx.articles.find((a) => a.featured) || ctx.articles[0];
  const others = ctx.articles.filter((a) => a.slug !== featured.slug).slice(0, 6);
  const panelTools = ctx.tools.map((t, i) => `<li><a href="${ROOT}herramientas/${t.slug}.html">
      <span class="panel-ico">${ICONS[t.icon]}</span>
      <span class="panel-text"><strong>${esc(t.name)}</strong><span>${esc(t.excerpt.length > 62 ? t.excerpt.slice(0, 60).trim() + '…' : t.excerpt)}</span></span>
      <span class="arrow">${icon('arrow-right')}</span>
    </a></li>`).join('');

  const body = `
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <p class="eyebrow">Salud · Nutrición · Entrenamiento</p>
        <h1>Salud y entrenamiento <em>basados en evidencia</em></h1>
        <p class="hero-lead">Guías prácticas, calculadoras gratuitas y rutinas realistas para que entrenes, comas y descanses mejor. Sin dietas milagro ni promesas imposibles.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#destacados">Empieza a leer ${icon('arrow-right')}</a>
          <a class="btn btn-ghost" href="${ROOT}herramientas/calculadora-imc.html">Calcula tu IMC</a>
        </div>
        <ul class="hero-trust">
          <li>${icon('check')} Contenido con base científica</li>
          <li>${icon('check')} Herramientas gratuitas</li>
          <li>${icon('check')} Sin marcas ni patrocinios ocultos</li>
        </ul>
      </div>
      <aside class="hero-panel" aria-label="Herramientas gratuitas">
        <h2>Herramientas gratuitas</h2>
        <p>Herramientas gratuitas para conocerte mejor y empezar con números reales.</p>
        <ul class="panel-list">${panelTools}</ul>
      </aside>
    </div>
  </section>

  <section class="section section-tight" aria-labelledby="titulo-categorias">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 id="titulo-categorias">Explora por categoría</h2>
          <p>Cuatro áreas, un mismo objetivo: que sepas qué hacer y por qué.</p>
        </div>
      </div>
      <div class="grid grid-4">
        ${ctx.categories.map((c) => `<a class="cat-tile" href="${ROOT}categoria/${c.slug}.html">
          <span class="tile-ico cat-${c.slug}">${ICONS[c.icon]}</span>
          <span><strong>${esc(c.name)}</strong><span>${esc(c.short)}</span></span>
        </a>`).join('')}
      </div>
    </div>
  </section>

  ${(ctx.disciplines || []).length ? `<section class="section section-tight" id="disciplinas" aria-labelledby="titulo-disciplinas">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 id="titulo-disciplinas">Entrena por disciplina</h2>
          <p>Running, calistenia y gimnasio: tres niveles por disciplina (principiante, intermedio y avanzado) con un plan cerrado, semana a semana.</p>
        </div>
        <a class="section-link" href="${ROOT}disciplinas.html">Ver todas las disciplinas →</a>
      </div>
      <div class="grid grid-3">
        ${ctx.disciplines.map(disciplineCard).join('')}
      </div>
    </div>
  </section>` : ''}

  <section class="section" id="destacados" aria-labelledby="titulo-destacados">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 id="titulo-destacados">Guías destacadas</h2>
          <p>Empieza por aquí si quieres resultados desde la primera semana.</p>
        </div>
        <a class="section-link" href="${ROOT}articulos.html">Ver todos los artículos →</a>
      </div>
      <div style="margin-bottom:22px">${featuredCard(featured)}</div>
      <div class="grid grid-3">
        ${others.map((a) => articleCard(a, 3)).join('')}
      </div>
    </div>
  </section>

  <div class="container">${adSlot('top')}</div>

  <section class="section" id="herramientas" aria-labelledby="titulo-herramientas">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 id="titulo-herramientas">Calcula, entiende, actúa</h2>
          <p>Herramientas gratuitas y sin registro para poner números a tu salud.</p>
        </div>
      </div>
      <div class="grid grid-4">
        ${ctx.tools.map(toolCard).join('')}
      </div>
    </div>
  </section>

  <section class="section section-tight" aria-labelledby="titulo-ultimos">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 id="titulo-ultimos">Lo último en el blog</h2>
          <p>Artículos actualizados de forma regular, con fuentes y sentido común.</p>
        </div>
        <a class="section-link" href="${ROOT}articulos.html">Ir al blog →</a>
      </div>
      <div class="grid grid-3">
        ${[...ctx.articles].sort((a, b) => (a.published < b.published ? 1 : -1)).slice(0, 3).map((a) => articleCard(a, 3)).join('')}
      </div>
    </div>
  </section>

  ${ctaBand()}
  ${adSlot('bottom')}`;

  return { body, activeNav: 'inicio', path: '/', ogType: 'website' };
}

/* ---------- Blog (todos los artículos) ---------- */
export function blogPage(ctx) {
  const body = `
  <div class="container">${breadcrumbsHtml([{ name: 'Inicio', href: 'index.html' }, { name: 'Artículos' }])}</div>
  <header class="page-hero">
    <div class="container">
      <p class="eyebrow">Blog</p>
      <h1>Artículos de salud, nutrición y entrenamiento</h1>
      <p>Todas nuestras guías, ordenadas de la más reciente a la más antigua. Contenido original, práctico y con base científica.</p>
    </div>
  </header>
  <section class="section section-tight">
    <div class="container">
      <div class="grid grid-3">
        ${[...ctx.articles].sort((a, b) => (a.published < b.published ? 1 : -1)).map((a) => articleCard(a, 2)).join('')}
      </div>
    </div>
  </section>
  <div class="container">${adSlot('bottom')}</div>`;

  const ld = [
    breadcrumbLd([{ name: 'Inicio', href: 'index.html' }, { name: 'Artículos', href: 'articulos.html' }]),
    {
      '@context': 'https://schema.org', '@type': 'CollectionPage',
      name: 'Artículos de salud, nutrición y entrenamiento',
      description: 'Blog de SaludActiva con guías sobre entrenamiento, nutrición, pérdida de peso y bienestar.',
      url: absUrl('/articulos.html'), inLanguage: 'es-ES',
      isPartOf: { '@type': 'WebSite', name: SITE.name, url: absUrl('/') },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: ctx.articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl('/articulos/' + a.slug + '.html'), name: a.title })),
      },
    },
  ];
  return {
    body, activeNav: '', path: '/articulos.html', jsonld: ld,
    title: 'Artículos de salud, nutrición y entrenamiento',
    description: 'Todos los artículos de SaludActiva: guías de entrenamiento, nutrición, pérdida de peso y bienestar basadas en evidencia científica.',
  };
}

/* ---------- Categoría ---------- */
export function categoryPage(cat, ctx) {
  const list = ctx.articles.filter((a) => a.category === cat.slug).sort((a, b) => (a.published < b.published ? 1 : -1));
  const crumbs = [{ name: 'Inicio', href: 'index.html' }, { name: cat.name }];
  const body = `
  <div class="container">${breadcrumbsHtml(crumbs)}</div>
  <header class="page-hero">
    <div class="container">
      <p class="eyebrow">Categoría</p>
      <h1>${esc(cat.name)}</h1>
      <p>${esc(cat.description)}</p>
    </div>
  </header>
  <section class="section section-tight">
    <div class="container">
      ${list.length ? `<div class="grid grid-3">${list.map((a) => articleCard(a, 2)).join('')}</div>` : '<p>Todavía no hay artículos en esta categoría.</p>'}
    </div>
  </section>
  <div class="container">${adSlot('bottom')}</div>`;

  const ld = [
    breadcrumbLd([{ name: 'Inicio', href: 'index.html' }, { name: cat.name, href: `categoria/${cat.slug}.html` }]),
    {
      '@context': 'https://schema.org', '@type': 'CollectionPage',
      name: `${cat.name} — ${SITE.name}`, description: cat.description,
      url: absUrl(`/categoria/${cat.slug}.html`), inLanguage: 'es-ES',
      isPartOf: { '@type': 'WebSite', name: SITE.name, url: absUrl('/') },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: list.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl('/articulos/' + a.slug + '.html'), name: a.title })),
      },
    },
  ];
  return { body, activeNav: cat.slug, path: `/categoria/${cat.slug}.html`, jsonld: ld, title: `${cat.name}: guías y artículos`, description: cat.seoDescription || cat.description };
}

/* ---------- Artículo ---------- */
export function articlePage(a, ctx) {
  const cat = a.categoryObj;
  // La entradilla ya se muestra en la cabecera del artículo: la quitamos del cuerpo.
  let content = a.content.replace(/^\s*<p class="article-lead">[\s\S]*?<\/p>\s*/, '');
  let inArticleAd = adSlot('inArticle');
  if (content.includes('<!--AD-->')) {
    content = content.replace('<!--AD-->', inArticleAd);
  } else if (inArticleAd) {
    content += '\n' + inArticleAd;
  }
  content = rewriteLinks(content);
  const { html: contentWithIds, toc } = processHeadings(content);

  const crumbs = [{ name: 'Inicio', href: 'index.html' }, { name: cat.name, href: `categoria/${cat.slug}.html` }, { name: a.title }];

  const related = a.related.map((s) => ctx.articlesBySlug.get(s)).filter(Boolean);
  const relatedHtml = related.length ? `<section class="related" aria-labelledby="titulo-relacionados">
    <div class="section-head"><div><h2 id="titulo-relacionados">También te puede interesar</h2></div></div>
    <div class="grid grid-3">${related.map((r) => articleCard(r, 3)).join('')}</div>
  </section>` : '';

  const body = `
  <div class="container">${breadcrumbsHtml(crumbs)}</div>
  <article>
    <header class="article-hero">
      <div class="container">
        <div class="article-hero-inner">
          <a class="chip" href="${ROOT}categoria/${cat.slug}.html">${esc(cat.name)}</a>
          <h1>${esc(a.title)}</h1>
          <p class="article-lead">${esc(a.excerpt)}</p>
          <div class="article-meta">
            <span>Publicado el ${fmtDate(a.published)}</span>
            <span class="dot" aria-hidden="true"></span>
            <span>Actualizado el ${fmtDate(a.updated)}</span>
            <span class="dot" aria-hidden="true"></span>
            <span>${a.readingMin} min de lectura</span>
            <span class="dot" aria-hidden="true"></span>
            <span>Por ${esc(SITE.author.name)}</span>
          </div>
        </div>
      </div>
    </header>
    <div class="container">
      <div class="article-layout">
        <div class="article-main">
          <div class="prose">
            ${contentWithIds}
            ${faqBlock(a.faq)}
          </div>
          ${authorBox()}
          ${medicalDisclaimer()}
        </div>
        <aside class="sidebar" aria-label="Barra lateral">
          ${tocCard(toc)}
          ${relatedCardList(a.related, ctx, 'Sigue leyendo')}
          ${sidebarTools('', ctx)}
        </aside>
      </div>
      ${relatedHtml}
    </div>
  </article>
  <div class="container">${adSlot('bottom')}</div>`;

  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: a.title,
      description: a.description,
      image: [absUrl(`/assets/img/og/${a.slug}.png`)],
      datePublished: `${a.published}T09:00:00+01:00`,
      dateModified: `${a.updated}T09:00:00+01:00`,
      author: { '@type': 'Organization', name: SITE.author.name, url: absUrl('/sobre-nosotros.html') },
      publisher: {
        '@type': 'Organization', name: SITE.name,
        logo: { '@type': 'ImageObject', url: absUrl('/assets/img/logo-512.png'), width: 512, height: 512 },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl(`/articulos/${a.slug}.html`) },
      articleSection: cat.name,
      inLanguage: 'es-ES',
      wordCount: wordCount(a.content),
      timeRequired: `PT${a.readingMin}M`,
      isPartOf: { '@type': 'Blog', name: `${SITE.name} Blog`, url: absUrl('/articulos.html') },
    },
    breadcrumbLd([{ name: 'Inicio', href: 'index.html' }, { name: cat.name, href: `categoria/${cat.slug}.html` }, { name: a.title, href: `articulos/${a.slug}.html` }]),
    faqLd(a.faq),
  ].filter(Boolean);

  return {
    body, activeNav: cat.slug, path: `/articulos/${a.slug}.html`, jsonld: ld,
    title: a.seoTitle, description: a.description, ogType: 'article',
    ogImage: `/assets/img/og/${a.slug}.png`,
    published: `${a.published}T09:00:00+01:00`, modified: `${a.updated}T09:00:00+01:00`,
  };
}

/* ---------- Disciplinas ---------- */
export function disciplinesPage(ctx) {
  const list = ctx.disciplines || [];
  const crumbs = [{ name: 'Inicio', href: 'index.html' }, { name: 'Disciplinas' }];
  const body = `
  <div class="container">${breadcrumbsHtml(crumbs)}</div>
  <header class="page-hero">
    <div class="container">
      <p class="eyebrow">Disciplinas</p>
      <h1>Entrena por disciplina</h1>
      <p>Planes de entrenamiento prácticos para running, calistenia y gimnasio, con tres niveles en cada disciplina: principiante, intermedio y avanzado. Elige tu disciplina y tu punto de partida, y empieza esta semana.</p>
    </div>
  </header>
  <section class="section section-tight">
    <div class="container">
      <div class="grid grid-3">
        ${list.map(disciplineCard).join('')}
      </div>
      <div class="prose disc-guide">
        <div class="keypoints">
          <strong class="title">¿Qué nivel elegir?</strong>
          <ul>
            <li><strong>Principiante:</strong> empiezas desde cero o vuelves tras un parón largo.</li>
            <li><strong>Intermedio:</strong> ya entrenas con regularidad y quieres más volumen y objetivos nuevos.</li>
            <li><strong>Avanzado:</strong> llevas más de un año entrenando con técnica consolidada y buscas rendimiento.</li>
          </ul>
          <p>Ante la duda, empieza por el nivel más suave: cada plan explica cuándo pasar al siguiente.</p>
        </div>
      </div>
    </div>
  </section>
  ${ctaBand()}
  <div class="container">${adSlot('bottom')}</div>`;
  const ld = [
    breadcrumbLd([{ name: 'Inicio', href: 'index.html' }, { name: 'Disciplinas', href: 'disciplinas.html' }]),
    {
      '@context': 'https://schema.org', '@type': 'CollectionPage',
      name: `Disciplinas de entrenamiento — ${SITE.name}`,
      description: 'Planes de entrenamiento por disciplina: running, calistenia y gimnasio para principiante, intermedio y avanzado, con tablas, progresión y consejos prácticos.',
      url: absUrl('/disciplinas.html'), inLanguage: 'es-ES',
      isPartOf: { '@type': 'WebSite', name: SITE.name, url: absUrl('/') },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: list.map((d, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl('/disciplinas/' + d.slug + '.html'), name: d.name })),
      },
    },
  ];
  return {
    body, activeNav: 'disciplinas', path: '/disciplinas.html', jsonld: ld,
    title: 'Disciplinas: running, calistenia y gimnasio',
    description: 'Planes de entrenamiento por disciplina: running, calistenia y gimnasio para principiante, intermedio y avanzado, con tablas, progresión y errores que evitar.',
  };
}

export function disciplinePage(d, ctx) {
  const levels = d.levels || [];
  const inArticleAd = adSlot('inArticle');
  const allContent = levels.map((l) => l.content || '').join('\n');
  const readMin = readingMinutes(allContent);
  const totalWords = wordCount(allContent);
  const crumbs = [{ name: 'Inicio', href: 'index.html' }, { name: 'Disciplinas', href: 'disciplinas.html' }, { name: d.name }];

  const factsFor = (l) => [['Nivel', l.name], ['Frecuencia', l.frequency], ['Duración', l.duration], ['Material', l.material]]
    .filter(([, v]) => v)
    .map(([k, v]) => `<div class="fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

  const tabs = levels.map((l, i) => `<a class="level-tab" id="tab-${l.id}" href="#nivel-${l.id}" role="tab" aria-controls="nivel-${l.id}" aria-selected="${i === 0 ? 'true' : 'false'}" data-level-tab="${l.id}">
      <span class="level-tab-step">Nivel ${i + 1}</span>
      <span class="level-tab-name">${esc(l.name)}</span>
      <span class="level-tab-desc">${esc(l.tagline)}</span>
    </a>`).join('');

  const panels = levels.map((l, i) => {
    // La entradilla ya se muestra en la cabecera: la quitamos del cuerpo.
    let content = (l.content || '').replace(/^\s*<p class="article-lead">[\s\S]*?<\/p>\s*/, '');
    if (content.includes('<!--AD-->')) content = content.replace('<!--AD-->', inArticleAd);
    else if (inArticleAd) content += '\n' + inArticleAd;
    content = demoteHeadings(rewriteLinks(content));
    return `<section class="level-panel" id="nivel-${l.id}" role="tabpanel" aria-labelledby="tab-${l.id}" data-level-panel="${l.id}" tabindex="0">
    <header class="level-head">
      <p class="eyebrow">Nivel ${i + 1} de ${levels.length}</p>
      <h2>${esc(l.name)}</h2>
      <p class="level-tagline">${esc(l.tagline)}</p>
    </header>
    <dl class="facts" aria-label="Datos rápidos del plan de ${esc(l.name.toLowerCase())}">${factsFor(l)}</dl>
    <div class="prose">${content}</div>
  </section>`;
  }).join('\n');

  const related = (d.related || []).map((s) => ctx.articlesBySlug.get(s)).filter(Boolean);
  const relatedHtml = related.length ? `<section class="related" aria-labelledby="titulo-relacionados">
    <div class="section-head"><div><h2 id="titulo-relacionados">También te puede interesar</h2></div></div>
    <div class="grid grid-3">${related.map((r) => articleCard(r, 3)).join('')}</div>
  </section>` : '';
  const others = (ctx.disciplines || []).filter((x) => x.slug !== d.slug);
  const otherCard = others.length ? `<div class="side-card">
  <h3>Otras disciplinas</h3>
  <ul class="side-list">${others.map((x) => `<li><a href="${ROOT}disciplinas/${x.slug}.html">${esc(x.name)}</a><span>${esc((x.levels || []).map((l) => l.name).join(' · '))}</span></li>`).join('')}</ul>
</div>` : '';

  const body = `
  <div class="container">${breadcrumbsHtml(crumbs)}</div>
  <article>
    <header class="article-hero">
      <div class="container">
        <div class="article-hero-inner">
          <a class="chip" href="${ROOT}disciplinas.html">Disciplinas</a>
          <h1>${esc(d.title)}</h1>
          <p class="article-lead">${esc(d.excerpt)}</p>
          <div class="article-meta">
            <span>Actualizado el ${fmtDate(d.updated)}</span>
            <span class="dot" aria-hidden="true"></span>
            <span>${readMin} min de lectura</span>
            <span class="dot" aria-hidden="true"></span>
            <span>${levels.length} niveles</span>
            <span class="dot" aria-hidden="true"></span>
            <span>Por ${esc(SITE.author.name)}</span>
          </div>
        </div>
      </div>
    </header>
    <div class="container">
      <div class="article-layout">
        <div class="article-main">
          <div class="level-tabs" data-level-tabs>
            <div class="level-tabs-head">
              <h2 class="level-tabs-title" id="titulo-niveles">Elige tu nivel</h2>
              <p class="level-tabs-note">Tres planes según tu punto de partida. Cambia de pestaña cuando quieras.</p>
            </div>
            <div class="level-tablist" role="tablist" aria-labelledby="titulo-niveles">${tabs}</div>
          </div>
          ${panels}
          ${d.faq && d.faq.length ? `<div class="prose level-faq">${faqBlock(d.faq)}</div>` : ''}
          ${authorBox()}
          ${medicalDisclaimer()}
        </div>
        <aside class="sidebar" aria-label="Barra lateral">
          ${levelsTocCard(d)}
          ${sidebarTools('', ctx, d.tools, 'Calculadoras útiles')}
          ${relatedCardList(d.related, ctx, 'Guías relacionadas')}
          ${otherCard}
        </aside>
      </div>
      ${relatedHtml}
    </div>
  </article>
  <div class="container">${adSlot('bottom')}</div>`;

  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: d.title,
      description: d.description,
      image: [absUrl('/assets/img/og-default.png')],
      datePublished: `${d.updated}T09:00:00+01:00`,
      dateModified: `${d.updated}T09:00:00+01:00`,
      author: { '@type': 'Organization', name: SITE.author.name, url: absUrl('/sobre-nosotros.html') },
      publisher: {
        '@type': 'Organization', name: SITE.name,
        logo: { '@type': 'ImageObject', url: absUrl('/assets/img/logo-512.png'), width: 512, height: 512 },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl(`/disciplinas/${d.slug}.html`) },
      articleSection: 'Disciplinas',
      inLanguage: 'es-ES',
      wordCount: totalWords,
      timeRequired: `PT${readMin}M`,
      isPartOf: { '@type': 'WebSite', name: SITE.name, url: absUrl('/') },
    },
    breadcrumbLd([{ name: 'Inicio', href: 'index.html' }, { name: 'Disciplinas', href: 'disciplinas.html' }, { name: d.name, href: `disciplinas/${d.slug}.html` }]),
    faqLd(d.faq),
  ].filter(Boolean);

  return {
    body, activeNav: 'disciplinas', path: `/disciplinas/${d.slug}.html`, jsonld: ld,
    title: d.seoTitle, description: d.description, ogType: 'article',
    published: `${d.updated}T09:00:00+01:00`, modified: `${d.updated}T09:00:00+01:00`,
  };
}

/* ---------- Herramienta / calculadora ---------- */
const TOOL_RELATED = {
  'calculadora-imc': ['deficit-calorico-como-calcularlo', 'como-empezar-a-entrenar-en-casa', 'rutina-full-body-principiantes'],
  'calculadora-calorias': ['deficit-calorico-como-calcularlo', 'cuanta-proteina-necesitas-al-dia', 'rutina-full-body-principiantes'],
  'calculadora-proteina': ['cuanta-proteina-necesitas-al-dia', 'deficit-calorico-como-calcularlo', 'como-empezar-a-entrenar-en-casa'],
  'calculadora-agua': ['hidratacion-cuando-entrenas', 'hiit-para-principiantes', 'cardio-o-pesas-primero'],
  'generador-dieta-personalizada': ['deficit-calorico-como-calcularlo', 'cuanta-proteina-necesitas-al-dia', 'hidratacion-cuando-entrenas'],
};

export function toolPage(t, ctx) {
  const content = rewriteLinks(t.content);
  const { html: contentWithIds, toc } = processHeadings(content);
  const crumbs = [{ name: 'Inicio', href: 'index.html' }, { name: t.name }];
  const related = TOOL_RELATED[t.slug] || [];

  const body = `
  <div class="container">${breadcrumbsHtml([{ name: 'Inicio', href: 'index.html' }, { name: 'Calculadoras', href: 'index.html#herramientas' }, { name: t.name }])}</div>
  <header class="tool-hero">
    <div class="container">
      <p class="eyebrow">${esc(t.eyebrow || 'Calculadora gratuita')}</p>
      <h1>${esc(t.title)}</h1>
      <p>${esc(t.excerpt)} Sin registro, sin coste y con el resultado al instante.</p>
    </div>
  </header>
  <div class="container">
    <div class="tool-layout">
      <div class="article-main">
        ${t.form}
        ${t.data ? `<script type="application/json" id="dieta-data">${JSON.stringify(t.data).replace(/</g, '\\u003c')}</script>` : ''}
        <div class="prose">
          ${contentWithIds}
          ${faqBlock(t.faq)}
        </div>
        ${authorBox()}
        <p class="disclaimer"><strong>Nota:</strong> los resultados de esta herramienta son estimaciones orientativas basadas en fórmulas poblacionales y no constituyen un diagnóstico ni un plan médico. Actualizado el ${fmtDate(t.updated)}.</p>
      </div>
      <aside class="sidebar" aria-label="Barra lateral">
        ${tocCard(toc)}
        ${sidebarTools(t.slug, ctx)}
        ${relatedCardList(related, ctx, 'Guías relacionadas')}
      </aside>
    </div>
  </div>
  <div class="container">${adSlot('bottom')}</div>`;

  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'WebApplication',
      name: t.name, url: absUrl(`/herramientas/${t.slug}.html`), description: t.description,
      applicationCategory: 'HealthApplication', operatingSystem: 'Any',
      browserRequirements: 'Requiere JavaScript',
      offers: { '@type': 'Offer', price: '0', priceCurrency: t.priceCurrency || 'EUR' },
      publisher: { '@type': 'Organization', name: SITE.name, url: absUrl('/') },
      dateModified: `${t.updated}T09:00:00+01:00`,
      inLanguage: t.lang || 'es-ES',
    },
    breadcrumbLd([{ name: 'Inicio', href: 'index.html' }, { name: 'Calculadoras', href: 'index.html#herramientas' }, { name: t.name, href: `herramientas/${t.slug}.html` }]),
    faqLd(t.faq),
  ].filter(Boolean);

  return {
    body, activeNav: 'tools', path: `/herramientas/${t.slug}.html`, jsonld: ld,
    title: t.seoTitle, description: t.description,
    extraScripts: t.script ? `<script type="module" src="${ROOT}assets/${t.script}.js?v=${ASSETS[t.script] || ''}"></script>` : '',
  };
}

/* ---------- Páginas de contenido (sobre nosotros, contacto, legales) ---------- */
export function contentPage(page, ctx) {
  const crumbs = [{ name: 'Inicio', href: 'index.html' }, { name: page.h1 }];
  let content = rewriteLinks(page.content);
  const { html: contentWithIds } = processHeadings(content);
  const body = `
  <div class="container">${breadcrumbsHtml(crumbs)}</div>
  <header class="page-hero">
    <div class="container">
      <p class="eyebrow">${esc(page.eyebrow || SITE.name)}</p>
      <h1>${esc(page.h1)}</h1>
      ${page.lead ? `<p>${esc(page.lead)}</p>` : ''}
    </div>
  </header>
  <div class="page-body">
    <div class="container">
      <div class="prose">
        <span class="legal-updated">Última actualización: ${fmtDate(page.updated || SITE.buildDate)}</span>
        ${contentWithIds}
      </div>
    </div>
  </div>
  ${page.showCta ? ctaBand() : ''}`;

  const ld = [
    breadcrumbLd([{ name: 'Inicio', href: 'index.html' }, { name: page.h1, href: page.slug + '.html' }]),
    {
      '@context': 'https://schema.org', '@type': page.schemaType || 'WebPage',
      name: page.h1, description: page.description, url: absUrl(`/${page.slug}.html`),
      inLanguage: 'es-ES', dateModified: `${page.updated || SITE.buildDate}T09:00:00+01:00`,
      isPartOf: { '@type': 'WebSite', name: SITE.name, url: absUrl('/') },
    },
  ];
  return {
    body, activeNav: page.slug === 'sobre-nosotros' ? '' : '', path: `/${page.slug}.html`, jsonld: ld,
    title: page.seoTitle || page.h1, description: page.description, ogType: 'website',
  };
}

/* ---------- Contacto ---------- */
export function contactPage(page, ctx) {
  const crumbs = [{ name: 'Inicio', href: 'index.html' }, { name: 'Contacto' }];
  const body = `
  <div class="container">${breadcrumbsHtml(crumbs)}</div>
  <header class="page-hero">
    <div class="container">
      <p class="eyebrow">Hablemos</p>
      <h1>Contacto</h1>
      <p>¿Tienes una duda, una sugerencia o una corrección sobre algún contenido? Escríbenos y te responderemos lo antes posible.</p>
    </div>
  </header>
  <div class="contact-grid container">
    <div class="contact-card">
      <h2>Envíanos un mensaje</h2>
      <form id="contact-form" data-email="${esc(SITE.email)}" novalidate>
        <div class="calc-grid cols-2">
          <div class="field">
            <label for="c-nombre">Tu nombre</label>
            <input id="c-nombre" name="nombre" type="text" autocomplete="name" placeholder="Ej.: Laura García" required>
          </div>
          <div class="field">
            <label for="c-correo">Tu correo electrónico</label>
            <input id="c-correo" name="correo" type="email" autocomplete="email" placeholder="nombre@correo.com" required>
          </div>
        </div>
        <div class="field" style="margin-top:16px">
          <label for="c-mensaje">Mensaje</label>
          <textarea id="c-mensaje" name="mensaje" rows="5" placeholder="Cuéntanos en qué podemos ayudarte." required></textarea>
        </div>
        <div class="calc-actions">
          <button class="btn btn-primary" type="submit">Preparar correo ${icon('mail')}</button>
        </div>
        <p class="form-status" id="form-status" role="status"></p>
        <p class="note" style="margin-top:12px">Al pulsar el botón se abrirá tu programa de correo con el mensaje listo para enviar a <strong>${esc(SITE.email)}</strong>. No almacenamos los datos del formulario en este sitio.</p>
      </form>
    </div>
    <aside class="contact-aside">
      <div class="contact-card">
        <h2 style="font-size:1.05rem">Datos de contacto</h2>
        <div class="contact-item">
          <span class="ico">${icon('mail')}</span>
          <div><strong>Correo electrónico</strong><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></div>
        </div>
        <div class="contact-item" style="margin-top:14px">
          <span class="ico">${icon('clock')}</span>
          <div><strong>Tiempo de respuesta</strong><span>Normalmente en 24–48 horas laborables.</span></div>
        </div>
      </div>
      <div class="contact-card">
        <h2 style="font-size:1.05rem">¿Sobre qué puedes escribirnos?</h2>
        <ul style="margin:0;padding-left:1.2em;color:var(--ink-soft);font-size:.95rem">
          <li>Sugerencias de temas o correcciones de contenidos.</li>
          <li>Colaboraciones, prensa o propuestas de patrocinio (siempre identificadas).</li>
          <li>Ejercicio de tus derechos de protección de datos.</li>
        </ul>
        <p class="note" style="margin-top:10px">No podemos ofrecer consultas médicas personalizadas ni diagnósticos por correo. Si tienes un problema de salud, acude a tu médico o profesional sanitario.</p>
      </div>
    </aside>
  </div>`;

  const ld = [
    breadcrumbLd([{ name: 'Inicio', href: 'index.html' }, { name: 'Contacto', href: 'contacto.html' }]),
    { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contacto — ' + SITE.name, url: absUrl('/contacto.html'), inLanguage: 'es-ES' },
  ];
  return {
    body, activeNav: '', path: '/contacto.html', jsonld: ld,
    title: 'Contacto', description: 'Ponte en contacto con el equipo de SaludActiva para resolver dudas, enviar sugerencias, avisar de correcciones o proponer colaboraciones.',
  };
}

/* ---------- 404 ---------- */
export function notFoundPage(ctx) {
  const body = `
  <section class="error-page">
    <div class="container">
      <div class="error-code">404</div>
      <h1>Esta página no existe (o la hemos movido)</h1>
      <p>Lo sentimos. Revisa la dirección o vuelve al inicio para seguir leyendo sobre salud, nutrición y entrenamiento.</p>
      <p style="margin-top:22px">
        <a class="btn btn-primary" href="${ROOT}index.html">Volver al inicio</a>
        <a class="btn btn-ghost" href="${ROOT}articulos.html">Ver artículos</a>
      </p>
    </div>
  </section>
  <section class="section section-tight">
    <div class="container">
      <div class="section-head"><div><h2>Quizá te interese</h2></div></div>
      <div class="grid grid-3">${ctx.articles.slice(0, 3).map((a) => articleCard(a, 3)).join('')}</div>
    </div>
  </section>`;
  return { body, activeNav: '', path: '/404.html', title: 'Página no encontrada', description: 'La página que buscas no existe. Vuelve al inicio de SaludActiva para encontrar guías de salud, nutrición y entrenamiento.', noindex: true };
}
