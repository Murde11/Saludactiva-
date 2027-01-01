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

// --- Lógica ---
const { calcTargets, validateInput, buildMenu, formatCOP, formatQty } = await import('../src/diet-calc.mjs');
const baseInput = { sexo: 'mujer', edad: 35, peso: 70, altura: 165, actividad: 1.375, objetivo: 'mantener', comidas: 4, alimentacion: 'todo' };

// Objetivos (mujer 35 a, 70 kg, 165 cm, 1.375 → TMB 1395,25 → GET 1918,5 → 1920)
{
  const t = calcTargets({ ...baseInput });
  assert.equal(t.kcal, 1920);
  assert.equal(t.protein, 110); // 70 × 1,6 = 112 → 110 (múltiplo de 5, spec §8)
  assert.equal(t.fat, 58); // 1920 × 0,27 / 9 = 57,6
  assert.equal(t.carbs, 240); // (1920 − 440 − 522) / 4 = 239,5 → 240
  assert.equal(t.floorApplied, false);
  const p = calcTargets({ ...baseInput, objetivo: 'perder' });
  assert.equal(p.kcal, 1530); // 1918,5 × 0,80 = 1534,8 → 1530
  assert.equal(p.protein, 125); // 70 × 1,8 = 126 → 125
  assert.equal(p.fat, 46);
  assert.equal(p.carbs, 154);
  const g = calcTargets({ ...baseInput, objetivo: 'ganar' });
  assert.equal(g.kcal, 2150); // 1918,5 × 1,12 = 2148,7 → 2150
  assert.equal(g.protein, 140);
  assert.equal(g.fat, 65);
  assert.equal(g.carbs, 251);
  const floor = calcTargets({ sexo: 'mujer', edad: 60, peso: 50, altura: 150, actividad: 1.2, objetivo: 'perder', comidas: 3, alimentacion: 'todo' });
  assert.equal(floor.kcal, 1200); // 937,4 → suelo 1.200
  assert.equal(floor.floorApplied, true);
  assert.equal(floor.protein, 90);
  assert.equal(floor.fat, 36);
  assert.equal(floor.carbs, 129);
}

// Validación (incluye coma decimal y mensajes de error)
{
  const ok = validateInput({ sexo: 'hombre', edad: '30', peso: '70,5', altura: '175', actividad: '1.55', objetivo: 'ganar', comidas: '5', alimentacion: 'vegetariano' });
  assert.equal(ok.ok, true);
  assert.equal(ok.value.peso, 70.5);
  assert.equal(ok.value.comidas, 5);
  const bad = [
    [{ ...baseInput, sexo: '' }, 'Selecciona tu sexo.'],
    [{ ...baseInput, edad: 17 }, 'Introduce una edad entre 18 y 80 años.'],
    [{ ...baseInput, peso: 39 }, 'Introduce un peso válido entre 40 y 250 kg.'],
    [{ ...baseInput, altura: 221 }, 'Introduce una altura válida entre 130 y 220 cm.'],
    [{ ...baseInput, actividad: 1.3 }, 'Selecciona tu nivel de actividad.'],
    [{ ...baseInput, objetivo: 'x' }, 'Selecciona tu objetivo.'],
    [{ ...baseInput, comidas: 2 }, 'Selecciona el número de comidas.'],
    [{ ...baseInput, alimentacion: 'x' }, 'Selecciona tu tipo de alimentación.'],
  ];
  for (const [raw, msg] of bad) assert.deepEqual(validateInput(raw), { ok: false, error: msg });
}

// Formato
{
  assert.equal(formatCOP(123456), '$ 123.500');
  assert.equal(formatCOP(999), '$ 1.000');
  assert.equal(formatQty(2), '2');
  assert.equal(formatQty(1.5), '1 ½');
  assert.equal(formatQty(0.25), '¼');
  assert.equal(formatQty(1.25), '1 ¼');
  assert.equal(formatQty(1.75), '1 ¾');
  const orig = globalThis.Intl;
  try { globalThis.Intl = undefined; assert.equal(formatCOP(123400), '$ 123.400'); } finally { globalThis.Intl = orig; }
}

