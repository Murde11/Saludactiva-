# Plan de implementación: tema oscuro neutro y animaciones

> **Para quien ejecuta:** implementa tarea por tarea, en orden, con commits frecuentes. Sigue el diseño acordado en `docs/superpowers/specs/2027-01-01-tema-oscuro-animaciones-design.md` (opción A, grafito cálido).

**Objetivo:** pasar las 29 páginas de SaludActiva a un tema oscuro de tonos neutros cálidos y añadir animaciones sutiles de entrada, scroll y hover sin tocar contenido, SEO, privacidad ni la lógica de calculadoras y dieta.

**Arquitectura:** el sitio se genera estáticamente con `node build.mjs` (`src/templates.mjs` produce el HTML, `src/styles.css` y `src/app.js` se copian a `dist/assets/` con hash de caché). No hay framework ni dependencias de runtime. Los cambios viven en tres archivos (`src/styles.css`, `src/app.js`, `src/templates.mjs`) más configuración (`site.config.mjs`, `build.mjs`).

**Stack:** HTML estático, CSS moderno sin preprocesador, JavaScript ES5 dentro de un IIFE, Node 22 para build y tests (`npm test` → `scripts/check.mjs` + `scripts/test-diet.mjs`), harness DOM con `linkedom` fuera del repo.

**Principio de compatibilidad:** el tema oscuro es el único tema; no hay selector claro/oscuro. Las animaciones solo usan `transform` y `opacity`, se desactivan con `prefers-reduced-motion: reduce` y el contenido nunca queda oculto si JS falla.

---

## Tarea 1: Color de tema e identificación del manifest

**Archivos:** `site.config.mjs`, `build.mjs`

1. En `site.config.mjs`, cambiar `themeColor: '#128a63'` por `themeColor: '#0d0f0e'`.
2. En `build.mjs`, en `site.webmanifest`, cambiar `background_color: '#f5faf7'` por `background_color: '#0d0f0e'`.
3. Ejecutar `node build.mjs` y comprobar:
   - `grep -o '<meta name="theme-color" content="[^"]*"' dist/index.html` → `#0d0f0e`.
   - `grep background_color dist/site.webmanifest` → `#0d0f0e`.
4. Commit: `Tema oscuro: color de tema y fondo del manifest`.

---

## Tarea 2: Reescribir `src/styles.css` con la paleta oscura neutra

**Archivo:** `src/styles.css` (sustitución completa del archivo).

**Tokens exactos en `:root`:**

| Token | Valor | Uso |
|-------|-------|-----|
| `--bg` | `#0d0f0e` | Fondo general |
| `--bg-soft` | `#111413` | Franjas y cabecera |
| `--card` | `#181b19` | Tarjetas y paneles |
| `--card-2` | `#1f2321` | Superficies elevadas, inputs, hover |
| `--ink` | `#f2f1ec` | Texto principal |
| `--ink-soft` | `#c9c8c2` | Texto secundario |
| `--muted` | `#9a9b94` | Texto atenuado |
| `--line` | `rgba(255,255,255,.10)` | Bordes |
| `--line-strong` | `rgba(255,255,255,.18)` | Bordes en hover/foco |
| `--accent` | `#d9cbb8` | Acento arena |
| `--accent-strong` | `#efe4d4` | Hover de acento |
| `--accent-soft` | `rgba(217,203,184,.12)` | Fondos de acento tenues |
| `--accent-ink` | `#141513` | Texto sobre acento |
| `--danger` | `#e08b8b` | Errores y avisos fuertes |
| `--danger-bg` | `rgba(224,139,139,.12)` | Fondo de error/aviso |
| `--warn` | `#d8b27a` | Avisos |
| `--warn-bg` | `rgba(216,178,122,.12)` | Fondo de aviso |
| `--info` | `#a7b8c9` | Información |
| `--info-bg` | `rgba(167,184,201,.12)` | Fondo de información |
| `--ok` | `#a9c9b4` | Éxito |
| `--radius`, `--radius-sm`, `--shadow`, `--shadow-lg`, `--font`, `--wrap` | se conservan | — |

Añadir `color-scheme: dark` en `:root`.

**Colores de categoría (cover y tile):** tonos apagados cálidos que mantienen diferenciación:
- `.cat-entrenamiento { --c1: #4f6b5c; --c2: #1d2a23; }`
- `.cat-nutricion { --c1: #a08464; --c2: #3a2d1f; }`
- `.cat-perdida-de-peso { --c1: #5f7387; --c2: #1f2a35; }`
- `.cat-bienestar { --c1: #85728f; --c2: #2d2433; }`
- Valor por defecto de `--c1/--c2`: `#5a5f59` / `#242723`.

