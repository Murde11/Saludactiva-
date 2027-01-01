#!/usr/bin/env node
// Auditoría técnica del sitio generado (dist/): SEO on-page, enlaces internos,
// anclas, JSON-LD, imágenes OG y sitemap.  Uso: node scripts/check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE } from '../site.config.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
// Ruta base del sitio (p. ej. "/Saludactiva-" en GitHub Pages; "" en un dominio raíz).
const BASE_PATH = new URL(SITE.url).pathname.replace(/\/+$/, '');
const toDist = (pathname) => {
  let p = decodeURIComponent(pathname);
  if (BASE_PATH && p.startsWith(BASE_PATH + '/')) p = p.slice(BASE_PATH.length);
  else if (BASE_PATH && p === BASE_PATH) p = '/';
  return p;
};

if (!fs.existsSync(DIST)) {
  console.error('No existe dist/. Ejecuta primero: node build.mjs');
  process.exit(1);
}

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else out.push(p);
  }
  return out;
}

const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const errors = [];
const rel = (f) => path.relative(DIST, f).replace(/\\/g, '/');
const htmlCache = new Map();
const idCache = new Map();

function getIds(file) {
  if (!idCache.has(file)) {
    const html = fs.readFileSync(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
}

const titles = new Map();
const descs = new Map();
let linkCount = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  htmlCache.set(file, html);
  const r = rel(file);
  const is404 = r === '404.html';

  // Title y description
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (!title) errors.push(`${r}: falta <title>`);
  if (title.length > 65) errors.push(`${r}: title demasiado largo (${title.length})`);
  if (!desc) errors.push(`${r}: falta meta description`);
  else if (desc.length < 110 || desc.length > 165) errors.push(`${r}: meta description con longitud ${desc.length}`);
  if (!is404) {
    if (titles.has(title)) errors.push(`${r}: title duplicado con ${titles.get(title)}`);
    titles.set(title, r);
    if (descs.has(desc)) errors.push(`${r}: description duplicada con ${descs.get(desc)}`);
    descs.set(desc, r);
  }

  // Canonical, lang, robots, h1
  if (!/<link rel="canonical" href="https:\/\//.test(html)) errors.push(`${r}: falta canonical absoluto`);
  if (!/<html lang="es">/.test(html)) errors.push(`${r}: falta lang="es"`);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) errors.push(`${r}: tiene ${h1s} etiquetas <h1>`);
  if (is404 && !/name="robots" content="noindex/.test(html)) errors.push(`${r}: la 404 debería llevar noindex`);
  if (!/<meta name="viewport"/.test(html)) errors.push(`${r}: falta viewport`);

  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const parsed = JSON.parse(m[1]);
      if (!parsed['@context'] || !parsed['@type']) errors.push(`${r}: JSON-LD sin @context o @type`);
    } catch (e) {
      errors.push(`${r}: JSON-LD inválido (${e.message})`);
    }
  }

  // og:image existe
  const ogImg = (html.match(/property="og:image" content="([^"]+)"/) || [])[1];
  if (!ogImg) errors.push(`${r}: falta og:image`);
  else {
    try {
      const p = path.join(DIST, toDist(new URL(ogImg).pathname));
      if (!fs.existsSync(p)) errors.push(`${r}: og:image no existe en dist (${ogImg})`);
    } catch { errors.push(`${r}: og:image no es una URL válida (${ogImg})`); }
  }

  // Enlaces internos (se ignora la etiqueta <base> de la página 404)
  const htmlNoBase = html.replace(/<base[^>]*>/g, '');
  for (const m of htmlNoBase.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(raw)) continue;
    linkCount++;
    if (raw.startsWith('/')) { errors.push(`${r}: enlace interno absoluto sin relativizar → ${raw}`); continue; }
    const [beforeHash, hash] = raw.split('#');
    const [targetPath] = beforeHash.split('?');
    let targetFile;
    if (targetPath === '') targetFile = file;
    else {
      targetFile = path.normalize(path.join(path.dirname(file), decodeURIComponent(targetPath)));
      if (targetPath.endsWith('/')) targetFile = path.join(targetFile, 'index.html');
      if (!fs.existsSync(targetFile)) { errors.push(`${r}: enlace roto → ${raw}`); continue; }
    }
    if (hash && targetFile.endsWith('.html')) {
      const ids = targetFile === file ? getIds(file) : getIds(targetFile);
      if (!ids.has(decodeURIComponent(hash))) errors.push(`${r}: ancla inexistente → ${raw}`);
    }
  }
}

