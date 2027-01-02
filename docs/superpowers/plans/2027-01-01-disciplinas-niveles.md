# Plan: niveles principiante, intermedio y avanzado en Disciplinas

Diseño de referencia: `docs/superpowers/specs/2027-01-01-disciplinas-entrenamiento-design.md` (sección «Revisión: tres planes por nivel»).

## Tareas

- [x] **1. Contenido** (`content/disciplines.mjs`): sustituir el plan único por `levels` (principiante, intermedio, avanzado) en running, calistenia y gimnasio; cada nivel con `id`, `name`, `tagline`, `frequency`, `duration`, `material`, `content` (HTML con `keypoints`, h2/h3, tablas, `callout`, `<!--AD-->` y enlaces entre niveles); actualizar `title`, `seoTitle`, `description`, `short`, `excerpt` y `faq`.
- [x] **2. Plantillas** (`src/templates.mjs`):
  - `disciplineCard(d)`: `.disc-meta` con los nombres de los niveles y «Ver planes de entrenamiento →».
  - `disciplinesPage(ctx)`: hero y descripción con niveles; caja «¿Qué nivel elegir?».
  - `disciplinePage(d, ctx)`: pestañas de nivel (`role=tablist`, enlaces `#nivel-<id>`), paneles `role=tabpanel` con cabecera, `.facts` propios y `.prose` (h2→h3, h3→h4), FAQ común fuera de las pestañas, barra lateral con niveles + frecuencia/duración y `wordCount`/`timeRequired` sumados en el JSON-LD.
  - Portada: texto de la franja «Entrena por disciplina» con los tres niveles.
- [x] **3. Build** (`build.mjs`): validar `levels` (al menos uno, campos obligatorios, `id` únicos) y quitar la validación de los campos antiguos.
- [x] **4. Estilos** (`src/styles.css`): `.level-tabs`, `.level-tablist`, `.level-tab` (3 columnas; descripción desde 640 px), estados activo/hover/focus, `.level-panel[hidden]`, `.level-head`, `.level-tagline`, `.level-faq`, animación `level-in` con `prefers-reduced-motion` y estilos de `.disc-guide`.
- [x] **5. JavaScript** (`src/app.js`): pestañas accesibles (clic, flechas, Inicio/Fin), hash sin recargar, enlaces `#nivel-<id>` que activan y hacen scroll con compensación de cabecera, `hashchange` y fallback que muestra todos los paneles si algo falla.
- [x] **6. Verificación**: `node build.mjs` sin avisos; `npm test` y harness DOM en verde; cobertura de clases 100 %; CDP con pestañas, teclado, enlaces internos, deep link, `hashchange`, sin JS (app.js bloqueado), `prefers-reduced-motion`, sin desbordamiento horizontal 360–1280 px, sin fondos blancos ni errores JS; capturas de índice y fichas en escritorio y móvil.
- [x] **7. Documentación y publicación**: spec y plan actualizados, commit en `main` con `dist/`, push y comprobación de GitHub Pages.
