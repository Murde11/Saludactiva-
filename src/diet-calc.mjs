// Lógica pura del generador de dieta personalizada (Colombia).
// Sin DOM ni dependencias: se puede probar en Node y reutilizar en el navegador.

export const SLOT_LABELS = {
  desayuno: 'Desayuno',
  media: 'Media mañana',
  almuerzo: 'Almuerzo',
  merienda: 'Merienda',
  cena: 'Cena',
};

export const MEAL_PLANS = {
  3: [['desayuno', 0.3], ['almuerzo', 0.4], ['cena', 0.3]],
  4: [['desayuno', 0.27], ['almuerzo', 0.38], ['merienda', 0.1], ['cena', 0.25]],
  5: [['desayuno', 0.25], ['media', 0.1], ['almuerzo', 0.35], ['merienda', 0.1], ['cena', 0.2]],
};

const DAY_NAMES = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const ACTIVITIES = [1.2, 1.375, 1.55, 1.725, 1.9];
const GOALS = ['perder', 'mantener', 'ganar'];
const DIETS = ['todo', 'vegetariano', 'sin-lactosa'];
const STORE_ORDER = ['D1', 'Ara', 'ambas'];
const STORE_LABELS = { D1: 'Tienda D1', Ara: 'Tienda Ara', ambas: 'En D1 o Ara' };
const KCAL_FACTOR = { perder: 0.8, mantener: 1, ganar: 1.12 };
const PROTEIN_FACTOR = { perder: 1.8, mantener: 1.6, ganar: 2.0 };
const FLOOR = { mujer: 1200, hombre: 1500 };

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const roundToStep = (v, step) => Number((Math.round(v / step) * step).toFixed(2));
const ceilToStep = (v, step) => Number((Math.ceil(v / step - 1e-9) * step).toFixed(2));
// Tope relajado para los ajustes: un paso extra sobre el máximo por comida.
const relaxedCap = (f) => Number((f.max + f.qtyStep).toFixed(2));
const toNumber = (v) => {
  if (typeof v === 'number') return v;
  if (typeof v !== 'string') return NaN;
  const t = v.trim().replace(',', '.');
  if (!t) return NaN;
  return Number(t);
};

