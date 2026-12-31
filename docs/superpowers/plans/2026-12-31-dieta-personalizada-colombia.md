# Generador de dieta personalizada económica para Colombia — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Añadir a SaludActiva una página nueva en Herramientas (`/herramientas/generador-dieta-personalizada.html`) que genere en el navegador un menú semanal de 7 días con alimentos económicos de tiendas D1 y Ara (Colombia), con raciones ajustadas al objetivo del usuario, costo estimado en COP, lista de compras por tienda e impresión/PDF.

**Architecture:** El sitio sigue siendo estático. Los datos editables (alimentos, precios, platos) y la definición de la página viven en `content/diet.mjs`; la lógica pura de cálculo en `src/diet-calc.mjs` (módulo ESM testeable en Node); la interfaz en `src/diet.js` (módulo ESM que solo se carga en esa página) importando `./diet-calc.js`. Los datos se incrustan en la página como `<script type="application/json" id="dieta-data">`. `build.mjs` copia ambos módulos a `dist/assets/` y `src/templates.mjs` añade el JSON y el script solo a esa página.

**Tech Stack:** Node 20+ ESM, JavaScript vanilla de navegador (módulos ES), HTML/CSS estático, `node:assert` para las pruebas, linkedom solo en el harness temporal de pruebas DOM.

**Spec:** `docs/superpowers/specs/2026-12-31-dieta-personalizada-colombia-design.md`

## Global Constraints

- Sin dependencias npm nuevas. Solo Node y el navegador.
- El sitio se publica en subruta (`https://murde11.github.io/Saludactiva-/`): todos los recursos y enlaces internos, relativos (usar `ROOT` en plantillas; `href="/..."` solo dentro de `content/`, que `rewriteLinks()` relativiza).
- No hacer `git push` durante las tareas: cada push a `main` despliega en GitHub Pages. Solo commits locales; publicar lo decide la persona al final.
- `node build.mjs` y `node scripts/check.mjs` deben terminar en verde en cada tarea que toque el sitio (title ≤ 65, description 110–165, un `<h1>`, JSON-LD válido, enlaces internos existentes, og:image existente).
- Página: slug `generador-dieta-personalizada`, ruta `/herramientas/generador-dieta-personalizada.html`, `data-calc="dieta"`.
- `seoTitle`: `Dieta personalizada económica en Colombia (D1, Ara)` (51 caracteres; el layout añade ` | SaludActiva` → 65).
- `description` (110–165): `Genera gratis tu menú semanal personalizado para Colombia con alimentos económicos de D1 y Ara: porciones, costo en pesos y lista de compras.` (141)
- Moneda COP, formato `$ 123.400` (redondeo a 100), idioma de la página `es-CO`; el resto del sitio no cambia.
- Datos: ≥ 40 alimentos y ≥ 50 platos; cobertura mínima por patrón (`todo`, `vegetariano`, `sin-lactosa`) y slot: desayuno ≥ 5, almuerzo ≥ 6, cena ≥ 6, media ≥ 4, merienda ≥ 4.
- Lógica (spec §8): Mifflin-St Jeor × actividad; objetivo perder ×0,80 / mantener ×1 / ganar ×1,12; suelo 1.200 mujeres / 1.500 hombres con `floorApplied`; proteína 1,8 / 1,6 / 2,0 g/kg redondeada a 5 g; grasa 27 % de kcal; carbohidratos el resto. Reparto: 3 comidas 30/40/30 (desayuno, almuerzo, cena); 4 comidas 27/38/10/25 (desayuno, almuerzo, merienda, cena); 5 comidas 25/10/35/10/20 (desayuno, media mañana, almuerzo, merienda, cena).
- Los datos del usuario no salen del navegador; nada de cookies nuevas.
- Tests de lógica: `npm test` (`node scripts/check.mjs && node scripts/test-diet.mjs`). Tests DOM: harness temporal `/data/data/com.termux/files/usr/tmp/opencode/sa-test/test-dom.mjs` (fuera del repo).

## Review Focus

