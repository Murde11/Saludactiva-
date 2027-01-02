# Plan: sección «Disciplinas» con entrenamiento (running, calistenia y gimnasio)

Diseño de referencia: `docs/superpowers/specs/2027-01-01-disciplinas-entrenamiento-design.md`.

## Tareas

- [x] **1. Iconos nuevos** (`src/icons.mjs`): añadir `footprints` (running) y `pull-up` (calistenia); gimnasio reutiliza `dumbbell`.
- [x] **2. Contenido** (`content/disciplines.mjs`): exportar `DISCIPLINES` con running, calistenia y gimnasio. Cada objeto: `slug`, `name`, `icon`, `short`, `title` (≤ 65 con sufijo o `seoTitle` ≤ 65), `seoTitle`, `description` (110–165), `excerpt`, `level`, `frequency`, `duration`, `material`, `updated`, `content` (HTML: `keypoints`, h2/h3, tablas `.table-wrap`, `callout`, `<!--AD-->`), `faq`, `related` (3 slugs existentes), `tools` (2–3 slugs existentes).
  - **Running:** plan de 8 semanas caminar-correr → 5 km; calentamiento, fuerza complementaria, progresión (regla del 10 %, ritmo conversacional), errores, recuperación.
  - **Calistenia:** rutina full body en casa de 3 días (A/B/C), tabla de progresiones (flexiones, dominadas, sentadillas, plancha), progresión, errores.
  - **Gimnasio:** rutina full body de 3 días con tablas (series, reps, descanso), elección de peso, doble progresión, técnica/máquinas, cardio opcional, errores.
- [x] **3. Plantillas** (`src/templates.mjs`):
  - `NAV`: entrada «Disciplinas» tras «Inicio» (`disciplinas.html`).
  - `footer(ctx)`: columna «Disciplinas» con índice + una entrada por disciplina.
  - `disciplineCard(d)`: tarjeta con icono, nombre, resumen, datos (nivel · frecuencia) y «Ver plan de entrenamiento →»; reutiliza `.tool-card` + `.disc-meta`.
  - `disciplinesPage(ctx)`: hero, rejilla de tarjetas, `ctaBand`, JSON-LD `CollectionPage` + `ItemList` + migas.
  - `disciplinePage(d, ctx)`: hero de artículo con chip «Disciplinas», datos rápidos `.facts`, cuerpo `.prose` + FAQ, barra lateral (índice «En esta disciplina», calculadoras elegidas, guías relacionadas, otras disciplinas), autor + aviso médico, relacionados y JSON-LD (`Article`, `BreadcrumbList`, `FAQPage`).
  - `tocCard(toc, title)` acepta título; `sidebarTools` acepta filtro de slugs.
- [x] **4. Build** (`build.mjs`): importar `DISCIPLINES`, validar `related`/`tools` y campos obligatorios, añadir a `ctx`, emitir `disciplinas.html` (depth 0) y `disciplinas/<slug>.html` (depth 1), añadir al sitemap (índice 0.8 weekly; fichas 0.8 monthly, `lastmod` = `updated`) y al informe.
- [x] **5. Portada** (`homePage`): franja «Entrena por disciplina» con las tres tarjetas entre categorías y guías destacadas, enlace «Ver todas las disciplinas →».
- [x] **6. Estilos y animación** (`src/styles.css`, `src/app.js`):
  - `.facts` / `.fact` (2 columnas en móvil, 4 en escritorio), `.disc-meta`.
  - `.footer-top`: 3 columnas en tablet y 5 en escritorio ancho.
  - Punto de corte del menú de escritorio a 1040 px si con «Disciplinas» no cabe a 980 px.
  - Añadir `.facts` al selector de revelado de `app.js`.
- [x] **7. Verificación**:
  - `node build.mjs` sin avisos; `npm test` en verde; harness DOM en verde.
  - Cobertura de clases CSS 100 % (incluidas `.facts`, `.fact`, `.disc-meta`).
  - CDP: menú escritorio a 1040/1100/1280 px sin desbordar; móvil OK; capturas de índice, running, calistenia, gimnasio (escritorio y móvil); sin fondos blancos ni desbordamiento horizontal; sin errores de consola.
- [x] **8. Commit y push** (dist incluido) y comprobar despliegue de GitHub Pages.