// Menú: estructura, determinismo, preferencias, matriz y extremos
{
  const p1 = buildMenu(DIET_DATA, baseInput, 12345);
  assert.equal(p1.days.length, 7);
  assert.deepEqual(p1.days.map((d) => d.name), ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']);
  for (const d of p1.days) {
    assert.equal(d.meals.length, 4);
    assert.deepEqual(d.meals.map((m) => m.slot), ['desayuno', 'almuerzo', 'merienda', 'cena']);
  }
  assert.deepEqual(p1, buildMenu(DIET_DATA, baseInput, 12345));
  assert.notDeepEqual(p1.days.map((d) => d.meals.map((m) => m.name)), buildMenu(DIET_DATA, baseInput, 54321).days.map((d) => d.meals.map((m) => m.name)));
  const byId = new Map(DIET_DATA.foods.map((f) => [f.id, f]));
  for (const [pref, tag] of [['vegetariano', 'vegetariano'], ['sin-lactosa', 'sin-lactosa']]) {
    const plan = buildMenu(DIET_DATA, { ...baseInput, alimentacion: pref }, 7);
    for (const d of plan.days) for (const m of d.meals) for (const it of m.items) {
      assert.ok(byId.get(it.foodId).tags.includes(tag), `${pref}: ${m.name} incluye ${it.foodId}`);
    }
  }
  const matrix = [];
  for (const objetivo of ['perder', 'mantener', 'ganar'])
    for (const alimentacion of ['todo', 'vegetariano', 'sin-lactosa'])
      for (const comidas of [3, 4, 5])
        matrix.push({ sexo: 'hombre', edad: 30, peso: 70, altura: 170, actividad: 1.375, objetivo, alimentacion, comidas });
  for (const input of matrix) {
    const plan = buildMenu(DIET_DATA, input, 99);
    assert.ok(Math.abs(plan.avg.kcal - plan.targets.kcal) / plan.targets.kcal <= 0.10, `kcal ${JSON.stringify(input)}: ${plan.avg.kcal} vs ${plan.targets.kcal}`);
    assert.ok(plan.avg.prot >= 0.90 * plan.targets.protein, `prot ${JSON.stringify(input)}: ${plan.avg.prot} vs ${plan.targets.protein}`);
    assert.ok(plan.days.every((d) => d.meals.every((m) => m.items.every((it) => it.qty > 0 && Number.isFinite(it.kcal)))));
  }
  for (const input of [
    { sexo: 'mujer', edad: 60, peso: 50, altura: 150, actividad: 1.2, objetivo: 'perder', comidas: 3, alimentacion: 'todo' },
    { sexo: 'hombre', edad: 18, peso: 120, altura: 195, actividad: 1.9, objetivo: 'ganar', comidas: 3, alimentacion: 'todo' },
    { sexo: 'hombre', edad: 40, peso: 250, altura: 220, actividad: 1.9, objetivo: 'ganar', comidas: 3, alimentacion: 'todo' },
    { sexo: 'mujer', edad: 80, peso: 40, altura: 130, actividad: 1.2, objetivo: 'mantener', comidas: 5, alimentacion: 'vegetariano' },
  ]) {
    const plan = buildMenu(DIET_DATA, input, 5);
    assert.equal(plan.days.length, 7);
    assert.ok(plan.avg.kcal > 0 && plan.avg.prot > 0 && plan.menuCost > 0, JSON.stringify(input));
  }
  // Matriz ampliada: mujeres y hombres, pesos 50–120 kg, alturas 155–185 cm,
  // edades 25/45, 3 objetivos, 3 alimentaciones y 3 números de comidas.
  // Garantías: kcal medias dentro de ±10 % siempre; proteína ≥ 90 % del objetivo
  // cuando el patrón lo permite (omnívoro y sin lactosa; en vegetariano con
  // objetivos altos y pocas calorías puede no caber y se muestra el valor real
  // con una nota). Nunca raciones por encima del tope relajado (máx + un paso).
  {
    const byId = new Map(DIET_DATA.foods.map((f) => [f.id, f]));
    const big = [];
    for (const sexo of ['mujer', 'hombre'])
      for (const peso of [50, 120])
        for (const altura of [155, 185])
          for (const edad of [25, 45])
            for (const objetivo of ['perder', 'mantener', 'ganar'])
              for (const alimentacion of ['todo', 'vegetariano', 'sin-lactosa'])
                for (const comidas of [3, 4, 5])
                  big.push({ sexo, edad, peso, altura, actividad: 1.375, objetivo, alimentacion, comidas });
    big.forEach((input, i) => {
      const seed = i + 1;
      const tag = `matriz ampliada ${JSON.stringify(input)} semilla ${seed}`;
      const plan = buildMenu(DIET_DATA, input, seed);
      assert.ok(Math.abs(plan.avg.kcal - plan.targets.kcal) / plan.targets.kcal <= 0.10, `kcal ${tag}: ${plan.avg.kcal.toFixed(0)} vs ${plan.targets.kcal}`);
      assert.ok(plan.avg.prot >= 1.0 * input.peso, `proteína < 1 g/kg ${tag}: ${plan.avg.prot.toFixed(1)} g`);
      assert.ok(plan.avg.prot <= 1.20 * plan.targets.protein, `proteína excesiva ${tag}: ${plan.avg.prot.toFixed(1)} vs ${plan.targets.protein}`);
      if (input.alimentacion !== 'vegetariano') {
        assert.ok(plan.avg.prot >= 0.90 * plan.targets.protein, `proteína ${tag}: ${plan.avg.prot.toFixed(1)} vs ${plan.targets.protein}`);
      }
      for (const d of plan.days) for (const m of d.meals) for (const it of m.items) {
        const f = byId.get(it.foodId);
        assert.ok(it.qty > 0 && it.qty <= f.max + f.qtyStep + 1e-9, `ración fuera de tope ${tag}: ${it.foodId} ${it.qty}`);
        assert.ok(Number.isFinite(it.kcal) && it.kcal >= 0 && Number.isFinite(it.cost) && it.cost >= 0, `valores inválidos ${tag}: ${it.foodId}`);
      }
    });
  }
  // Perfiles vegetarianos de pérdida de grasa con objetivo alto: varias semillas.
  // El menú debe respetar las kcal (prioridad energía), mantener al menos 1 g/kg de
  // proteína y no pasarse del objetivo de proteína; el caso asequible (hombre de
  // 70 kg, 4 comidas) sí debe llegar al 90 %.
  for (const input of [
    { sexo: 'mujer', edad: 45, peso: 50, altura: 155, actividad: 1.375, objetivo: 'perder', alimentacion: 'vegetariano', comidas: 4 },
    { sexo: 'mujer', edad: 25, peso: 70, altura: 155, actividad: 1.375, objetivo: 'perder', alimentacion: 'vegetariano', comidas: 5 },
    { sexo: 'mujer', edad: 25, peso: 50, altura: 155, actividad: 1.2, objetivo: 'perder', alimentacion: 'vegetariano', comidas: 5 },
    { sexo: 'hombre', edad: 30, peso: 70, altura: 170, actividad: 1.375, objetivo: 'perder', alimentacion: 'vegetariano', comidas: 4 },
  ]) {
    const feasible = input.sexo === 'hombre' && input.comidas === 4;
    for (let seed = 1; seed <= 10; seed++) {
      const plan = buildMenu(DIET_DATA, input, seed);
      const tag = `vegetariano perder ${JSON.stringify(input)} semilla ${seed}`;
      assert.ok(Math.abs(plan.avg.kcal - plan.targets.kcal) / plan.targets.kcal <= 0.10, `kcal ${tag}: ${plan.avg.kcal.toFixed(0)} vs ${plan.targets.kcal}`);
      assert.ok(plan.avg.prot >= input.peso, `proteína < 1 g/kg ${tag}: ${plan.avg.prot.toFixed(1)} g`);
      assert.ok(plan.avg.prot <= 1.20 * plan.targets.protein, `proteína excesiva ${tag}: ${plan.avg.prot.toFixed(1)} vs ${plan.targets.protein}`);
      if (feasible) assert.ok(plan.avg.prot >= 0.90 * plan.targets.protein, `proteína ${tag}: ${plan.avg.prot.toFixed(1)} vs ${plan.targets.protein}`);
      assert.ok(plan.days.every((d) => d.meals.every((m) => m.items.every((it) => it.qty > 0 && Number.isFinite(it.kcal) && it.kcal >= 0))));
    }
  }
  for (const g of p1.shopping) {
    assert.ok(['D1', 'Ara', 'ambas'].includes(g.key));
    assert.equal(g.total, g.items.reduce((s, it) => s + it.cost, 0));
    for (const it of g.items) {
      assert.ok(Number.isInteger(it.packs) && it.packs >= 1);
      assert.equal(it.cost, it.packs * it.packPrice);
    }
  }
  assert.equal(p1.shoppingTotal, p1.shopping.reduce((s, g) => s + g.total, 0));
  assert.ok(Math.abs(p1.menuCost - p1.days.reduce((s, d) => s + d.totals.cost, 0)) < 1e-6);
  assert.ok(p1.shoppingTotal >= p1.menuCost - 1e-6, 'comprar paquetes completos cuesta al menos lo consumido');
}
console.log('Lógica de dieta: OK');
