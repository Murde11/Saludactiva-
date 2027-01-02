#!/usr/bin/env node
// ============================================================
//  Generador estático de SaludActiva
//  Uso:  node build.mjs   →  genera la carpeta dist/
// ============================================================
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { SITE, ADS_ENABLED } from './site.config.mjs';
import * as T from './src/templates.mjs';
import { CATEGORIES } from './content/categories.mjs';
import { TOOLS } from './content/tools.mjs';
import { DIET_TOOL } from './content/diet.mjs';
import { DISCIPLINES } from './content/disciplines.mjs';
import { PAGES, CONTACT_PAGE } from './content/legal.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, 'dist');
const warnings = [];

/* ---------------- 1. Cargar contenido ---------------- */
const catBySlug = new Map(CATEGORIES.map((c) => [c.slug, c]));
const articleFiles = fs.readdirSync(path.join(__dirname, 'content', 'articles')).filter((f) => f.endsWith('.mjs')).sort();
const articles = [];
for (const file of articleFiles) {
  const mod = await import(pathToFileURL(path.join(__dirname, 'content', 'articles', file)).href);
  const a = mod.default;
  if (!a || !a.slug) { warnings.push(`Artículo sin slug en ${file}`); continue; }
  const categoryObj = catBySlug.get(a.category);
  if (!categoryObj) { warnings.push(`Artículo "${a.slug}": categoría desconocida "${a.category}"`); continue; }
  articles.push({
    ...a,
    categoryObj,
    words: T.wordCount(a.content),
    readingMin: T.readingMinutes(a.content),
  });
}
const articlesBySlug = new Map(articles.map((a) => [a.slug, a]));
for (const a of articles) {
  a.related = (a.related || []).filter((s) => {
    if (!articlesBySlug.has(s)) { warnings.push(`Artículo "${a.slug}": related inexistente "${s}"`); return false; }
    return true;
  });
  for (const k of ['title', 'seoTitle', 'description', 'excerpt', 'published', 'updated']) {
    if (!a[k]) warnings.push(`Artículo "${a.slug}": falta el campo "${k}"`);
  }
}
const tools = [...TOOLS, DIET_TOOL];
const toolsBySlug = new Map(tools.map((t) => [t.slug, t]));
for (const d of DISCIPLINES) {
  for (const k of ['slug', 'name', 'icon', 'short', 'title', 'seoTitle', 'description', 'excerpt', 'updated']) {
    if (!d[k]) warnings.push(`Disciplina "${d.slug || '?'}": falta el campo "${k}"`);
  }
  if (!Array.isArray(d.levels) || !d.levels.length) {
    warnings.push(`Disciplina "${d.slug || '?'}": falta al menos un nivel en "levels"`);
  } else {
    const seen = new Set();
    for (const l of d.levels) {
      for (const k of ['id', 'name', 'tagline', 'frequency', 'duration', 'material', 'content']) {
        if (!l[k]) warnings.push(`Disciplina "${d.slug || '?'}": nivel "${l.id || '?'}" sin el campo "${k}"`);
      }
      if (l.id && seen.has(l.id)) warnings.push(`Disciplina "${d.slug || '?'}": nivel duplicado "${l.id}"`);
      if (l.id) seen.add(l.id);
    }
  }
  d.related = (d.related || []).filter((s) => {
    if (!articlesBySlug.has(s)) { warnings.push(`Disciplina "${d.slug}": related inexistente "${s}"`); return false; }
    return true;
  });
  d.tools = (d.tools || []).filter((s) => {
    if (!toolsBySlug.has(s)) { warnings.push(`Disciplina "${d.slug}": tool inexistente "${s}"`); return false; }
    return true;
  });
}
const ctx = { articles, articlesBySlug, tools, categories: CATEGORIES, disciplines: DISCIPLINES };

/* ---------------- 2. Preparar dist y assets ---------------- */
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
const written = [];
function write(rel, content) {
  const fp = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(fp), { recursive: true });
  fs.writeFileSync(fp, content);
  written.push(rel);
}
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else { fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(s, d); }
  }
}
copyDir(path.join(__dirname, 'public'), DIST);