**Reglas de sustitución por sección** (mantener todos los selectores y layouts actuales; solo cambian colores, sombras y algún detalle):

1. **Base:** `body` con `background: var(--bg); color: var(--ink)`. Enlaces `var(--accent)`; `:hover` `var(--accent-strong)`. Encabezados y `strong` en `var(--ink)`. `:focus-visible` con `outline: 3px solid var(--accent)`. Selección `::selection` con fondo `var(--accent)` y texto `var(--accent-ink)`. Fondo decorativo sutil en `body` con `radial-gradient` apenas visible (sin animación).
2. **Cabecera:** fondo `rgba(13,15,14,.82)` + blur; marca en `var(--ink)`, subtítulo en `var(--muted)`; enlaces de nav en `var(--ink-soft)`, hover con `background: var(--accent-soft); color: var(--ink)`, activo en `var(--accent)`; CTA de nav con `background: var(--accent); color: var(--accent-ink)`. Menú móvil desplegable con `background: var(--card); border: 1px solid var(--line-strong)`.
3. **Botones:** `.btn-primary` con `background: var(--accent); color: var(--accent-ink)` y sombra cálida; hover `background: var(--accent-strong)`. `.btn-accent` igual (arena) y `.btn-ghost` con `background: transparent; color: var(--ink); border-color: var(--line-strong)`, hover `background: var(--card-2); border-color: var(--accent)`.
4. **Hero:** `.hero-panel` con `background: linear-gradient(160deg, #1b1f1d, #141716 62%, #23211d)`, borde `var(--line)`, texto claro; `.panel-ico` con `background: var(--accent); color: var(--accent-ink)`; textos secundarios en `#b5b3ac`; `.panel-list a` translúcido blanco al 6 % y hover al 12 %. `.hero h1 em` en `var(--accent)` con subrayado degradado `rgba(217,203,184,.28)`.
5. **Tarjetas, categorías, herramientas, CTA:** `.card`, `.featured-card`, `.cat-tile`, `.tool-card` con `background: var(--card); border: 1px solid var(--line); box-shadow` oscura. Títulos en `var(--ink)`, chips con `background: var(--accent-soft); color: var(--accent)`. `.tool-card .tool-ico` con `background: var(--accent-soft); color: var(--accent)`. `.cta-band` con el mismo degradado oscuro del panel y botón arena; sin restos verdes.
6. **Artículos:** `.table-wrap` con `background: var(--card)` y cabecera de tabla `background: var(--card-2); color: var(--ink-soft)`. Callouts con fondos oscuros teñidos: normal `var(--accent-soft)` + borde izquierdo `var(--accent)`; `.warn` con `var(--warn-bg)` y borde `var(--warn)`; `.danger` con `var(--danger-bg)` y borde `var(--danger)`; `.info` con `var(--info-bg)` y borde `var(--info)`; títulos de cada callout en el tono correspondiente claro. `.keypoints`, `.faq details`, `.author-box`, `.side-card` con `background: var(--card)` y bordes `var(--line)`; `.author-avatar` con degradado neutro y texto oscuro; `.disclaimer` con `background: var(--card-2); color: var(--muted)`. `.side-tools a` con `background: var(--card-2); color: var(--ink-soft)`, hover `background: var(--accent-soft); color: var(--ink)`.
7. **Anuncios:** placeholder con `border: 1.5px dashed var(--line-strong); background: var(--bg-soft); color: var(--muted)`.
8. **Calculadoras y formularios:** `.calc`, `.contact-card` con `background: var(--card)`. Inputs/select/textarea con `background: var(--bg-soft); border: 1.5px solid var(--line-strong); color: var(--ink)`; placeholder en `var(--muted)`; focus con `border-color: var(--accent)` y `box-shadow: 0 0 0 3px var(--accent-soft)`; icono del `select` con trazo `%239a9b94`. `.calc-result` con degradado oscuro (`#1c201e → #121514`), borde `var(--line)`, texto `#d9d7d0`; `.res-label` y `.res-unit` en `#a9a79f`; insignias: `.ok` arena/texto oscuro, `.warn` con `background: var(--warn); color: #2a1c08`, `.danger` con `background: var(--danger); color: #2c1010`; `.res-item` translúcido blanco al 5 % con borde `var(--line)`; `.calc-error` con `background: var(--danger-bg); color: var(--danger)`. `.contact-item .ico` con `background: var(--accent-soft); color: var(--accent)`. `.form-status` en `var(--ok)`.
9. **Legal:** `.legal-updated` con `background: var(--accent-soft); color: var(--accent)`.
10. **Pie:** `.site-footer` con `background: #0a0c0b; border-top: 1px solid var(--line)`, textos en `var(--muted)` / `var(--ink-soft)`, títulos `var(--ink)`, hover de enlaces en `var(--accent)`, subtítulo de marca en `var(--accent)`.
11. **Cookies:** `.cookie-banner` con `background: var(--card); border: 1px solid var(--line-strong)`.
12. **404:** `.error-code` en `var(--accent)`.
13. **Dieta:** adaptar los estilos `.diet-*` al fondo oscuro: textos del panel en `#d9d7d0`, etiquetas en `#a9a79f`, `.diet-day` con `background: var(--card); color: var(--ink)` y borde `var(--line)`, títulos `var(--ink)` y acentos en `var(--accent)`; `.diet-slot` con `background: var(--accent-soft); color: var(--accent)`; `.diet-store` y `.diet-disclaimer` translúcidos blancos al 5 % con borde `var(--line)`; `.diet-store h4 span`, `.diet-shopping-total strong` en `var(--accent)`; `.diet-note-warn` en `var(--warn)`.
14. **Impresión:** conservar íntegras las reglas `@media print` (incluido el bloque `body.diet-has-result`) y el `@media (prefers-reduced-motion: reduce)` existente.