1. **Objetivos extremos con 3 comidas y topes de ración:** el generador nunca debe lanzar error ni producir totales negativos/NaN; si no alcanza el objetivo, muestra el total real. Test en Tarea 2 (perfiles extremos) y DOM en Tarea 3.
2. **«Otro menú» tras editar el formulario o tras un error:** debe revalidar los valores actuales del formulario; si son inválidos, mostrar error y ocultar el resultado; si son válidos, regenerar con esos datos. Test DOM en Tarea 3.
3. **Imprimir sin resultado o tras «Limpiar»:** no debe quedar `body.diet-has-result` ni un resultado vacío imprimible; el botón de imprimir solo existe dentro del resultado. Test DOM en Tarea 3.
4. **Entradas con coma decimal, vacías o fuera de rango:** `70,5` se acepta; vacío o fuera de rango da un mensaje concreto en `.calc-error` y oculta el resultado anterior. Tests en Tarea 2 (`validateInput`) y Tarea 3 (DOM).
5. **Navegador sin `Intl`:** `formatCOP` no debe romper: respaldo manual `$ 123.400`. Test en Tarea 2 (sustituyendo `globalThis.Intl` temporalmente).

---

### Tarea 1: Datos de la dieta y definición de la página (`content/diet.mjs`)

**Archivos:**
- Crear: `content/diet.mjs`
- Crear: `scripts/test-diet.mjs`
- Modificar: `scripts/check.mjs` (validación estructural de los datos)

**Interfaces:**
- Consume: `ICONS` de `src/icons.mjs` (solo el test comprueba que el icono existe).
- Produce: `DIET_DATA`, `DIET_TOOL`.

Esquema exacto:

```
Food = { id, name, store: 'D1'|'Ara'|'ambas', group: 'proteina'|'carbo'|'grasa'|'verdura'|'fruta'|'lacteo'|'otro',
         portion, kcal, prot, carb, fat, pack, packPrice, portionsPerPack, qtyStep, min, max, tags: string[] }

Meal = { id, name, slots: ('desayuno'|'media'|'almuerzo'|'merienda'|'cena')[], items: [{ food: string, qty: number }], prep?: string }

DIET_DATA = { updated: '2026-12-31', currency: 'COP', stores: ['D1', 'Ara'], foods: Food[], meals: Meal[] }

DIET_TOOL = { slug: 'generador-dieta-personalizada', calc: 'dieta', eyebrow: 'Herramienta gratuita',
              name: 'Generador de dieta personalizada',
              seoTitle: 'Dieta personalizada económica en Colombia (D1, Ara)',
              title: 'Generador de dieta personalizada económica para Colombia',
              description, excerpt, updated: '2026-12-31', icon: 'apple', lang: 'es-CO', priceCurrency: 'COP',
              script: 'diet', cta: 'Generar mi menú →', data: DIET_DATA, form, content, faq: [{ q, a }] }
```

- [ ] **Paso 1: Escribir la prueba que falla.** Crear `scripts/test-diet.mjs` con el bloque de datos:

```js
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
```

- [ ] **Paso 2: Ejecutar la prueba y ver que falla.**

Run: `node scripts/test-diet.mjs`
Expected: falla con `ERR_MODULE_NOT_FOUND` para `../content/diet.mjs`.

