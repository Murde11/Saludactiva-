# Diseño: sección «Disciplinas» con entrenamiento (running, calistenia y gimnasio)

## Intención

Quien llega a SaludActiva buscando cómo entrenar en su deporte o disciplina debe encontrar un plan claro sin bucear entre artículos sueltos. Añadimos una sección **Disciplinas** con una página de entrenamiento práctica para **Running**, **Calistenia** y **Gimnasio**, y dejamos la estructura preparada para sumar más disciplinas sin tocar plantillas.

## Objetivos

- Tres páginas nuevas con plan real de entrenamiento (no un resumen de artículos): estructura semanal, tablas de sesiones, progresión, calentamiento, errores típicos, FAQ y seguridad.
- Una página índice `/disciplinas.html` que presente las tres y sirva de destino del menú.
- Accesos desde el menú principal, una franja de la portada y el pie de página.
- Mantener el estilo visual actual (tema oscuro grafito cálido, animaciones accesibles), el SEO técnico (títulos, descripciones, JSON-LD, sitemap, enlaces internos) y la privacidad.
- Contenido aislado en `content/disciplines.mjs` para que añadir una disciplina sea añadir un objeto.

## No objetivos / anti-objetivos

- No añadir un generador automático de planes ni guardar datos del usuario.
- No crear artículos de blog nuevos ni tocar los existentes.
- No cambiar el diseño del tema oscuro ni introducir librerías.
- No prometer resultados, diagnósticos ni planes médicos personalizados; se mantiene el aviso médico.

## Decisiones acordadas

- **Disciplinas iniciales:** Running, Calistenia y Gimnasio (aprobado por el usuario: «marcha»).
- **Formato:** una página por disciplina con plan de entrenamiento completo y un índice de sección; las guías existentes se enlazan como apoyo, no se duplican.
- **Ubicación:** `/disciplinas.html` y `/disciplinas/<slug>.html` (profundidad 1, como `herramientas/` y `categoria/`).
- **Menú:** entrada «Disciplinas» tras «Inicio»; si a 980 px no cabe con holgura, se sube el punto de corte del menú de escritorio a 1040 px (el menú móvil ya funciona por debajo).
- **Portada:** franja «Entrena por disciplina» con tres tarjetas (reutilizando el estilo de tarjeta de calculadora con icono, título, resumen y llamada «Ver plan de entrenamiento →»), entre categorías y guías destacadas.
- **Pie:** nueva columna «Disciplinas»; `.footer-top` pasa a 5 columnas en escritorio ancho y 2–3 columnas en tablet.
- **Herramientas y artículos relacionados:** cada disciplina declara `related` (slugs de artículos existentes) y `tools` (slugs de calculadoras); en la barra lateral se muestran la tabla de contenidos, «Calculadoras útiles», «Guías relacionadas» y «Otras disciplinas».

## Modelo de contenido (`content/disciplines.mjs`)

```js
export const DISCIPLINES = [
  {
    slug: 'running',
    name: 'Running',
    icon: 'footprints',           // icono SVG nuevo
    short: '…',                   // texto corto para tarjetas
    seoTitle: '…',                // ≤ 65 caracteres con el sufijo de marca
    title: 'Running para principiantes: plan de 8 semanas para empezar a correr',
    description: '…',             // 110–165 caracteres
    excerpt: '…',                 // entradilla visible bajo el H1
    level: 'Principiante',
    frequency: '3 días por semana',
    duration: '20–40 min por sesión',
    material: 'Calzado deportivo',
    updated: '2027-01-01',
    content: `…`,                 // HTML: keypoints, secciones h2/h3, tablas .table-wrap, callouts
    faq: [{ q, a }],
    related: ['cardio-o-pesas-primero', 'hidratacion-cuando-entrenas', 'estiramientos-movilidad-diaria'],
    tools: ['calculadora-calorias', 'calculadora-agua'],
  },
  // calistenia, gimnasio
];
```

- El contenido usa el mismo HTML enriquecido que los artículos (`<div class="keypoints">`, `<div class="table-wrap"><table>…`, `<div class="callout">`), con enlaces internos absolutos (`/articulos/...html`, `/herramientas/...html`) que `rewriteLinks` convierte a relativos.
- `build.mjs` importa `DISCIPLINES`, los mete en `ctx.disciplines` y emite el índice y las páginas; avisa si un `related` o un `tools` no existe.

## Plantilla y SEO

- **`disciplinePage(d, ctx)`** (patrón de `articlePage` + `toolPage`):
  - Migas: Inicio / Disciplinas / Nombre.
  - Cabecera `.article-hero`: chip «Disciplinas», H1, entradilla, meta (Actualizado, minutos de lectura, autor).
  - Franja de datos rápidos (Nivel, Frecuencia, Duración, Material) con clases nuevas `.facts` / `.fact`.
  - Cuerpo `.prose` con el contenido procesado por `processHeadings` (índice y anclas) y `faqBlock`; caja de autor, aviso médico y `adSlot('bottom')`.
  - Barra lateral: índice («En esta disciplina»), calculadoras elegidas, guías relacionadas y otras disciplinas.
  - Tarjetas de guías relacionadas al final.
  - JSON-LD: `Article` (articleSection: «Disciplinas», wordCount, timeRequired, fechas), `BreadcrumbList` y `FAQPage`.
  - `activeNav: 'disciplinas'`, `ogType` por defecto (usa la imagen OG general existente), `title: d.seoTitle`, `description: d.description`.