**Verificación de cobertura:** tras reescribir, ejecutar el script de cobertura de clases (todas las clases de `dist/*.html` y `dist/assets/*.js` deben aparecer en `src/styles.css`; la línea base es 145 clases y 0 ausentes). No debe quedar ningún `#fff`/`#ffffff` usado como fondo de superficies ni ningún `var(--green-` / `var(--lime` en el archivo.

Commit: `Tema oscuro: paleta grafito cálido en todos los componentes`.

---

## Tarea 3: Animaciones en `src/styles.css`

Añadir al final del archivo (antes de impresión) un bloque `/* ---------- Movimiento ---------- */`:

1. **Keyframes:** `rise-in` (`opacity: 0; translateY(14px)` → `opacity: 1; none`), `drift-a` (desplazamiento/scale del halo), `drift-b`, `fade-in`.
2. **Entrada de hero y cabeceras de página** (solo dentro de `@media (prefers-reduced-motion: no-preference)`): aplicar `animation: rise-in .8s cubic-bezier(.22,.61,.36,1) both` a `.hero .eyebrow`, `.hero h1`, `.hero-lead`, `.hero-actions`, `.hero-trust`, `.hero-panel` con retardos escalonados `60ms, 120ms, 200ms, 280ms, 360ms, 240ms`; y a `.article-hero-inner > *`, `.tool-hero > .container > *`, `.page-hero > .container > *` con retardos `0ms, 80ms, 160ms, 240ms` usando `:nth-child`.
3. **Halo ambiental:** `.hero::before` y `.hero::after` como manchas radiales cálidas (`rgba(217,203,184,.16)` y `rgba(154,155,148,.10)`), con animaciones lentas `drift-a 22s ease-in-out infinite alternate` y `drift-b 28s ...`; bajo `prefers-reduced-motion` quedan estáticas (sin animación).
4. **Revelado al scroll:** solo cuando `html.reveal-ready` exista (lo añade JS):
   ```css
   .reveal-ready .reveal { opacity: 0; transform: translateY(16px);
     transition: opacity .7s cubic-bezier(.22,.61,.36,1) var(--reveal-delay, 0ms),
                 transform .7s cubic-bezier(.22,.61,.36,1) var(--reveal-delay, 0ms); }
   .reveal-ready .reveal.is-visible { opacity: 1; transform: none; }
   ```
   JS retira las clases `reveal` e `is-visible` al terminar la transición para no interferir con los `transform` de hover.
5. **Barra de progreso de lectura:** `.read-progress { position: fixed; inset: 0 0 auto 0; height: 2px; z-index: 200; pointer-events: none; }` y `.read-progress span { display: block; height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent-strong)); transform: scaleX(0); transform-origin: 0 50%; }`; clase `html.has-progress` o estilo inline puesto por JS.
6. **Cabecera con scroll:** `.site-header.is-scrolled { background: rgba(13,15,14,.94); box-shadow: 0 10px 30px -18px rgba(0,0,0,.8); }` con `transition: background .25s ease, box-shadow .25s ease`.
7. **Hover y foco:** transiciones en `.card`, `.tool-card`, `.cat-tile`, `.btn`, `.nav-links a`, `.side-tools a`, `.footer-col a`, `.card-title a` (color), `.faq summary::after` (giro/color), `.diet-actions .btn`; `.card:hover .card-cover::before { transform: scale(1.18); }`; `.card-cover::before` con `transition: transform .5s ease`; `.tool-card:hover .tool-ico { transform: translateY(-2px) scale(1.04); }`; `.btn:hover { transform: translateY(-2px); }`; `.btn:active { transform: translateY(0); }`; enlaces dentro de `.prose` con `text-decoration-color` transicionado.
8. **Reduced motion:** ampliar el bloque existente para incluir `.reveal-ready .reveal { opacity: 1 !important; transform: none !important; }`, `.read-progress { display: none; }` y `animation: none !important` ya existente.
9. **Impresión:** añadir a `@media print`: `.read-progress, .skip-link { display: none !important; }` y `.reveal-ready .reveal { opacity: 1 !important; transform: none !important; }`.