- [ ] **Paso 3: Crear `content/diet.mjs`.**

  - **Alimentos (40–45):** proteínas animales (pollo, huevo, atún, carne de res, pescado económico, queso), proteínas vegetales (lentejas, fríjoles, garbanzos, soya), carbohidratos (arroz, arepa, plátano, yuca, papa, pasta, pan, avena, maíz), grasas (aceite, aguacate, maní), verduras y frutas económicas (tomate, cebolla, zanahoria, repollo, espinaca, banano, papaya, naranja, mora, limón), lácteos (leche, yogurt) y otros (panela, chocolate de mesa, condimentos). Precios de referencia típicos de D1/Ara 2025–2026 en COP: `packPrice` = precio del paquete, `portionsPerPack` = porciones comestibles que rinde, `portion` = texto de la porción («1 taza cocida», «1 huevo (50 g)», «1 unidad mediana»). Etiquetas: `vegetariano` en los alimentos vegetarianos (huevo, lácteos, legumbres, cereales, frutas, verduras, grasas vegetales); `sin-lactosa` en los que no llevan leche, queso ni yogurt; añadir `vegano` y `sin-gluten` cuando corresponda. `qtyStep`/`min`/`max` por tipo (huevos y unidades enteras step 1; arroz, pasta y legumbres cocidas step 0,25; carnes step 0,5; aceite step 0,25).
  - **Platos (50–60):** colombianos y económicos, con nombre apetecible y `prep` opcional de una línea. Ejemplos: desayunos (arepa con huevos pericos y chocolate, caldo de costilla, avena con banano, arepa con queso y café, huevos revueltos con plátano…); almuerzos (arroz con pollo, lentejas con arroz y plátano, fríjoles con arroz, carne de res con papa, pasta con atún, sudado de pollo con yuca, garbanzos con arroz…); cenas (arepa con queso, huevos con arepa, sopa de verduras con arepa, atún con arroz, tortilla de papa, queso con plátano…); medias mañanas y meriendas (banano, manzana, mora con avena, panela con queso, maní, yogurt con fruta…). Cada plato declara todos los `slots` en los que encaja y debe cumplir la cobertura mínima por patrón y slot del test.
  - **`DIET_TOOL.form`:** mismo marcado que el formulario de `calculadora-calorias` en `content/tools.mjs` (`<form class="calc" data-calc="dieta" novalidate>`, `.calc-grid`, `.calc-actions`, `.calc-error`, botones «Generar mi menú semanal» y «Limpiar»), con campos: `sexo` (mujer / hombre), `edad` (number 18–80), `peso` (number kg 40–250 step 0.1), `altura` (number cm 130–220), `actividad` (1.2 Sedentario / 1.375 Ligero / 1.55 Moderado / 1.725 Intenso / 1.9 Muy intenso), `objetivo` (perder «Perder grasa» / mantener «Mantener peso» / ganar «Ganar músculo»), `comidas` (3 / 4 / 5, por defecto 4), `alimentacion` (todo «Como de todo» / vegetariano «Vegetariano» / sin-lactosa «Sin lactosa»). Después de `</form>`, como hermano: `<div class="calc-result diet-result" id="dieta-resultado" aria-live="polite"></div>`.
  - **`DIET_TOOL.content`:** 650–900 palabras, con `<h2>`: qué es, cómo funciona, alimentos y tiendas D1/Ara (tabla de ejemplo de 5–8 alimentos con precios de referencia), cómo usar la lista de compras, consejos para ajustar al presupuesto; enlaces internos con `href="/articulos/deficit-calorico-como-calcularlo.html"`, `/articulos/cuanta-proteina-necesitas-al-dia.html`, `/articulos/hidratacion-cuando-entrenas.html`, `/herramientas/calculadora-calorias.html`, `/herramientas/calculadora-proteina.html`.
  - **`DIET_TOOL.faq`:** 4–5 preguntas: ¿es gratis?, ¿sirve si tengo diabetes, estoy embarazada o doy lactancia?, ¿cómo se calculan los precios?, ¿puedo usarla fuera de Colombia?, ¿los menús se repiten?
  - `DIET_DATA.updated` y `DIET_TOOL.updated`: `'2026-12-31'`. Comentario al inicio del archivo explicando que los precios son referencias típicas D1/Ara y cómo actualizarlos (precio del paquete ÷ porciones).

- [ ] **Paso 4: Ejecutar la prueba y ver que pasa.**

Run: `node scripts/test-diet.mjs`
Expected: `Datos de dieta: OK` (exit 0).

- [ ] **Paso 5: Añadir la validación estructural a `scripts/check.mjs`.** Después del bloque `for (const req of [...])`, importar `DIET_DATA` (`const { DIET_DATA } = await import('../content/diet.mjs');`) y comprobar: ids únicos de alimentos y platos, alimentos referenciados existentes, valores positivos, `portionsPerPack > 0`, cobertura mínima por patrón y slot (mismos mínimos que el test) y que cada plato tenga items. Cada fallo va a `errors` con prefijo `dieta: `. Ejecutar `node scripts/check.mjs`.

Run: `node scripts/check.mjs`
Expected: `✅ Sin problemas...` (exit 0).

- [ ] **Paso 6: Commit.**

```bash
git add content/diet.mjs scripts/test-diet.mjs scripts/check.mjs
git commit -m "Datos y definición de la página del generador de dieta (Colombia)"
```

---

### Tarea 2: Lógica pura del generador (`src/diet-calc.mjs`)

**Archivos:**
- Crear: `src/diet-calc.mjs`
- Modificar: `scripts/test-diet.mjs` (bloque de lógica al final)
- Modificar: `package.json` (script `test`)