- **`disciplinesPage(ctx)`**: hero con eyebrow «Disciplinas» y título «Entrena por disciplina», tarjetas de las disciplinas con sus datos rápidos (nivel y frecuencia), CTA final; JSON-LD `CollectionPage` + `ItemList` + migas; ruta `/disciplinas.html`.
- **Constantes de navegación:** añadir a `NAV` `{ key: 'disciplinas', label: 'Disciplinas', href: 'disciplinas.html' }`; el pie añade la columna con índice + las tres disciplinas.
- **Sitemap:** `/disciplinas.html` (priority 0.8, weekly) y cada `/disciplinas/<slug>.html` (priority 0.8, monthly); `lastmod` = `d.updated`.

## Contenido de los planes (resumen)

1. **Running — “Running para principiantes: plan de 8 semanas para empezar a correr”**: para quién es, material y seguridad, calentamiento, plan de 8 semanas en tabla (semanas 1–2 intervalos 1′ trote/2′ caminata; 3–4 bloques de 3′/2′; 5–8 trote continuo progresivo hasta 30 min o 5 km), cómo progresar (regla del 10 %, ritmo conversacional), fuerza complementaria 2 días, errores comunes, recuperación y FAQ.
2. **Calistenia — “Calistenia para principiantes: rutina full body en casa”**: ventajas y material mínimo, calentamiento, rutina de 3 días (A empuje + piernas, B tirón + piernas, C cuerpo completo), tabla de progresiones (pared → inclinadas → rodillas → completas; remo en mesa → negativas → dominada), cómo progresar (repeticiones hasta techo, luego variante/lastre), errores comunes y FAQ.
3. **Gimnasio — “Gimnasio para principiantes: rutina full body de 3 días”**: cómo empezar, calentamiento, tabla de 3 días con ejercicios básicos y series/reps/descanso, técnica y máquinas, doble progresión y registro, cardio y pasos opcionales, errores comunes y FAQ.

Cada plan ronda 800–1000 palabras, cuida el tono prudente y enlaza a guías y calculadoras ya existentes.

## Estilos y animaciones

- Reutilizar `.article-layout`, `.prose`, `.table-wrap`, `.callout`, `.keypoints`, `.tool-card`, `.side-card` y `ctaBand`.
- Añadir CSS mínimo: `.facts` (rejilla de datos rápidos con tarjetas), `.fact` (etiqueta y valor) y los ajustes de `.footer-top` a 5 columnas.
- `.facts` se suma a los objetivos de revelado al hacer scroll de `app.js`.
- Iconos nuevos en `src/icons.mjs`: `footprints` (running) y `pull-up` (calistenia); gimnasio reutiliza `dumbbell`.

## Verificación

- `node build.mjs` sin avisos y `npm test` en verde (check.mjs cubre títulos, descripciones, canonical, h1, JSON-LD, enlaces, anclas y sitemap de las páginas nuevas).
- Harness DOM existente en verde.
- Comprobar con CDP/Obscura: menú de escritorio sin desbordar en 980–1280 px y menú móvil correcto; capturas de índice, running, calistenia y gimnasio en escritorio y móvil; sin fondos blancos ni desbordamiento horizontal; consola sin errores.

## Revisión: tres planes por nivel (principiante, intermedio y avanzado)

Aprobado por el usuario tras la primera versión («Tres planes por disciplina»). Sustituye el modelo de plan único (`level`, `frequency`, `duration`, `material` y `content` en la raíz) por:

```js
{
  slug, name, icon, short, title, seoTitle, description, excerpt, updated,
  faq: [...], related: [...], tools: [...],
  levels: [
    { id: 'principiante', name: 'Principiante', tagline: '…', frequency: '…', duration: '…', material: '…', content: `…` },
    // intermedio, avanzado
  ],
}
```

- **Tarjetas**: `.disc-meta` muestra los niveles («Principiante · Intermedio · Avanzado») y la llamada pasa a «Ver planes de entrenamiento →». El índice añade una caja «¿Qué nivel elegir?» con `.keypoints`.
- **Ficha de disciplina**:
  - Selector de nivel con tres pestañas (`role="tablist"` con enlaces reales `#nivel-<id>`): sin JS las pestañas son anclas y los tres paneles quedan visibles; con JS se activa una pestaña, se ocultan los otros paneles (`hidden`), se actualiza el hash sin recargar y se navega con flechas, Inicio y Fin.
  - Cada panel es un `section.level-panel[role=tabpanel]` con cabecera `.level-head` (eyebrow «Nivel X de 3», H2 con el nombre del nivel y su entradilla), sus propios `.facts` y su `.prose` con los h2 reclasificados a h3 (y los h3 a h4) para no romper la jerarquía.
  - La FAQ es común y va fuera de las pestañas; la barra lateral «En esta disciplina» lista los tres niveles (frecuencia y duración) y «Preguntas frecuentes».
  - Los enlaces internos `#nivel-<id>` (contenido y barra lateral) activan la pestaña y hacen scroll respetando la cabecera fija.
  - `wordCount` y `timeRequired` del JSON-LD suman los tres planes.
- **Estilos** (`.level-tabs*`, `.level-tab*`, `.level-panel`, `.level-head`, `.level-tagline`, `.level-faq`): pestañas en rejilla de tres columnas (en móvil solo número de nivel y nombre; desde 640 px muestran la descripción), estado activo en acento arena, panel con animación `level-in` solo con `prefers-reduced-motion: no-preference` y `scroll-margin-top`.
- **Build**: valida `levels` (al menos uno, campos obligatorios e `id` únicos).