function mulberry32(seed) {
  let a = (Number(seed) >>> 0) || 1;
  return function rng() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function validateInput(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const sexo = r.sexo;
  if (sexo !== 'mujer' && sexo !== 'hombre') return { ok: false, error: 'Selecciona tu sexo.' };
  const edad = toNumber(r.edad);
  if (!Number.isFinite(edad) || edad < 18 || edad > 80) return { ok: false, error: 'Introduce una edad entre 18 y 80 años.' };
  const peso = toNumber(r.peso);
  if (!Number.isFinite(peso) || peso < 40 || peso > 250) return { ok: false, error: 'Introduce un peso válido entre 40 y 250 kg.' };
  const altura = toNumber(r.altura);
  if (!Number.isFinite(altura) || altura < 130 || altura > 220) return { ok: false, error: 'Introduce una altura válida entre 130 y 220 cm.' };
  const actividad = toNumber(r.actividad);
  if (!ACTIVITIES.includes(actividad)) return { ok: false, error: 'Selecciona tu nivel de actividad.' };
  const objetivo = r.objetivo;
  if (!GOALS.includes(objetivo)) return { ok: false, error: 'Selecciona tu objetivo.' };
  const comidas = toNumber(r.comidas);
  if (![3, 4, 5].includes(comidas)) return { ok: false, error: 'Selecciona el número de comidas.' };
  const alimentacion = r.alimentacion;
  if (!DIETS.includes(alimentacion)) return { ok: false, error: 'Selecciona tu tipo de alimentación.' };
  return { ok: true, value: { sexo, edad, peso, altura, actividad, objetivo, comidas, alimentacion } };
}

export function calcTargets(input) {
  const { sexo, edad, peso, altura, actividad, objetivo } = input;
  const bmrRaw = 10 * peso + 6.25 * altura - 5 * edad + (sexo === 'hombre' ? 5 : -161);
  const tdeeRaw = bmrRaw * actividad;
  let kcal = Math.round((tdeeRaw * KCAL_FACTOR[objetivo]) / 10) * 10;
  const floor = FLOOR[sexo];
  const floorApplied = kcal < floor;
  if (floorApplied) kcal = floor;
  const protein = Math.round((peso * PROTEIN_FACTOR[objetivo]) / 5) * 5;
  const fat = Math.round((kcal * 0.27) / 9);
  const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
  return {
    bmr: Math.round(bmrRaw / 10) * 10,
    tdee: Math.round(tdeeRaw / 10) * 10,
    kcal,
    protein,
    fat,
    carbs,
    floorApplied,
  };
}

function makeItem(food, qty) {
  return {
    foodId: food.id,
    name: food.name,
    qty,
    qtyStep: food.qtyStep,
    kcal: qty * food.kcal,
    prot: qty * food.prot,
    carb: qty * food.carb,
    fat: qty * food.fat,
    cost: (qty / food.portionsPerPack) * food.packPrice,
  };
}

function newMealPlan(recipe, slot, factor, foodMap) {
  const meal = { slot, slotLabel: SLOT_LABELS[slot], mealId: recipe.meal.id, name: recipe.meal.name, prep: recipe.meal.prep || '', items: [], kcal: 0, prot: 0, carb: 0, fat: 0, cost: 0 };
  for (const it of recipe.meal.items) {
    const food = foodMap.get(it.food);
    const qty = clamp(roundToStep(it.qty * factor, food.qtyStep), food.min, food.max);
    meal.items.push(makeItem(food, qty));
  }
  recomputeMeal(meal);
  return meal;
}

function recomputeMeal(meal) {
  let kcal = 0, prot = 0, carb = 0, fat = 0, cost = 0;
  for (const it of meal.items) {
    kcal += it.kcal; prot += it.prot; carb += it.carb; fat += it.fat; cost += it.cost;
  }
  meal.kcal = kcal; meal.prot = prot; meal.carb = carb; meal.fat = fat; meal.cost = cost;
}

function recomputeDay(day, foodMap) {
  let kcal = 0, prot = 0, carb = 0, fat = 0, cost = 0;
  for (const meal of day.meals) {
    for (const it of meal.items) {
      const food = foodMap.get(it.foodId);
      const fresh = makeItem(food, it.qty);
      Object.assign(it, fresh);
    }
    recomputeMeal(meal);
    kcal += meal.kcal; prot += meal.prot; carb += meal.carb; fat += meal.fat; cost += meal.cost;
  }
  day.totals = { kcal, prot, carb, fat, cost };
}

function recipeInfo(meal, foodMap) {
  let kcal = 0, prot = 0, carb = 0, fat = 0, primary = null;
  for (const it of meal.items) {
    const food = foodMap.get(it.food);
    kcal += it.qty * food.kcal;
    prot += it.qty * food.prot;
    carb += it.qty * food.carb;
    fat += it.qty * food.fat;
    if (food.group === 'proteina' && (!primary || it.qty * food.prot > primary.prot)) {
      primary = { id: food.id, prot: it.qty * food.prot };
    }
  }
  return { meal, kcal, prot, carb, fat, density: kcal > 0 ? prot / kcal : 0, primary: primary ? primary.id : null };
}

function eligibleRecipes(data, foodMap, slot, alimentacion) {
  const tag = alimentacion === 'todo' ? null : alimentacion;
  return data.meals
    .filter((m) => m.slots.includes(slot) && (!tag || m.items.every((it) => foodMap.get(it.food).tags.includes(tag))))
    .map((m) => recipeInfo(m, foodMap));
}

function pickRecipe(rng, slot, eligible, history, lunchPrimary) {
  let list = eligible.filter((r) => !history.includes(r.meal.id));
  if (!list.length) list = eligible.slice();
  if (slot === 'cena' && lunchPrimary) {
    const different = list.filter((r) => r.primary !== lunchPrimary);
    if (different.length) list = different;
  }
  const ranked = list.slice().sort((a, b) => (b.density - a.density) || a.meal.id.localeCompare(b.meal.id));
  const top = Math.max(2, Math.ceil(ranked.length / 3));
  const pool = ranked.slice(0, Math.min(top, ranked.length));
  let idx = Math.floor(rng() * pool.length);
  if (idx >= pool.length) idx = pool.length - 1;
  return pool[idx];
}

// Ajusta las calorías del día: si sobran, recorta primero los alimentos con menos
// proteína por caloría (grasas, dulces, frutas, verduras, carbohidratos y proteínas
// poco densas) para conservar la mayor proteína posible. Si faltan, añade primero
// los alimentos poco densos en proteína (carbohidratos y grasas), salvo que la
// proteína esté por debajo del mínimo indicado. Respeta ese mínimo de proteína.
function adjustKcal(day, foodMap, targetKcal, maxPasses = 60, minProtein = 0, opts = {}) {
  const { skipProtein = false } = opts;
  for (let pass = 0; pass < maxPasses; pass++) {
    const diff = targetKcal - day.totals.kcal;
    if (Math.abs(diff) / targetKcal <= 0.04) break;
    const options = [];
    for (const meal of day.meals) {
      for (const it of meal.items) {
        const f = foodMap.get(it.foodId);
        const cap = relaxedCap(f);
        if (diff > 0 && skipProtein && f.group === 'proteina') continue;
        if (diff > 0 && it.qty >= cap - 1e-9) continue;
        if (diff < 0 && it.qty <= f.min + 1e-9) continue;
        options.push({ it, f, cap, density: f.kcal > 0 ? f.prot / f.kcal : 0 });
      }
    }
    if (!options.length) break;
    const preferProtein = diff > 0 && minProtein > 0 && day.totals.prot < minProtein - 1e-9;
    const sign = (diff > 0 && preferProtein) ? -1 : 1;
    options.sort((a, b) => (sign * (a.density - b.density))
      || (b.it.qty * b.f.kcal - a.it.qty * a.f.kcal)
      || a.it.foodId.localeCompare(b.it.foodId));
    let applied = false;
    for (const { it, f, cap } of options) {
      const deltaQty = diff / f.kcal;
      const raw = roundToStep(it.qty + deltaQty, f.qtyStep);
      let q = diff > 0 ? clamp(raw, f.min, cap) : clamp(raw, f.min, it.qty);
      if (f.group === 'proteina' && diff < 0 && minProtein > 0) {
        // No bajar la proteína por debajo del mínimo: recortar solo lo permitido.
        const maxDrop = day.totals.prot - minProtein;
        if (maxDrop <= 1e-9) continue;
        const minQtyForProt = ceilToStep(it.qty - maxDrop / f.prot, f.qtyStep);
        if (minQtyForProt > q) q = clamp(minQtyForProt, f.min, it.qty);
      }
      if (Math.abs(q - it.qty) > 1e-9) {
        it.qty = q;
        applied = true;
        break;
      }
    }
    if (!applied) break;
    recomputeDay(day, foodMap);
  }
}

// Refuerza la proteína subiendo los alimentos proteicos con más margen (límite relajado).
function boostProtein(day, foodMap, targetProtein, aim = 0.95, maxPasses = 6) {
  for (let pass = 0; pass < maxPasses; pass++) {
    const goal = aim * targetProtein;
    if (day.totals.prot >= goal - 1e-9) break;
    const deficit = goal - day.totals.prot;
    const options = [];
    for (const meal of day.meals) {
      for (const it of meal.items) {
        const f = foodMap.get(it.foodId);
        if (f.group !== 'proteina') continue;
        const cap = relaxedCap(f);
        if (it.qty >= cap - 1e-9) continue;
        options.push({ it, f, cap });
      }
    }
    if (!options.length) break;
    // Primero los alimentos con más proteína por caloría (soya, huevo, lentejas…).
    options.sort((a, b) => ((b.f.prot / b.f.kcal) - (a.f.prot / a.f.kcal)) || (b.it.prot - a.it.prot) || a.it.foodId.localeCompare(b.it.foodId));
    let applied = false;
    for (const { it, f, cap } of options) {
      const perStep = f.prot * f.qtyStep;
      if (perStep <= 0) continue;
      const steps = Math.max(1, Math.ceil(deficit / perStep - 1e-9));
      const q = clamp(roundToStep(it.qty + steps * f.qtyStep, f.qtyStep), f.min, cap);
      if (q > it.qty + 1e-9) {
        it.qty = q;
        applied = true;
        break;
      }
    }
    if (!applied) break;
    recomputeDay(day, foodMap);
  }
}

// Si el menú se pasa del objetivo de proteína (p. ej. perfiles de bajo peso y
// muchas calorías), reduce las proteínas menos densas hasta acercarlo y repone
// las calorías con carbohidratos y grasas, sin volver a añadir proteína.
function capProtein(day, foodMap, targetProtein, targetKcal, maxRatio = 1.08, maxPasses = 40) {
  const maxProt = targetProtein * maxRatio;
  for (let pass = 0; pass < maxPasses; pass++) {
    const excess = day.totals.prot - maxProt;
    if (excess <= 1e-9) break;
    const options = [];
    for (const meal of day.meals) {
      for (const it of meal.items) {
        const f = foodMap.get(it.foodId);
        if (f.group !== 'proteina' || it.qty <= f.min + 1e-9) continue;
        options.push({ it, f, density: f.kcal > 0 ? f.prot / f.kcal : 0 });
      }
    }
    if (!options.length) break;
    options.sort((a, b) => (a.density - b.density) || (b.it.qty * b.f.kcal - a.it.qty * a.f.kcal) || a.it.foodId.localeCompare(b.it.foodId));
    let trimmed = false;
    for (const { it, f } of options) {
      const steps = Math.max(1, Math.floor(excess / (f.prot * f.qtyStep) + 1e-9));
      let q = Math.max(f.min, Number((it.qty - steps * f.qtyStep).toFixed(2)));
      // Nunca recortar por debajo del 90 % del objetivo de proteína.
      const floorProt = targetProtein * 0.9;
      const maxDrop = day.totals.prot - floorProt;
      if (maxDrop <= 1e-9) break;
      const minQtyForFloor = ceilToStep(it.qty - maxDrop / f.prot, f.qtyStep);
      if (minQtyForFloor > q) q = clamp(minQtyForFloor, f.min, it.qty);
      if (q < it.qty - 1e-9) {
        it.qty = q;
        trimmed = true;
        break;
      }
    }
    if (!trimmed) break;
    recomputeDay(day, foodMap);
    adjustKcal(day, foodMap, targetKcal, 40, 0, { skipProtein: true });
  }
}

function buildShopping(days, foodMap) {
  const totals = new Map();
  for (const day of days) {
    for (const meal of day.meals) {
      for (const it of meal.items) totals.set(it.foodId, (totals.get(it.foodId) || 0) + it.qty);
    }
  }
  const groups = new Map();
  for (const [foodId, totalQty] of totals) {
    const f = foodMap.get(foodId);
    const packs = Math.max(1, Math.ceil(totalQty / f.portionsPerPack - 0.05));
    const cost = packs * f.packPrice;
    if (!groups.has(f.store)) groups.set(f.store, []);
    groups.get(f.store).push({ foodId, name: f.name, packs, pack: f.pack, packPrice: f.packPrice, cost });
  }
  const shopping = [];
  for (const key of STORE_ORDER) {
    const items = groups.get(key);
    if (!items || !items.length) continue;
    items.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    const total = items.reduce((s, it) => s + it.cost, 0);
    shopping.push({ key, label: STORE_LABELS[key], items, total });
  }
  return shopping;
}

export function buildMenu(data, input, seed = 1) {
  const foodMap = new Map(data.foods.map((f) => [f.id, f]));
  const targets = calcTargets(input);
  const plan = MEAL_PLANS[input.comidas] || MEAL_PLANS[4];
  const rng = mulberry32(seed);
  const history = {};
  for (const [slot] of plan) history[slot] = [];
  const eligibleCache = {};
  const days = [];

  for (let d = 0; d < 7; d++) {
    const day = { index: d, name: DAY_NAMES[d], meals: [], totals: { kcal: 0, prot: 0, carb: 0, fat: 0, cost: 0 } };
    let lunchPrimary = null;
    for (const [slot, share] of plan) {
      if (!eligibleCache[slot]) eligibleCache[slot] = eligibleRecipes(data, foodMap, slot, input.alimentacion);
      const recipe = pickRecipe(rng, slot, eligibleCache[slot], history[slot], slot === 'cena' ? lunchPrimary : null);
      history[slot].push(recipe.meal.id);
      if (history[slot].length > 3) history[slot].shift();
      if (slot === 'almuerzo') lunchPrimary = recipe.primary;
      const mealTargetKcal = targets.kcal * share;
      const factor = mealTargetKcal / recipe.kcal;
      day.meals.push(newMealPlan(recipe, slot, factor, foodMap));
    }
    recomputeDay(day, foodMap);

    const dayTargetKcal = targets.kcal;
    const minProtein = 0.9 * targets.protein;
    adjustKcal(day, foodMap, dayTargetKcal, 40, minProtein);
    for (let cycle = 0; cycle < 3; cycle++) {
      if (day.totals.prot >= minProtein - 1e-9) break;
      boostProtein(day, foodMap, targets.protein, 0.93, 4);
      adjustKcal(day, foodMap, dayTargetKcal, 40, minProtein);
    }
    // Evita pasarse mucho del objetivo de proteína (objetivo ±10 %).
    capProtein(day, foodMap, targets.protein, dayTargetKcal, 1.08);
    // Ajuste final de calorías tras reforzar la proteína.
    adjustKcal(day, foodMap, dayTargetKcal, 40, minProtein);
    // Si el objetivo de proteína no cabe sin pasarse más de un 5 % de kcal
    // (p. ej. perfiles vegetarianos con objetivo alto), se prioriza la energía
    // y se recorta la proteína lo justo; el resultado muestra la media real.
    if (day.totals.kcal > dayTargetKcal * 1.05) {
      adjustKcal(day, foodMap, dayTargetKcal, 40, 0);
    }
    days.push(day);
  }

  const sum = { kcal: 0, prot: 0, carb: 0, fat: 0, cost: 0 };
  for (const day of days) for (const k of Object.keys(sum)) sum[k] += day.totals[k];
  const avg = { kcal: sum.kcal / 7, prot: sum.prot / 7, carb: sum.carb / 7, fat: sum.fat / 7, cost: sum.cost / 7 };
  const menuCost = sum.cost;
  const shopping = buildShopping(days, foodMap);
  const shoppingTotal = shopping.reduce((s, g) => s + g.total, 0);

  return {
    seed,
    input,
    targets: { kcal: targets.kcal, protein: targets.protein, fat: targets.fat, carbs: targets.carbs, floorApplied: targets.floorApplied },
    days,
    avg,
    menuCost,
    shoppingTotal,
    shopping,
  };
}

export function formatCOP(n) {
  const value = Number.isFinite(n) ? n : 0;
  const rounded = Math.round(value / 100) * 100;
  try {
    if (typeof Intl !== 'undefined' && Intl && typeof Intl.NumberFormat === 'function') {
      const s = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(rounded);
      return s.replace(/\s/g, ' ');
    }
  } catch {
    // Sin Intl utilizable: se usa el respaldo manual.
  }
  const digits = String(Math.abs(Math.round(rounded))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${rounded < 0 ? '-' : ''}$ ${digits}`;
}

export function formatQty(qty) {
  if (!Number.isFinite(qty) || qty <= 0) return '0';
  const rounded = Math.round(qty * 4) / 4;
  if (Math.abs(qty - rounded) < 1e-9) {
    const whole = Math.floor(rounded + 1e-9);
    const frac = Math.round((rounded - whole) * 4);
    const symbol = ['', '¼', '½', '¾'][frac];
    if (whole === 0) return symbol || '0';
    return frac === 0 ? String(whole) : `${whole} ${symbol}`;
  }
  return String(Math.round(qty * 100) / 100).replace('.', ',');
}