**Interfaces:**
- Consume: `DIET_DATA` (forma `Food`/`Meal` de la Tarea 1).
- Produce (exports de `src/diet-calc.mjs`):
  - `SLOT_LABELS = { desayuno: 'Desayuno', media: 'Media mañana', almuerzo: 'Almuerzo', merienda: 'Merienda', cena: 'Cena' }`
  - `MEAL_PLANS = { 3: [['desayuno', 0.30], ['almuerzo', 0.40], ['cena', 0.30]], 4: [['desayuno', 0.27], ['almuerzo', 0.38], ['merienda', 0.10], ['cena', 0.25]], 5: [['desayuno', 0.25], ['media', 0.10], ['almuerzo', 0.35], ['merienda', 0.10], ['cena', 0.20]] }`
  - `validateInput(raw)` → `{ ok: true, value: Input } | { ok: false, error: string }`
    - `Input = { sexo: 'mujer'|'hombre', edad: number, peso: number, altura: number, actividad: number, objetivo: 'perder'|'mantener'|'ganar', comidas: 3|4|5, alimentacion: 'todo'|'vegetariano'|'sin-lactosa' }`
    - `raw` es un objeto de cadenas/números del formulario; `peso`, `altura` y `edad` aceptan coma decimal (`'70,5'` → `70.5`).
    - Mensajes exactos: `'Selecciona tu sexo.'`, `'Introduce una edad entre 18 y 80 años.'`, `'Introduce un peso válido entre 40 y 250 kg.'`, `'Introduce una altura válida entre 130 y 220 cm.'`, `'Selecciona tu nivel de actividad.'`, `'Selecciona tu objetivo.'`, `'Selecciona el número de comidas.'`, `'Selecciona tu tipo de alimentación.'` (actividad ∈ {1.2, 1.375, 1.55, 1.725, 1.9}; comidas ∈ {3, 4, 5}).
  - `calcTargets(input)` → `{ bmr, tdee, kcal, protein, fat, carbs, floorApplied }` (bmr/tdee/kcal a múltiplos de 10; protein a múltiplos de 5; fat y carbs enteros; `carbs` nunca negativo).
  - `buildMenu(data, input, seed)` → `Plan`:
    ```
    Plan = {
      seed, input,
      targets: { kcal, protein, fat, carbs, floorApplied },
      days: [ { index, name, meals: MealPlan[], totals: { kcal, prot, carb, fat, cost } } ],   // 7: Lunes..Domingo
      avg: { kcal, prot, carb, fat, cost },
      menuCost, shoppingTotal,
      shopping: [ { key: 'D1'|'Ara'|'ambas', label: 'Tienda D1'|'Tienda Ara'|'En D1 o Ara',
                    items: [ { foodId, name, packs, pack, packPrice, cost } ], total } ]          // solo grupos con items, en ese orden
    }
    MealPlan = { slot, slotLabel, mealId, name, prep, items: [ { foodId, name, qty, qtyStep, kcal, prot, carb, fat, cost } ], kcal, prot, carb, fat, cost }
    ```
  - `formatCOP(n)` → `'$ 123.400'` (redondeo a 100 COP; espacios normales; respaldo manual si `Intl` no está disponible o falla).
  - `formatQty(qty)` → `'2'`, `'1 ½'`, `'¼'`, `'1 ¼'`, `'1 ¾'` (cuartos exactos; resto con 2 decimales y coma).

- [ ] **Paso 1: Añadir los tests de lógica al final de `scripts/test-diet.mjs`** (importar `{ calcTargets, validateInput, buildMenu, formatCOP, formatQty } from '../src/diet-calc.mjs'`):

```js
// --- Lógica ---
const baseInput = { sexo: 'mujer', edad: 35, peso: 70, altura: 165, actividad: 1.375, objetivo: 'mantener', comidas: 4, alimentacion: 'todo' };

// Objetivos (mujer 35 a, 70 kg, 165 cm, 1.375 → TMB 1395,25 → GET 1918,5 → 1920)
{
  const t = calcTargets({ ...baseInput });
  assert.equal(t.kcal, 1920);
  assert.equal(t.protein, 112);   // 70 × 1,6 = 112
  assert.equal(t.fat, 58);        // 1920 × 0,27 / 9 = 57,6
  assert.equal(t.carbs, 238);     // (1920 − 448 − 522) / 4 = 237,5
  assert.equal(t.floorApplied, false);
  const p = calcTargets({ ...baseInput, objetivo: 'perder' });
  assert.equal(p.kcal, 1530);     // 1918,5 × 0,80 = 1534,8 → 1530
  assert.equal(p.protein, 125);   // 70 × 1,8 = 126 → 125
  assert.equal(p.fat, 46);
  assert.equal(p.carbs, 154);
  const g = calcTargets({ ...baseInput, objetivo: 'ganar' });
  assert.equal(g.kcal, 2150);     // 1918,5 × 1,12 = 2148,7 → 2150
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
```