// Sitemap
const sitemapPath = path.join(DIST, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) errors.push('Falta sitemap.xml');
else {
  const sm = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const host = new URL(locs[0]).origin;
  for (const loc of locs) {
    const u = new URL(loc);
    let p = toDist(u.pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(DIST, p);
    if (!fs.existsSync(f)) errors.push(`sitemap: URL sin archivo → ${loc}`);
  }
  // Todas las páginas indexables deberían estar en el sitemap
  const inSitemap = new Set(locs.map((l) => { const p = toDist(new URL(l).pathname); return p.endsWith('/') ? p + 'index.html' : p; }));
  for (const f of htmlFiles) {
    const r = rel(f);
    if (r === '404.html' || inSitemap.has('/' + r) || (r === 'index.html' && inSitemap.has('/index.html'))) continue;
    errors.push(`sitemap: falta ${r}`);
  }
  console.log(`Sitemap: ${locs.length} URLs (host ${host}${BASE_PATH})`);
}

for (const req of ['robots.txt', 'ads.txt', 'site.webmanifest', 'assets/styles.css', 'assets/app.js', 'assets/diet.js', 'assets/diet-calc.js', 'assets/img/favicon.svg', 'herramientas/generador-dieta-personalizada.html']) {
  if (!fs.existsSync(path.join(DIST, req))) errors.push(`Falta archivo requerido: ${req}`);
}

/* ---------------- Datos del generador de dieta (Colombia) ---------------- */
{
  const { DIET_DATA } = await import('../content/diet.mjs');
  const { foods, meals } = DIET_DATA;
  if (new Set(foods.map((f) => f.id)).size !== foods.length) errors.push('dieta: ids de alimentos duplicados');
  if (new Set(meals.map((m) => m.id)).size !== meals.length) errors.push('dieta: ids de platos duplicados');
  const byId = new Map(foods.map((f) => [f.id, f]));
  for (const f of foods) {
    for (const k of ['kcal', 'prot', 'carb', 'fat']) {
      if (!Number.isFinite(f[k]) || f[k] < 0) errors.push(`dieta: alimento ${f.id} con ${k} inválido`);
    }
    for (const k of ['packPrice', 'portionsPerPack', 'qtyStep', 'min', 'max']) {
      if (!Number.isFinite(f[k]) || f[k] <= 0) errors.push(`dieta: alimento ${f.id} con ${k} <= 0`);
    }
    if (!(f.kcal > 0)) errors.push(`dieta: alimento ${f.id} sin calorías`);
  }
  for (const m of meals) {
    if (!Array.isArray(m.items) || !m.items.length) errors.push(`dieta: plato ${m.id} sin ingredientes`);
    for (const it of m.items || []) {
      const food = byId.get(it.food);
      if (!food) errors.push(`dieta: plato ${m.id} referencia alimento inexistente "${it.food}"`);
      else if (!Number.isFinite(it.qty) || it.qty <= 0) errors.push(`dieta: plato ${m.id} con cantidad inválida`);
    }
  }
  const dietPage = htmlFiles.find((f) => rel(f) === 'herramientas/generador-dieta-personalizada.html');
  if (dietPage) {
    const html = fs.readFileSync(dietPage, 'utf8');
    if (!html.includes('id="dieta-data"')) errors.push('dieta: la página no incrusta el bloque #dieta-data');
    if (!/assets\/diet\.js\?v=[a-f0-9]+/.test(html)) errors.push('dieta: la página no carga assets/diet.js con hash');
    if (!html.includes('data-calc="dieta"')) errors.push('dieta: la página no contiene el formulario data-calc="dieta"');
    if (!html.includes('id="dieta-resultado"')) errors.push('dieta: la página no contiene #dieta-resultado');
  }
  const patterns = { todo: null, vegetariano: 'vegetariano', 'sin-lactosa': 'sin-lactosa' };
  const coverage = { desayuno: 5, almuerzo: 6, cena: 6, media: 4, merienda: 4 };
  for (const [pref, tag] of Object.entries(patterns)) {
    for (const [slot, min] of Object.entries(coverage)) {
      const count = meals.filter((m) => (m.slots || []).includes(slot) && (m.items || []).length && m.items.every((it) => !tag || (byId.get(it.food)?.tags || []).includes(tag))).length;
      if (count < min) errors.push(`dieta: cobertura ${pref}/${slot} = ${count} platos (mínimo ${min})`);
    }
  }
}

console.log(`Revisadas ${htmlFiles.length} páginas HTML y ${linkCount} enlaces/recursos internos.`);
if (errors.length) {
  console.error(`\n❌ ${errors.length} problema(s) encontrado(s):`);
  for (const e of errors) console.error('   - ' + e);
  process.exit(1);
} else {
  console.log('✅ Sin problemas: títulos, descripciones, canonical, h1, JSON-LD, enlaces, anclas, OG y sitemap correctos.');
}