const cssBuf = fs.readFileSync(path.join(__dirname, 'src', 'styles.css'));
const jsBuf = fs.readFileSync(path.join(__dirname, 'src', 'app.js'));
const dietJsBuf = fs.readFileSync(path.join(__dirname, 'src', 'diet.js'));
const dietCalcBuf = fs.readFileSync(path.join(__dirname, 'src', 'diet-calc.mjs'));
write('assets/styles.css', cssBuf);
write('assets/app.js', jsBuf);
write('assets/diet.js', dietJsBuf);
write('assets/diet-calc.js', dietCalcBuf);
const hash = (b) => crypto.createHash('md5').update(b).digest('hex').slice(0, 8);
T.setAssets({ css: hash(cssBuf), js: hash(jsBuf), diet: hash(Buffer.concat([dietJsBuf, dietCalcBuf])) });

/* ---------------- 3. Datos estructurados globales ---------------- */
const orgLd = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': T.absUrl('/#organization'),
  name: SITE.name, url: T.absUrl('/'), logo: { '@type': 'ImageObject', url: T.absUrl('/assets/img/logo-512.png'), width: 512, height: 512 },
  email: SITE.email, description: SITE.description, foundingDate: SITE.founded,
};
if (SITE.twitter) orgLd.sameAs = [`https://twitter.com/${SITE.twitter.replace('@', '')}`];
const siteLd = {
  '@context': 'https://schema.org', '@type': 'WebSite', '@id': T.absUrl('/#website'),
  name: SITE.name, url: T.absUrl('/'), description: SITE.description, inLanguage: 'es-ES',
  publisher: { '@id': T.absUrl('/#organization') },
};

/* ---------------- 4. Renderizar páginas ---------------- */
const origin = SITE.url.replace(/\/$/, '');
const pagesIndex = []; // { path, lastmod, changefreq, priority }

function emit(relFile, depth, page, extra = {}) {
  T.setRoot(depth);
  const html = T.layout({ ...page, ...extra, depth, ctx });
  write(relFile, html);
  const route = '/' + relFile.replace(/index\.html$/, '');
  return route;
}

// Inicio
T.setRoot(0);
{
  const p = T.homePage(ctx);
  emit('index.html', 0, p, {
    fullTitle: `${SITE.name} | Salud, nutrición y entrenamiento con evidencia`,
    description: SITE.description, jsonld: [orgLd, siteLd], ogImage: '/assets/img/og-default.png',
  });
  pagesIndex.push({ path: '/', lastmod: SITE.buildDate, changefreq: 'weekly', priority: '1.0' });
}

// Blog
T.setRoot(0);
{
  const p = T.blogPage(ctx);
  emit('articulos.html', 0, p);
  pagesIndex.push({ path: '/articulos.html', lastmod: SITE.buildDate, changefreq: 'weekly', priority: '0.8' });
}

// Categorías
for (const cat of CATEGORIES) {
  {
    T.setRoot(1);
    const p = T.categoryPage(cat, ctx);
    write(`categoria/${cat.slug}.html`, T.layout({ ...p, depth: 1, ctx }));
    pagesIndex.push({ path: `/categoria/${cat.slug}.html`, lastmod: SITE.buildDate, changefreq: 'weekly', priority: '0.8' });
  }
}

// Artículos
for (const a of articles) {
  T.setRoot(1);
  const p = T.articlePage(a, ctx);
  T.setRoot(1);
  write(`articulos/${a.slug}.html`, T.layout({ ...p, depth: 1, ctx }));
  pagesIndex.push({ path: `/articulos/${a.slug}.html`, lastmod: a.updated, changefreq: 'monthly', priority: '0.8' });
}

// Herramientas
for (const t of tools) {
  T.setRoot(1);
  const p = T.toolPage(t, ctx);
  T.setRoot(1);
  write(`herramientas/${t.slug}.html`, T.layout({ ...p, depth: 1, ctx }));
  pagesIndex.push({ path: `/herramientas/${t.slug}.html`, lastmod: t.updated, changefreq: 'monthly', priority: '0.8' });
}

