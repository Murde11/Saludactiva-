// Interfaz del generador de dieta personalizada (Colombia).
// Módulo ES que solo se carga en /herramientas/generador-dieta-personalizada.html.
import { validateInput, buildMenu, formatCOP, formatQty } from './diet-calc.js';

const GOAL_LABELS = { perder: 'Perder grasa', mantener: 'Mantener peso', ganar: 'Ganar músculo' };
const DIET_LABELS = { todo: 'Como de todo', vegetariano: 'Vegetariano', 'sin-lactosa': 'Sin lactosa' };

function esc(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function round(n) {
  return Math.round(Number.isFinite(n) ? n : 0);
}

function fmtDateEs(iso) {
  try {
    return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T12:00:00Z'));
  } catch {
    return iso;
  }
}

function mealHtml(m) {
  const items = m.items
    .map((it) => `<li><span>${esc(formatQty(it.qty))} × ${esc(it.name)}</span><span>${round(it.kcal)} kcal</span></li>`)
    .join('');
  return `<div class="diet-meal">
  <div class="diet-meal-top"><span class="diet-slot">${esc(m.slotLabel)}</span><strong>${esc(m.name)}</strong><span class="diet-meal-kcal">${round(m.kcal)} kcal</span></div>
  <ul class="diet-items">${items}</ul>
  ${m.prep ? `<p class="diet-prep">${esc(m.prep)}</p>` : ''}
  <p class="diet-meal-meta">Proteína ${round(m.prot)} g · Costo aprox. ${formatCOP(m.cost)}</p>
</div>`;
}

function dayHtml(day) {
  return `<article class="diet-day">
  <header class="diet-day-head"><h4>${esc(day.name)}</h4><span class="diet-day-total">${round(day.totals.kcal)} kcal · ${formatCOP(day.totals.cost)}</span></header>
  ${day.meals.map(mealHtml).join('')}
</article>`;
}

function shoppingHtml(plan, data) {
  const groups = plan.shopping
    .map((g) => `<div class="diet-store">
    <h4>${esc(g.label)} <span>${formatCOP(g.total)}</span></h4>
    <ul>${g.items
      .map((it) => `<li><span><strong>${esc(it.name)}</strong> — ${it.packs} × ${esc(it.pack)}</span><span>${formatCOP(it.packPrice)} c/u · ${formatCOP(it.cost)}</span></li>`)
      .join('')}</ul>
  </div>`)
    .join('');
  return `<section class="diet-shopping" aria-label="Lista de compras semanal">
  <h3>Lista de compras semanal</h3>
  <p>Agrupada por tienda. Las cantidades se redondean hacia arriba a paquetes completos; lo que sobra queda para la siguiente semana.</p>
  ${groups}
  <p class="diet-shopping-total"><span>Total de la lista (paquetes completos)</span><strong>${formatCOP(plan.shoppingTotal)}</strong></p>
</section>`;
}

function resultHtml(plan, data, input) {
  const t = plan.targets;
  const a = plan.avg;
  const proteinShort = a.prot < 0.9 * t.protein;
  const kcalOff = Math.abs(a.kcal - t.kcal) / t.kcal > 0.10;
  const kpis = [
    ['Energía al día', `${round(t.kcal)} kcal`, `media real ${round(a.kcal)} kcal`],
    ['Proteína', `${t.protein} g`, `media real ${round(a.prot)} g`],
    ['Carbohidratos', `${t.carbs} g`, `media real ${round(a.carb)} g`],
    ['Grasas', `${t.fat} g`, `media real ${round(a.fat)} g`],
    ['Costo del menú (7 días)', formatCOP(plan.menuCost), `≈ ${formatCOP(a.cost)} al día`],
    ['Lista de compras', formatCOP(plan.shoppingTotal), 'paquetes completos'],
  ]
    .map(([label, value, detail]) => `<div class="diet-kpi"><span>${label}</span><strong>${value}</strong><small>${detail}</small></div>`)
    .join('');

  return `<div class="diet-head">
  <div>
    <p class="res-label">Tu menú semanal</p>
    <h2 class="diet-title">Plan de 7 días</h2>
    <p class="diet-sub">${GOAL_LABELS[input.objetivo]} · ${input.comidas} comidas al día · ${DIET_LABELS[input.alimentacion]}</p>
  </div>
  <div class="diet-actions">
    <button class="btn btn-accent" type="button" data-diet-action="regen">Otro menú</button>
    <button class="btn btn-ghost" type="button" data-diet-action="print">Imprimir / Guardar en PDF</button>
  </div>
</div>
${t.floorApplied ? `<p class="diet-note">Para tu objetivo, la estimación quedaba por debajo del mínimo de seguridad (1.200 kcal en mujeres, 1.500 kcal en hombres), así que ajustamos el plan a ese mínimo. No es una recomendación para bajar más rápido: si quieres perder grasa, busca acompañamiento profesional.</p>` : ''}
${kcalOff ? `<p class="diet-note diet-note-warn">Con tus datos, el menú queda en ${round(a.kcal)} kcal al día frente a un objetivo de ${round(t.kcal)} kcal. Puedes ajustar las porciones o consultar a un profesional.</p>` : ''}
${proteinShort ? `<p class="diet-note diet-note-warn">Con tus datos y el tipo de alimentación elegido no se alcanza el 90 % del objetivo de proteína. El menú prioriza acercarse a tu objetivo de energía y muestra la proteína real (${round(a.prot)} g de ${t.protein} g al día). Si quieres más proteína, puedes elegir «Como de todo» o consultar a un profesional.</p>` : ''}
<div class="diet-kpis">${kpis}</div>
<p class="diet-note">Los objetivos de energía y proteína son orientativos. El menú muestra la media real de los 7 días; las grasas y los carbohidratos se muestran como referencia. Los costos son estimaciones con precios de referencia.</p>
<section class="diet-section" aria-label="Menú de la semana">
  <h3>Menú de la semana</h3>
  ${plan.days.map(dayHtml).join('')}
</section>
${shoppingHtml(plan, data)}
<div class="diet-disclaimer">
  <p><strong>Importante:</strong> este menú es una orientación educativa para adultos sanos y no sustituye la valoración de un médico o nutricionista dietista. No está diseñado para embarazo, lactancia, menores de edad ni para personas con diabetes, enfermedad renal u otras condiciones que requieran un plan individual. No promete resultados concretos de peso.</p>
  <p><strong>Precios:</strong> valores de referencia típicos de tiendas D1 y Ara en Colombia; varían según la ciudad, la tienda y la fecha.</p>
</div>
<p class="diet-print-foot">Precios de referencia D1/Ara — actualizado el ${esc(fmtDateEs(data.updated))} · SaludActiva</p>`;
}

function initDiet() {
  const dataEl = document.getElementById('dieta-data');
  const form = document.querySelector('form[data-calc="dieta"]');
  const result = document.getElementById('dieta-resultado');
  if (!dataEl || !form || !result) return;
  let data;
  try {
    data = JSON.parse(dataEl.textContent);
  } catch {
    return;
  }
  const errorBox = form.querySelector('.calc-error');

  const readForm = () => {
    const val = (name) => {
      const el = form.querySelector(`[name="${name}"]`);
      return el ? el.value : '';
    };
    return {
      sexo: val('sexo'),
      edad: val('edad'),
      peso: val('peso'),
      altura: val('altura'),
      actividad: val('actividad'),
      objetivo: val('objetivo'),
      comidas: val('comidas'),
      alimentacion: val('alimentacion'),
    };
  };

  const hideResult = () => {
    result.classList.remove('show');
    result.innerHTML = '';
    document.body.classList.remove('diet-has-result');
  };

  const showError = (message) => {
    if (errorBox) {
      errorBox.textContent = message;
      errorBox.classList.add('show');
    }
    hideResult();
  };

  const render = (input) => {
    const seed = Math.floor(Math.random() * 1e9);
    const plan = buildMenu(data, input, seed);
    result.innerHTML = resultHtml(plan, data, input);
    result.classList.add('show');
    document.body.classList.add('diet-has-result');
    if (typeof result.scrollIntoView === 'function') result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const onSubmit = () => {
    const v = validateInput(readForm());
    if (!v.ok) {
      showError(v.error);
      return;
    }
    if (errorBox) {
      errorBox.classList.remove('show');
      errorBox.textContent = '';
    }
    render(v.value);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    onSubmit();
  });

  form.addEventListener('reset', () => {
    if (errorBox) {
      errorBox.classList.remove('show');
      errorBox.textContent = '';
    }
    hideResult();
  });

  result.addEventListener('click', (e) => {
    const btn = e.target && typeof e.target.closest === 'function' ? e.target.closest('[data-diet-action]') : null;
    if (!btn) return;
    const action = btn.getAttribute('data-diet-action');
    if (action === 'regen') onSubmit();
    else if (action === 'print' && typeof window !== 'undefined' && typeof window.print === 'function') window.print();
  });
}

if (typeof document !== 'undefined') initDiet();
