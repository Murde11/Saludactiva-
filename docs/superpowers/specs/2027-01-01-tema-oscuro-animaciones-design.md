# Diseño: tema oscuro neutro y animaciones para SaludActiva

## Intención

Pasar todo el sitio (29 páginas) de su tema claro verde a un tema oscuro de tonos neutros cálidos, con animaciones sutiles que hagan la lectura más agradable sin distraer del contenido ni afectar al rendimiento. La opción elegida es **A, grafito cálido**.

## Objetivos

- Fondo oscuro neutro y cálido, texto claro con contraste suficiente (WCAG AA) y una jerarquía visual clara.
- Animaciones de entrada, scroll y hover con CSS y JavaScript propios; sin librerías.
- Mantener intactos contenido, SEO, funcionalidad de calculadoras/generador de dieta, privacidad y enlaces.
- Respetar `prefers-reduced-motion` y dejar el contenido visible si JavaScript no se ejecuta.
- Impresión en blanco y negro legible (menú de dieta y páginas legales).

## No objetivos / anti-objetivos

- No añadir selector de tema claro/oscuro ni persistencia de preferencia.
- No cambiar tipografías externas, estructura HTML de contenido, textos ni datos.
- No usar animaciones pesadas, parpadeos, autoplay ni efectos que provoquen Layout Shift.
- No tocar el logotipo ni las imágenes OG/favicon existentes (el logo queda como acento de marca).

## Paleta y tokens (opción A)

| Token | Valor | Uso |
|-------|-------|-----|
| `--bg` | `#0d0f0e` | Fondo general |
| `--bg-soft` | `#111413` | Cabecera/franjas |
| `--card` | `#181b19` | Tarjetas y paneles |
| `--card-2` | `#1f2321` | Superficies elevadas, inputs |
| `--ink` | `#f2f1ec` | Texto principal |
| `--ink-soft` | `#c9c8c2` | Texto secundario |
| `--muted` | `#9a9b94` | Texto atenuado |
| `--line` | `rgba(255,255,255,.10)` | Bordes |
| `--line-strong` | `rgba(255,255,255,.18)` | Bordes en hover/foco |
| `--accent` | `#d9cbb8` | Arena: CTA, enlaces activos, foco, detalles |
| `--accent-strong` | `#efe4d4` | Hover de acento |
| `--accent-ink` | `#141513` | Texto sobre acento |
| `--danger` | `#e08b8b` | Errores y avisos |
| `--warn` | `#d8b27a` | Avisos |

Los colores de categoría y recursos se apagan a tonos neutros cálidos (arena, salvia grisácea, pizarra y malva grisácea) manteniendo su distinción. Resultados de calculadoras y tarjetas de dieta pasan a superficies oscuras con texto claro.

## Animaciones

1. **Aparición al hacer scroll**: tarjetas, secciones, paneles, formularios y artículos entran con `opacity` + `translateY(16px)` escalonado por hermanos; `IntersectionObserver` añade `.is-visible` una sola vez. El estado oculto solo se aplica si JS añade la clase `reveal-ready` a `<html>`; si falla, todo queda visible.
2. **Entrada del hero**: eyebrow, título, lead, acciones, confianza y panel aparecen escalonados al cargar.
3. **Halo ambiental**: manchas radiales suaves en el fondo del hero con movimiento lento (18–24 s) y contraste bajo.
4. **Barra de progreso de lectura**: línea fina arena de 2 px en la parte superior de la cabecera, actualizada con `requestAnimationFrame` en scroll.
5. **Hover/foco**: tarjetas se elevan 4 px con borde más claro y sombra; iconos y flechas se desplazan ligeramente; botones con brillo y elevación; enlaces con subrayado animado. Foco visible siempre con `outline` arena.
6. **Reduced motion**: `@media (prefers-reduced-motion: reduce)` desactiva animaciones, transiciones, scroll suave y mueve el halo a estado estático.

## Implementación

- **`src/styles.css`**: refactorizar tokens y estilos por secciones (cabecera, hero, tarjetas, herramientas, artículos, formularios, calculadoras, dieta, contacto, legal, footer, cookies, 404 y print). Sustituir fondos blancos fijos por tokens oscuros y ajustar el SVG del `select`. Conservar las reglas de impresión blanca.
- **`src/app.js`**: añadir el módulo de mejoras visuales (clase `reveal-ready`, `IntersectionObserver` con fallback, barra de progreso, header con sombra al hacer scroll), sin interferir con menú, cookies ni calculadoras.
- **`src/templates.mjs` / `build.mjs` / `site.config.mjs`**: actualizar `theme-color` a `#0d0f0e` y `background_color` del manifest a `#0d0f0e`; añadir la barra de progreso si se hace por CSS/JS.
- **Pruebas**: `node build.mjs`, `npm test` (check SEO/enlaces + datos/lógica de dieta) y harness DOM (`test-dom.mjs`) en verde; revisión visual de portada, artículo, calculadora, dieta, legales y móvil; comprobación de impresión y `prefers-reduced-motion`.

## Decisiones tomadas por el builder

- Sin selector de tema: el sitio será oscuro por defecto.
- El acento será arena cálida y no verde; el logotipo mantiene su color original como marca.
- Las animaciones serán sutiles (150–450 ms en interacciones, 600–800 ms en entradas) y solo con `transform`/`opacity` para evitar repintados costosos.
- No se generan nuevas imágenes ni fuentes; los recursos existentes se conservan.

## Enfoques considerados

- **A. Grafito cálido** (elegido): neutro, cálido y legible; encaja con salud sin resultar frío.
- **B. Negro azulado**: más tecnológico, pero menos cercano al tono editorial del sitio.
- **C. Carbón + salvia**: mantiene más presencia del verde original, pero se aleja de la petición de tonos neutros.
- Para el CSS se eligió refactorizar los tokens y estilos existentes en lugar de apilar un bloque de overrides, para que el tema sea mantenible.