**Verificación:** `node --check` no aplica a CSS; comprobar que `prefers-reduced-motion` aparece al menos 3 veces y que `@media print` conserva las reglas de dieta.

Commit: `Tema oscuro: animaciones de entrada, scroll y hover accesibles`.

---

## Tarea 4: Barra de progreso y módulo de movimiento en JS

**Archivos:** `src/templates.mjs`, `src/app.js`

1. En `header()` de `src/templates.mjs`, como primer hijo de `<header class="site-header">`, añadir:
   ```html
   <div class="read-progress" aria-hidden="true"><span data-read-progress></span></div>
   ```
2. En `src/app.js`, antes del cierre del IIFE, añadir la sección `/* ---------- Movimiento e interfaz ---------- */`:
   - Detectar preferencias: `var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;`
   - **Cabecera y progreso:** función `updateScrollUI()` que alterna `is-scrolled` en `.site-header` según `window.scrollY > 8` y escala `[data-read-progress]` con `scaleX(progreso)` donde el progreso es `min(1, scrollY / (documentElement.scrollHeight - innerHeight))` (0 si el denominador es ≤ 0). Llamada inicial + listeners `scroll` (pasivo) y `resize`, agrupados con `requestAnimationFrame`. Sin barra si no existe el elemento o si `reduceMotion` (se deja en `scaleX(0)` y CSS la oculta).
   - **Revelado:** solo si `!reduceMotion && 'IntersectionObserver' in window`:
     - `document.documentElement.classList.add('reveal-ready')`.
     - Selector de objetivos: `.section-head, .card, .featured-card, .cat-tile, .tool-card, .cta-band, .author-box, .keypoints, .faq details, .side-card, .calc, .contact-card, .contact-aside > *, .related .card`. Excluir cualquier elemento dentro de `.calc-result` y los que ya estén dentro de `.hero` (el hero ya anima por CSS).
     - Para cada objetivo con `rect.top > window.innerHeight * 0.92` (fuera de la vista inicial): añadir clase `reveal`, calcular `--reveal-delay` como `(índice entre hermanos objetivos % 5) * 60ms`, observar con `rootMargin: '0px 0px -8% 0px', threshold: 0.05`.
     - Al intersecar: añadir `is-visible`, dejar de observar y programar con `setTimeout` la limpieza (`reveal`, `is-visible`, `--reveal-delay`) a los `900ms + retraso`. Si el elemento ya está en vista, no se toca.
     - Fallback: si algo falla en la construcción del observer, retirar `reveal-ready` y las clases `reveal`.
   - Todo dentro de `try { ... } catch (e) { /* sin movimiento */ }` para no romper menú, cookies, calculadoras ni dieta.
3. `node --check src/app.js` debe pasar.

**Verificación:** tras `node build.mjs`, el HTML de cualquier página contiene `read-progress` una sola vez; el harness DOM existente (`/data/data/com.termux/files/usr/tmp/opencode/sa-test/test-dom.mjs`) debe seguir en verde (el harness no define `matchMedia` ni `IntersectionObserver`, así que el módulo debe salir sin lanzar errores).

Commit: `Tema oscuro: barra de lectura y revelado al scroll sin dependencias`.

---

## Tarea 5: Verificación integral y revisión visual

1. `node build.mjs` sin avisos nuevos y `npm test` en verde.
2. Ejecutar el harness DOM: `cd /data/data/com.termux/files/usr/tmp/opencode/sa-test && node test-dom.mjs` (o el comando usado en la funcionalidad de dieta) y confirmar 0 fallos.
3. Script de cobertura de clases: 0 clases usadas sin estilo (línea base 145).
4. Revisión visual con Obscura (`obscura fetch ... --screenshot` sirviendo `dist/` con `node serve.mjs`): portada, un artículo, una calculadora, generador de dieta y página legal, en escritorio (1280×900) y móvil (390×844). Comprobar que no hay fondos blancos inesperados, que el texto es legible y que la barra de progreso y el halo se ven.
5. Comprobar el CSS con `prefers-reduced-motion` y la hoja de impresión mediante inspección de reglas (y captura de impresión si es viable).
6. Revisar que `git diff` no altere contenido, enlaces ni JSON-LD.
7. Commit final si hubo ajustes y resumen al usuario en español.