- [ ] **Paso 2: Ejecutar la prueba y ver que falla.**

Run: `node scripts/test-diet.mjs`
Expected: falla con `ERR_MODULE_NOT_FOUND` para `../src/diet-calc.mjs`.

- [ ] **Paso 3: Crear `src/diet-calc.mjs`** con las exportaciones del bloque Interfaces y este algoritmo:

  - `mulberry32(seed)`: PRNG estándar (uint32 → float [0,1)).
  - `roundToStep(v, step)`: `Number((Math.round(v / step) * step).toFixed(2))`.
  - **Selección por día y slot:** candidatos = platos con `slots.includes(slot)` y, si `alimentacion !== 'todo'`, todos sus alimentos con el tag correspondiente (`vegetariano` / `sin-lactosa`). Excluir los usados en ese mismo slot en los últimos 3 días (ventana deslizante); si no queda ninguno, usar todos los candidatos. Ordenar por densidad proteica (`prot / kcal` de la receta base) descendente, quedarse con la mitad superior (mínimo 3 candidatos si existen) y elegir uno al azar con el PRNG. Para la cena, si el plato elegido comparte el alimento `group === 'proteina'` de mayor proteína con el almuerzo del día y hay alternativas, elegir otra.
  - **Raciones:** `factor = mealTargetKcal / baseKcal`; `qty = clamp(roundToStep(item.qty * factor, food.qtyStep), food.min, food.max)`; nunca mutar los datos de entrada; construir objetos nuevos.
  - **Corrección de kcal del día (hasta 3 pases):** si `|dayKcal − dayTarget| / dayTarget > 0.07`, tomar el alimento `group === 'carbo'` con mayor aporte calórico del día (si el ajuste no cambia nada, probar el siguiente), `deltaQty = (dayTarget − dayKcal) / food.kcal`, nueva qty = `clamp(roundToStep(qty + deltaQty, step), min, Math.max(max * 2, 6))`.
  - **Corrección de proteína del día (hasta 4 pases):** mientras `dayProt < 0.90 * targetProtein`, tomar el ítem del día con mayor aporte proteico entre alimentos `group === 'proteina'` (límite relajado `Math.max(max * 2, 6)`), subir su qty un `qtyStep` y recalcular; si no hay ninguno, parar.
  - Tras los pases, recalcular totales de cada comida y del día. `avg` = medias de los 7 días.
  - Costo de cada ítem: `qty / food.portionsPerPack * food.packPrice`; `cost` de comida y día = suma.
  - **Lista de compras:** por alimento, total de `qty` de los 7 días; `packs = Math.max(1, Math.ceil(totalQty / food.portionsPerPack - 0.05))`; `cost = packs * packPrice`; agrupar por `store` y ordenar los grupos `D1`, `Ara`, `ambas`.
  - **Formato:** `formatCOP` con `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 })` dentro de `try/catch`, redondeando a 100 y normalizando espacios (`replace(/\s/g, ' ')`); respaldo `'$ ' + entero con puntos de miles`. `formatQty` con cuartos (`¼ ½ ¾`) y entero separado por espacio.

- [ ] **Paso 4: Ejecutar la prueba y ver que pasa.**

Run: `node scripts/test-diet.mjs`
Expected: `Datos de dieta: OK` y `Lógica de dieta: OK` (exit 0). Si la matriz de kcal/proteína no pasa, ajustar los pases de corrección o los datos de la Tarea 1, nunca los umbrales del test.

- [ ] **Paso 5: Añadir `"test": "node scripts/check.mjs && node scripts/test-diet.mjs"` a `scripts` en `package.json` y ejecutar `npm test`.**

Run: `npm test`
Expected: check en verde y los dos bloques `OK`.

- [ ] **Paso 6: Commit.**

```bash
git add src/diet-calc.mjs scripts/test-diet.mjs package.json
git commit -m "Lógica del generador de dieta: objetivos, selección de platos, raciones, costos y lista de compras"
```

---

### Tarea 3: Integración en el sitio e interfaz del generador