// Disciplinas
{
  T.setRoot(0);
  const p = T.disciplinesPage(ctx);
  emit('disciplinas.html', 0, p);
  pagesIndex.push({ path: '/disciplinas.html', lastmod: SITE.buildDate, changefreq: 'weekly', priority: '0.8' });
}
for (const d of DISCIPLINES) {
  T.setRoot(1);
  const p = T.disciplinePage(d, ctx);
  T.setRoot(1);
  write(`disciplinas/${d.slug}.html`, T.layout({ ...p, depth: 1, ctx }));
  pagesIndex.push({ path: `/disciplinas/${d.slug}.html`, lastmod: d.updated, changefreq: 'monthly', priority: '0.8' });
}
// Páginas institucionales y legales
const tokens = (s = '') => s.replace(/\{\{name\}\}/g, SITE.name).replace(/\{\{email\}\}/g, SITE.email).replace(/\{\{url\}\}/g, SITE.url);
for (const raw of PAGES) {
  const page = { ...raw, content: tokens(raw.content), lead: tokens(raw.lead), description: tokens(raw.description) };
  T.setRoot(0);
  const p = T.contentPage(page, ctx);
  write(`${page.slug}.html`, T.layout({ ...p, depth: 0, ctx }));
  const isLegal = ['aviso-legal', 'politica-de-privacidad', 'politica-de-cookies', 'terminos-de-uso'].includes(page.slug);
  pagesIndex.push({ path: `/${page.slug}.html`, lastmod: page.updated || SITE.buildDate, changefreq: 'yearly', priority: isLegal ? '0.3' : '0.6' });
}

// Contacto
{
  T.setRoot(0);
  const p = T.contactPage(CONTACT_PAGE, ctx);
  write('contacto.html', T.layout({ ...p, depth: 0, ctx }));
  pagesIndex.push({ path: '/contacto.html', lastmod: CONTACT_PAGE.updated || SITE.buildDate, changefreq: 'yearly', priority: '0.5' });
}

// 404
{
  T.setRoot(0);
  const p = T.notFoundPage(ctx);
  write('404.html', T.layout({ ...p, depth: 0, ctx, baseHref: origin + '/' }));
}

/* ---------------- 5. Archivos técnicos ---------------- */

// robots.txt
write('robots.txt', `# robots.txt de ${SITE.name}
User-agent: *
Allow: /
Disallow: /404.html

User-agent: Mediapartners-Google
Allow: /

User-agent: AdsBot-Google
Allow: /

Sitemap: ${origin}/sitemap.xml
`);

// sitemap.xml
const xmlEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const urls = pagesIndex.map((e) => `  <url>
    <loc>${xmlEsc(origin + e.path)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);

// ads.txt (debe estar en la raíz del dominio)
const pubId = SITE.adsense.client.replace(/^ca-/, '');
write('ads.txt', `# ads.txt de ${SITE.name}
# Sustituye ${pubId} por tu ID de editor real de AdSense (pub-XXXXXXXXXXXXXXXX)
google.com, ${pubId}, DIRECT, f08c47fec0942fa0
`);

// site.webmanifest
write('site.webmanifest', JSON.stringify({
  name: SITE.name, short_name: SITE.name, description: SITE.description,
  lang: 'es', start_url: './', scope: './', display: 'standalone',
  background_color: '#0d0f0e', theme_color: SITE.themeColor,
  icons: [
    { src: 'assets/img/logo-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'assets/img/logo-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
  ],
}, null, 2) + '\n');

/* ---------------- 6. Informe de compilación ---------------- */
const titles = new Map();
for (const rel of written.filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(DIST, rel), 'utf8');
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const clean = T.stripHtml(title);
  if (clean.length > 65) warnings.push(`Título largo (${clean.length}): ${rel} → "${clean}"`);
  if (desc.length < 110 || desc.length > 165) warnings.push(`Meta description fuera de rango (${desc.length}): ${rel}`);
  if (titles.has(clean)) warnings.push(`Título duplicado: ${rel} y ${titles.get(clean)}`);
  titles.set(clean, rel);
}

const htmlCount = written.filter((f) => f.endsWith('.html')).length;
console.log(`\n✅ ${SITE.name} compilado en dist/`);
console.log(`   • ${htmlCount} páginas HTML (${articles.length} artículos, ${tools.length} herramientas, ${CATEGORIES.length} categorías, ${DISCIPLINES.length} disciplinas)`);
console.log(`   • ${pagesIndex.length} URLs en sitemap.xml`);
console.log(`   • AdSense: ${ADS_ENABLED ? 'ACTIVADO (' + SITE.adsense.client + ')' : 'sin configurar (se muestran marcadores)'}`);
if (warnings.length) {
  console.log(`\n⚠️  ${warnings.length} aviso(s) SEO:`);
  for (const w of warnings) console.log('   - ' + w);
} else {
  console.log('   • Sin avisos SEO en títulos y descripciones.');
}
console.log('\n   Vista previa local:  node serve.mjs  →  http://localhost:4173\n');
