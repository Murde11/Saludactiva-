// Pruebas del generador de dieta personalizada (Colombia): datos, lógica y formato.
// Uso: node scripts/test-diet.mjs
import assert from 'node:assert/strict';
import { DIET_DATA, DIET_TOOL } from '../content/diet.mjs';
import { ICONS } from '../src/icons.mjs';

const STORES = ['D1', 'Ara', 'ambas'];
const GROUPS = ['proteina', 'carbo', 'grasa', 'verdura', 'fruta', 'lacteo', 'otro'];
const SLOTS = ['desayuno', 'media', 'almuerzo', 'merienda', 'cena'];
const PREF_TAG = { todo: null, vegetariano: 'vegetariano', 'sin-lactosa': 'sin-lactosa' };
const COVERAGE = { desayuno: 5, almuerzo: 6, cena: 6, media: 4, merienda: 4 };

function checkData() {
  const { foods, meals } = DIET_DATA;
  assert.ok(foods.length >= 40, `alimentos: ${foods.length} (mínimo 40)`);
  assert.ok(meals.length >= 50, `platos: ${meals.length} (mínimo 50)`);
  assert.equal(new Set(foods.map((f) => f.id)).size, foods.length, 'ids de alimentos únicos');
  assert.equal(new Set(meals.map((m) => m.id)).size, meals.length, 'ids de platos únicos');
  const byId = new Map(foods.map((f) => [f.id, f]));
  for (const f of foods) {
    for (const k of ['name', 'portion', 'pack']) assert.ok(typeof f[k] === 'string' && f[k].length > 0, `${f.id}: falta ${k}`);
    assert.ok(STORES.includes(f.store), `${f.id}: tienda inválida (${f.store})`);
    assert.ok(GROUPS.includes(f.group), `${f.id}: grupo inválido (${f.group})`);
    for (const k of ['kcal', 'prot', 'carb', 'fat']) assert.ok(Number.isFinite(f[k]) && f[k] >= 0, `${f.id}: ${k} inválido`);
    for (const k of ['packPrice', 'portionsPerPack', 'qtyStep', 'min', 'max']) assert.ok(Number.isFinite(f[k]) && f[k] > 0, `${f.id}: ${k} debe ser > 0`);
    assert.ok(f.kcal > 0, `${f.id}: kcal debe ser > 0`);
    assert.ok(f.min <= f.max, `${f.id}: min > max`);
    assert.ok(Array.isArray(f.tags) && f.tags.every((t) => typeof t === 'string'), `${f.id}: tags`);
  }
  for (const m of meals) {
    assert.ok(typeof m.name === 'string' && m.name.length > 0, `${m.id}: nombre`);
    assert.ok(Array.isArray(m.slots) && m.slots.length > 0 && m.slots.every((s) => SLOTS.includes(s)), `${m.id}: slots`);
    assert.ok(Array.isArray(m.items) && m.items.length > 0, `${m.id}: items`);
    for (const it of m.items) {
      assert.ok(byId.has(it.food), `${m.id}: alimento inexistente "${it.food}"`);
      assert.ok(Number.isFinite(it.qty) && it.qty > 0, `${m.id}: cantidad inválida`);
    }
  }
  for (const [pref, tag] of Object.entries(PREF_TAG)) {
    for (const [slot, min] of Object.entries(COVERAGE)) {
      const count = meals.filter((m) => m.slots.includes(slot) && m.items.every((it) => !tag || byId.get(it.food).tags.includes(tag))).length;
      assert.ok(count >= min, `cobertura ${pref}/${slot}: ${count} platos (mínimo ${min})`);
    }
  }
}

function checkTool() {
  assert.equal(DIET_TOOL.slug, 'generador-dieta-personalizada');
  assert.equal(DIET_TOOL.calc, 'dieta');
  assert.equal(DIET_TOOL.script, 'diet');
  assert.equal(DIET_TOOL.priceCurrency, 'COP');
  assert.equal(DIET_TOOL.lang, 'es-CO');
  assert.equal(DIET_TOOL.data, DIET_DATA);
  assert.ok(ICONS[DIET_TOOL.icon], `icono inexistente: ${DIET_TOOL.icon}`);
  assert.ok((DIET_TOOL.seoTitle + ' | SaludActiva').length <= 65, 'seoTitle + marca supera 65 caracteres');
  assert.ok(DIET_TOOL.description.length >= 110 && DIET_TOOL.description.length <= 165, `description: ${DIET_TOOL.description.length}`);
  const form = DIET_TOOL.form;
  assert.ok(form.includes('data-calc="dieta"'), 'form sin data-calc="dieta"');
  assert.ok(form.includes('id="dieta-resultado"'), 'form sin #dieta-resultado');
  for (const name of ['sexo', 'edad', 'peso', 'altura', 'actividad', 'objetivo', 'comidas', 'alimentacion']) {
    assert.ok(form.includes(`name="${name}"`), `form sin campo ${name}`);
  }
  assert.ok(DIET_TOOL.faq.length >= 4, 'faq: mínimo 4 preguntas');
  const words = DIET_TOOL.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  assert.ok(words >= 650, `contenido SEO: ${words} palabras (mínimo 650)`);
}

checkData();
checkTool();
console.log('Datos de dieta: OK');