**Archivos:**
- Modificar: `src/templates.mjs`, `build.mjs`, `src/styles.css`, `scripts/check.mjs`, `content/diet.mjs` (solo si hace falta ajustar el `form`)
- Crear: `src/diet.js`
- Tests (fuera del repo): `/data/data/com.termux/files/usr/tmp/opencode/sa-test/test-dom.mjs` (sección nueva)

**Interfaces:**
- Consume: `DIET_TOOL`, `DIET_DATA` (Tarea 1); `{ validateInput, buildMenu, formatCOP, formatQty, SLOT_LABELS }` de `./diet-calc.js` (Tarea 2).
- Produce: página `/herramientas/generador-dieta-personalizada.html` con `<script type="application/json" id="dieta-data">` y `<script type="module" src="../assets/diet.js?v=…">` (solo esa página); `dist/assets/diet.js`, `dist/assets/diet-calc.js`.

Cambios concretos:

1. **`src/templates.mjs`**
   - `let ASSETS = { css: '', js: '', diet: '' };`
   - `layout({ ..., extraScripts = '', ... })`: añadir `${extraScripts}` justo después del `<script ... app.js?v=…>` (antes de `</body>`).
   - `toolCard(t)`: `<em>${esc(t.cta || 'Usar calculadora →')}</em>`.
   - `toolPage(t, ctx)`:
     - `<p class="eyebrow">${esc(t.eyebrow || 'Calculadora gratuita')}</p>`.
     - Tras `${t.form}`: `${t.data ? `<script type="application/json" id="dieta-data">${JSON.stringify(t.data).replace(/</g, '\\u003c')}</script>` : ''}`.
     - JSON-LD `WebApplication`: `priceCurrency: t.priceCurrency || 'EUR'` e `inLanguage: t.lang || 'es-ES'`.
     - Nota inferior: cambiar «los resultados de esta calculadora» por «los resultados de esta herramienta».
     - `return` con `extraScripts: t.script ? `<script type="module" src="${ROOT}assets/${t.script}.js?v=${ASSETS[t.script] || ''}"></script>` : ''`.
   - `TOOL_RELATED['generador-dieta-personalizada'] = ['deficit-calorico-como-calcularlo', 'cuanta-proteina-necesitas-al-dia', 'hidratacion-cuando-entrenas']`.
   - En `homePage`: el texto «Cuatro herramientas para conocerte mejor y empezar con números reales.» → «Herramientas gratuitas para conocerte mejor y empezar con números reales.» (ya no son cuatro).
2. **`build.mjs`**
   - `import { DIET_TOOL } from './content/diet.mjs';`
   - `const tools = [...TOOLS, DIET_TOOL];` y `const ctx = { articles, articlesBySlug, tools, categories: CATEGORIES };`.
   - Leer `src/diet.js` y `src/diet-calc.mjs`, escribir `assets/diet.js` y `assets/diet-calc.js`; `T.setAssets({ css: hash(cssBuf), js: hash(jsBuf), diet: hash(Buffer.concat([dietJsBuf, dietCalcBuf])) })`.
   - El bucle de herramientas itera `for (const t of tools)` y sigue llamando `T.layout({ ...p, depth: 1, ctx })` (el `extraScripts` que devuelve `toolPage` viaja dentro de `...p`).
   - Log final: `${tools.length} herramientas` en vez de `${TOOLS.length} calculadoras`.
3. **`src/diet.js`** (módulo ES; solo se carga en la página de la dieta)
   - `import { validateInput, buildMenu, formatCOP, formatQty, SLOT_LABELS } from './diet-calc.js';`
   - Arranque seguro: dentro de `if (typeof document === 'undefined') { /* nada */ } else { … }`, leer `#dieta-data`, `form[data-calc="dieta"]` y `#dieta-resultado`; si falta alguno, no hacer nada.
   - `readForm()`: `{ sexo, edad, peso, altura, actividad, objetivo, comidas, alimentacion }` con los valores del formulario.
   - `onSubmit()`: `const v = validateInput(readForm())`; si `!v.ok` → `errorBox.textContent = v.error; errorBox.classList.add('show'); result.classList.remove('show'); document.body.classList.remove('diet-has-result');` y fin. Si ok → ocultar error y `render(v.value)`.
   - `render(input)`: `const plan = buildMenu(data, input, Math.floor(Math.random() * 1e9)); result.innerHTML = html(plan); result.classList.add('show'); document.body.classList.add('diet-has-result'); if (typeof result.scrollIntoView === 'function') result.scrollIntoView({ behavior: 'smooth', block: 'start' });`
   - `html(plan)`: resumen con KPIs (energía objetivo y media real; proteína objetivo y media real; carbohidratos; grasas; costo del día y de la semana), aviso si `plan.targets.floorApplied`, botones `data-diet-action="regen"` («Otro menú») y `data-diet-action="print"` («Imprimir / Guardar en PDF»); 7 `<section class="diet-day">` con `<h3>` del día y cada comida (`slotLabel`, nombre, `<ul class="diet-items">` con `formatQty(item.qty) + ' × ' + item.name` + kcal, `prep` si existe, pie con kcal y costo de la comida), total del día; `<section class="diet-shopping">` con grupos por tienda (`packs` + `pack` + costo), total del menú y total de la lista de compras; avisos médico y de precios (con `data.updated`); `<p class="diet-print-foot">Precios de referencia D1/Ara — actualizado el …</p>`.
   - Delegación de clics en `result`: `regen` → `onSubmit()` (revalida el formulario actual y regenera con semilla nueva); `print` → `window.print()`.
   - `form.addEventListener('submit', (e) => { e.preventDefault(); onSubmit(); })`; `form.addEventListener('reset', …)` → ocultar error y resultado y quitar `diet-has-result`.
