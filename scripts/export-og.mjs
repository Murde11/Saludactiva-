// Exporta los datos necesarios para generar las imágenes Open Graph (PNG 1200×630).
// Uso: node scripts/export-og.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE } from '../site.config.mjs';
import { CATEGORIES } from '../content/categories.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const COLORS = {
  entrenamiento: ['#0f7a5c', '#083a2c'],
  nutricion: ['#e08a1e', '#8a4a08'],
  'perdida-de-peso': ['#2f6fed', '#142f78'],
  bienestar: ['#7a55d6', '#33206e'],
};
const catName = new Map(CATEGORIES.map((c) => [c.slug, c.name]));

const dir = path.join(root, 'content', 'articles');
const items = [];
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort()) {
  const a = (await import(pathToFileURL(path.join(dir, file)).href)).default;
  items.push({
    slug: a.slug,
    title: a.title,
    label: catName.get(a.category) || 'Artículo',
    colors: COLORS[a.category] || ['#128a63', '#0a3a2b'],
  });
}

const data = {
  site: SITE.domain,
  default: {
    slug: 'og-default',
    label: 'Salud · Nutrición · Entrenamiento',
    title: 'Salud, nutrición y entrenamiento basados en evidencia',
    colors: ['#0f6b4f', '#0a3a2b'],
  },
  items,
};
fs.writeFileSync(path.join(root, 'content', 'og-data.json'), JSON.stringify(data, null, 2));
console.log(`og-data.json actualizado con ${items.length} artículos.`);