4. **`src/styles.css`**: estilos `.diet-*` en la línea visual actual (`.calc-result` ya es un panel verde oscuro): `.diet-kpis` (grid auto-fit de tarjetas `.diet-kpi`), `.diet-actions` (botones con contraste; reutilizar `.btn btn-accent` / `.btn btn-ghost` o definir `.diet-actions .btn`), `.diet-day` (tarjeta clara), `.diet-meal`, `.diet-items`, `.diet-meal-meta`, `.diet-day-total`, `.diet-shopping`, `.diet-store`, `.diet-shopping-total`, `.diet-disclaimer`, `.diet-print-foot { display: none; }`, responsive a una columna en móvil. En `@media print` añadir reglas con `body.diet-has-result`: ocultar `.site-header`, `.site-footer`, `.breadcrumbs`, `.tool-hero`, `.prose`, `.sidebar`, `.author-box`, `.ad-slot`, `.cookie-banner`, `form.calc`, `.diet-actions`, `.article-main > .disclaimer`; `.tool-layout { display: block; }`; `.calc-result { display: block !important; background: #fff !important; color: #111 !important; box-shadow: none; }`; `.diet-day, .diet-meal { break-inside: avoid; }`; `.diet-print-foot { display: block; }`; texto oscuro legible.
5. **`scripts/check.mjs`**: añadir a la lista de archivos requeridos `'assets/diet.js'`, `'assets/diet-calc.js'` y `'herramientas/generador-dieta-personalizada.html'`; en el bloque de datos de dieta (Tarea 1), comprobar que esa página contiene `id="dieta-data"` y `assets/diet.js`.

- [ ] **Paso 1: Escribir las pruebas DOM que fallan** en el harness temporal `/data/data/com.termux/files/usr/tmp/opencode/sa-test/test-dom.mjs`: sección asíncrona «[11] Generador de dieta» que, por cada caso, cree el DOM con `load()`-equivalente (sin evaluar `app.js`), asigne `globalThis.document`, `globalThis.window`, `globalThis.localStorage` y `globalThis.HTMLElement`, haga `await import(pathToFileURL(dist/assets/diet.js).href + '?v=' + Date.now() + '-' + caso)` y use el helper `pick(form, name, value)` ya existente para los `select`. Casos:
  - Envío válido (perfil base, 4 comidas) → `#dieta-resultado` con `.show`, contiene «Lunes» y «Domingo», al menos 2 grupos `.diet-store`, botones `[data-diet-action="regen"]` y `[data-diet-action="print"]`, y `document.body.classList.contains('diet-has-result')`.
  - Envío inválido (edad 10) → `.calc-error.show` con el mensaje, resultado sin `.show` y `body` sin la clase.
  - Peso `70,5` se acepta y genera.
  - Antes de generar no existe `[data-diet-action="print"]` ni la clase en `body`.
  - Tras un resultado válido, cambiar `comidas` a 5 y pulsar «Otro menú» → el resultado contiene 5 comidas por día (contar `.diet-meal` del primer día = 5).
  - «Imprimir / Guardar en PDF» llama a `window.print` (contador).
  - Tras un error, corregir la edad a 30 y reenviar → resultado visible y clase en `body`.
  - Reset → resultado oculto y `body` sin la clase.
  - Ejecutar `node test-dom.mjs` → falla (no existe `dist/assets/diet.js` ni la página).
- [ ] **Paso 2: Aplicar los cambios de plantillas, build, `src/diet.js`, estilos y check** descritos arriba.

Run: `node build.mjs && node scripts/check.mjs`
Expected: 29 páginas HTML, sitemap con 28 URLs, sin avisos SEO y `✅ Sin problemas...`.

- [ ] **Paso 3: Ejecutar las pruebas DOM.**

Run: `node /data/data/com.termux/files/usr/tmp/opencode/sa-test/test-dom.mjs`
Expected: todas las pruebas anteriores y las nuevas en verde.

- [ ] **Paso 4: Revisar la página generada.** `dist/herramientas/generador-dieta-personalizada.html` contiene `<title>Dieta personalizada económica en Colombia (D1, Ara) | SaludActiva</title>`, un solo `<h1>`, el bloque `id="dieta-data"`, el script module con hash y enlaces relativos (`../index.html`, `../assets/diet.js?v=…`).
- [ ] **Paso 5: Commit.**

```bash
git add src/templates.mjs build.mjs src/diet.js src/styles.css scripts/check.mjs content/diet.mjs
git commit -m "Página y generador de dieta personalizada para Colombia (D1 y Ara)"
```

---

### Tarea 4: Privacidad, README y verificación final

**Archivos:**
- Modificar: `content/legal.mjs`, `README.md`

**Interfaces:**
- Consume: todo lo anterior.
- Produce: documentación actualizada y suite completa en verde.

- [ ] **Paso 1: Actualizar la política de privacidad** en `content/legal.mjs` (~línea 147): cambiar el punto «Datos de las calculadoras» por «**Datos de las calculadoras y del generador de dieta:** el peso, la altura, la edad, las preferencias y los minutos de ejercicio que introduces se procesan únicamente en tu navegador. No se envían ni se almacenan en nuestros servidores.»
- [ ] **Paso 2: Documentar en `README.md`** (nueva subsección breve «Generador de dieta (Colombia)» dentro de la sección 8 o justo antes de la sección 9): archivos implicados (`content/diet.mjs`, `src/diet-calc.mjs`, `src/diet.js`), cómo actualizar precios (precio del paquete ÷ porciones por paquete; son referencias típicas de D1/Ara y conviene revisarlas cada pocos meses), cómo añadir alimentos/platos y volver a ejecutar `npm test && node build.mjs`.
- [ ] **Paso 3: Verificación completa.**

Run: `npm test && node build.mjs && node scripts/check.mjs && node /data/data/com.termux/files/usr/tmp/opencode/sa-test/test-dom.mjs`
Expected: todo en verde. Si el preview local está levantado (`node serve.mjs` en otra terminal), abrir `http://127.0.0.1:4173/herramientas/generador-dieta-personalizada.html`, generar un menú y revisar la vista previa de impresión.

- [ ] **Paso 4: Commit.**

```bash
git add content/legal.mjs README.md
git commit -m "Documentar el generador de dieta y ampliar la política de privacidad"
```

- [ ] **Paso 5: Avisar a la persona:** los commits están en local; `git push origin main` publica en GitHub Pages y lo decide ella.

---

## Self-review (de quien escribe el plan)

- **Cobertura del spec:** §6 página y formulario → Tareas 1 y 3; §6.2 resultado e impresión → Tareas 2 y 3; §6.3 contenido SEO → Tareas 1 y 3; §7 datos y precios → Tarea 1; §7.3 validación → Tareas 1 y 3; §8 lógica → Tarea 2; §9 integración → Tarea 3; §10 impresión → Tarea 3; §11 SEO → Tareas 1 y 3; §12 privacidad → Tarea 4; §13 verificación → Tareas 2, 3 y 4; §14 decisiones del constructor → Tareas 1 y 2.
- **Revisión de pasos:** cada paso deja un resultado comprobable; los tests fijan los valores exactos.
- **Consistencia de tipos:** `Food`, `Meal`, `Input`, `Plan`, `MealPlan` y los nombres de campo (`foodId`, `packPrice`, `packs`, `qtyStep`, `totals`, `menuCost`, `shoppingTotal`) coinciden entre tareas.
- **Review Focus:** los 5 puntos tienen test asignado (Tarea 2: 1, 4, 5; Tarea 3: 1, 2, 3, 4).
