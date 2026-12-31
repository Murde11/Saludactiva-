# SaludActiva — web de salud y entrenamiento lista para SEO y Google AdSense

Sitio estático (HTML + CSS + JavaScript, sin dependencias) sobre salud, nutrición, entrenamiento y bienestar. Incluye 10 artículos originales (~11.000 palabras), 4 calculadoras interactivas y todas las páginas legales que Google exige para aprobar AdSense.

> **Aclaración útil:** para *ganar dinero* con anuncios de Google se usa **Google AdSense** (el programa de editores). **Google Ads** es la plataforma para *pagar* por anunciarte. Este proyecto está preparado para AdSense.

---

## 1. Qué incluye

| Bloque | Detalle |
|---|---|
| Páginas | Inicio, blog, 4 categorías, 10 artículos, 5 herramientas (4 calculadoras + generador de dieta), Sobre nosotros, Contacto, Política editorial, Aviso legal, Privacidad, Cookies, Términos y 404 (29 HTML en total) |
| Contenido | 10 artículos originales en español (950–1.250 palabras cada uno) con tablas, avisos, preguntas frecuentes y enlazado interno |
| Calculadoras | IMC, calorías diarias (Mifflin-St Jeor), proteína, agua y generador de dieta personalizada económica para Colombia (D1/Ara, precios en COP). Funcionan en el navegador, sin registro ni backend |
|SEO técnico | Titles y meta descriptions únicos, canonical, Open Graph y Twitter Cards con imágenes PNG 1200×630, datos estructurados JSON-LD (Organization, WebSite, Article, BreadcrumbList, FAQPage, WebApplication, CollectionPage), `sitemap.xml`, `robots.txt`, URLs limpias, HTML semántico, imágenes optimizadas |
| AdSense | Espacios publicitarios (arriba, en el artículo, al final), `ads.txt`, carga diferida **solo tras aceptar cookies** y Consent Mode v2 |
| RGPD | Aviso de cookies con Aceptar/Rechazar, política de privacidad, de cookies, aviso legal y términos |
| Rendimiento | Sin fuentes externas, sin frameworks, CSS y JS mínimos con cache-busting; todo servido en local |
| Accesibilidad | Skip link, `aria-*`, foco visible, contraste alto, `prefers-reduced-motion`, navegación por teclado |

---

## 2. Estructura del proyecto

```
saludactiva/
├── site.config.mjs          ← ⚙️ CONFIGURACIÓN PRINCIPAL (dominio, AdSense, autor…)
├── build.mjs                ← generador: crea dist/ a partir de content/ y src/
├── serve.mjs                ← servidor local para previsualizar (http://localhost:4173)
├── package.json
├── content/
│   ├── articles/*.mjs       ← un archivo por artículo (contenido HTML + metadatos)
│   ├── categories.mjs       ← categorías del sitio
│   ├── tools.mjs            ← calculadoras (formulario HTML + texto + FAQ)
│   ├── diet.mjs             ← alimentos, precios D1/Ara, platos y página del generador de dieta
│   ├── legal.mjs            ← Sobre nosotros, Política editorial y páginas legales
│   └── og-data.json         ← datos para generar las imágenes Open Graph
├── src/
│   ├── templates.mjs        ← plantillas HTML (layout, tarjetas, páginas…)
│   ├── icons.mjs            ← iconos SVG en línea
│   ├── styles.css           ← hoja de estilos completa (responsive)
│   ├── app.js               ← menú móvil, cookies/AdSense, calculadoras, contacto
│   ├── diet-calc.mjs        ← lógica pura del generador de dieta (objetivos, menú, costos)
│   └── diet.js              ← interfaz del generador de dieta (solo se carga en su página)
├── scripts/
│   ├── export-og.mjs        ← exporta títulos/colores para las imágenes OG
│   ├── generate_og.py       ← genera PNG Open Graph e iconos (requiere Pillow)
│   ├── check.mjs            ← auditoría SEO/técnica del sitio generado
│   └── test-diet.mjs        ← pruebas de datos y lógica del generador de dieta
├── public/                  ← se copia tal cual a dist/ (imágenes, favicon…)
├── dist/                    ← ✅ RESULTADO FINAL: esto es lo que se publica
└── README.md
```

**Regla de oro:** edita siempre `content/`, `src/` o `site.config.mjs`; nunca `dist/` (se regenera).

---

## 3. Uso rápido

Requisitos: Node.js 18 o superior. Python 3 + Pillow solo si vas a regenerar imágenes Open Graph.

```bash
node build.mjs        # genera dist/
node scripts/check.mjs  # audita el resultado (debe terminar en verde)
node serve.mjs        # vista previa en http://localhost:4173
```

Atajos con npm:

```bash
npm run build     # node build.mjs
npm run check     # auditoría
npm run preview   # servidor local
npm run og        # regenerar imágenes Open Graph (Node + Python/Pillow)
npm run all       # og + build + check
```

`dist/` también se puede abrir directamente con un servidor estático cualquiera (`python3 -m http.server -d dist 8080`). Los enlaces internos son relativos, así que el sitio funciona incluso en un subdirectorio o abierto desde disco.

---

## 4. Personalización obligatoria antes de publicar

| # | Qué cambiar | Dónde |
|---|---|---|
| 1 | Dominio real (`domain`, `url`, `email`) | `site.config.mjs` |
| 2 | ID de editor de AdSense (`ca-pub-…`) y `slots` de cada anuncio | `site.config.mjs` |
| 3 | `ads.txt` con tu `pub-…` (se regenera solo desde la config) | `site.config.mjs` → `dist/ads.txt` |
| 4 | Datos del titular: `[Nombre o razón social]`, `[NIF]`, `[Domicilio]` | `content/legal.mjs` (aviso legal, privacidad) |
| 5 | Autoría real y titulación (o revisor sanitario) | `site.config.mjs` → `author` y `content/legal.mjs` (política editorial) |
| 6 | Nombre de marca / textos "SaludActiva" si quieres otro | `site.config.mjs`, `src/icons.mjs` (logo), `content/legal.mjs` |
| 7 | Borrar las notas internas entre paréntesis de la Política editorial | `content/legal.mjs` |
| 8 | `ga4` si quieres Google Analytics 4 | `site.config.mjs` |
| 9 | `twitter` para añadir `twitter:site` | `site.config.mjs` |
| 10 | Volver a generar OG si cambias títulos | `npm run og` |

Después de cambiar la configuración:

```bash
node build.mjs && node scripts/check.mjs
```

> El dominio `saludactiva.fit` es un **ejemplo**. Si no lo has registrado, cámbialo por el tuyo antes de solicitar AdSense: las URLs canónicas, el sitemap y los datos estructurados deben apuntar a tu dominio real.

---

## 5. Google AdSense: cómo está integrado y cómo solicitar la aprobación

### Cómo funciona en este sitio

1. Mientras `adsense.client` sea `ca-pub-0000000000000000`, el sitio **no carga ningún script de Google** y muestra marcadores punteados ("Espacio reservado para publicidad") solo para que veas dónde irán los anuncios.
2. Al poner tu ID real (`ca-pub-XXXXXXXXXXXXXXXX`) y, opcionalmente, los `data-ad-slot` de cada unidad:
   - Se renderizan las etiquetas `<ins class="adsbygoogle">` en los espacios configurados (`top`, `inArticle`, `bottom`).
   - El script de AdSense (`adsbygoogle.js`) se carga **únicamente después de que el usuario pulsa "Aceptar todas"** en el aviso de cookies.
   - Se envía la actualización de **Consent Mode v2** (`ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage` → `granted`).
   - Si rechaza, no se carga nada; los huecos quedan vacíos (no hay anuncios).
3. `dist/ads.txt` se genera con tu `pub-…`. Debe quedar accesible en `https://tudominio.com/ads.txt`.
4. Dónde aparecen los anuncios:
   - **Inicio:** un bloque tras las guías destacadas (`top`) y otro al final (`bottom`).
   - **Artículos:** un anuncio dentro del contenido (donde está `<!--AD-->` en el artículo; si no existe, se coloca antes de las preguntas frecuentes) y otro al final (`bottom`).
   - **Categorías, blog, calculadoras:** bloque al final.
   - Puedes activar solo los que quieras dejando los demás `slots` vacíos. Con Auto ads de AdSense también puedes dejar todos vacíos y activar los anuncios automáticos desde el panel.

### Pasos para solicitar AdSense

1. **Publica el sitio en tu dominio propio** con HTTPS y con el contenido accesible (no lo dejes en `localhost`). Sustituye antes todos los placeholders legales y de autoría.
2. **Envía el sitemap** a Google Search Console (`https://tudominio.com/sitemap.xml`) y solicita la indexación de la portada. AdSense revisa también que el sitio sea rastreable y tenga tráfico orgánico.
3. **Crea la cuenta** en [adsense.google.com](https://adsense.google.com) con tu cuenta de Google, indica tu dominio y el país de pago.
4. **Conecta el código**: copia tu `ca-pub-…` en `site.config.mjs`, ejecuta `node build.mjs`, publica y comprueba que `https://tudominio.com/ads.txt` devuelve tu línea `google.com, pub-…, DIRECT, f08c47fec0942fa0`.
5. En AdSense, entra en *Sitios* y pulsa **Solicitar revisión**. La primera revisión suele tardar entre unos días y 2–4 semanas.
6. Mientras esperas, **no hagas clic en tus propios anuncios**, no pidas clics y no compres tráfico de baja calidad.

### Requisitos de contenido y políticas que ya cubre el sitio

- ✅ Contenido original, extenso y útil (no copiado ni generado en masa sin valor).
- ✅ Navegación clara, menú, migas de pan, pie con enlaces legales.
- ✅ Páginas de Privacidad, Cookies, Aviso legal, Términos, Sobre nosotros, Contacto y Política editorial.
- ✅ Aviso de cookies con opción de rechazo y Consent Mode (RGPD/LOPDGDD).
- ✅ Autoría y fecha de actualización visibles; avisos médicos en todos los artículos.
- ✅ Sin contenido prohibido: nada de medicamentos, tabaco, apuestas, contenido sexual ni promesas de curas milagrosas.
- ⚠️ Antes de enviar la solicitud, sustituye la biografía genérica del autor por una persona real con titulación o añade un revisor sanitario. En temas de salud (YMYL), Google valora mucho la experiencia y autoridad demostrables.

### Consejos para ingresar más (sin violar políticas)

- Los anuncios dentro del artículo y al final del contenido suelen rendir mejor que los de la cabecera. Prueba combinaciones y revisa el informe de AdSense.
- La mayoría de ingresos en webs de salud vienen de tráfico orgánico recurrente: publica de forma constante (1–2 artículos nuevos por semana), actualiza los existentes y enlaza entre ellos.
- No coloques anuncios que parezcan botones de navegación ni pegados a enlaces que inviten al clic accidental.
- Considera activar en el panel de AdSense los anuncios automáticos y las pruebas A/B de bloques.

---

## 6. SEO: lo que ya está hecho y lo que te toca hacer a ti

### Implementado en cada página

- `<title>` único (≤ 65 caracteres) y `meta description` única (110–165 caracteres).
- `<link rel="canonical">` absoluto, `meta robots` con `max-image-preview:large`, Open Graph y Twitter Cards con imagen 1200×630.
- Un solo `<h1>` por página, jerarquía de encabezados correcta, HTML semántico (`header`, `main`, `article`, `aside`, `nav`, `footer`).
- JSON-LD validado por `scripts/check.mjs`: `Organization`, `WebSite`, `Article` (con `datePublished`, `dateModified`, `wordCount`, `articleSection`), `BreadcrumbList`, `FAQPage`, `WebApplication` (calculadoras), `CollectionPage` (blog/categorías), `ContactPage`, `AboutPage`.
- Enlazado interno: cada artículo enlaza a calculadoras y a otros artículos; el sidebar muestra índice, relacionados y herramientas; el pie enlaza categorías, calculadoras y páginas legales.
- `sitemap.xml` con `lastmod`, `robots.txt` con *Sitemap* y permisos explícitos para `Mediapartners-Google` y `AdsBot-Google`.
- Velocidad: sin peticiones externas, CSS/JS con hash de caché, SVG en línea, imágenes OG ligeras, `defer` en JS.
- Contenido YMYL con fechas, autoría, avisos médicos y fuentes citadas (OMS, EFSA, ACSM, revisiones en BMJ…).

### Tu checklist tras publicar

1. **Google Search Console**: verifica el dominio (registro DNS o archivo HTML), envía `sitemap.xml` y revisa *Páginas → No indexadas*.
2. **Bing Webmaster Tools**: importa la propiedad desde Search Console.
3. **PageSpeed Insights**: comprueba móvil y escritorio; debería salir muy alto. Si añades imágenes propias, comprímelas a WebP y pon `width`/`height`.
4. **Actualiza** los artículos que más tráfico reciban (cambia `updated` y regenera). La fecha de modificación es una señal de frescura.
5. **Consigue enlaces**: directorios de salud, colaboraciones, respuestas útiles en foros, prensa local. Evita comprar enlaces.
6. **Añade contenido nuevo** con una intención de búsqueda clara (ver tabla de palabras clave abajo).

### Palabras clave objetivo del contenido actual

| Página | Consulta principal | Secundarias |
|---|---|---|
| Cómo empezar a entrenar en casa | entrenar en casa desde cero | rutina en casa sin material, ejercicio en casa principiantes |
| Rutina full body para principiantes | rutina full body principiantes | rutina 3 días gimnasio, full body 3 días |
| Cardio o pesas primero | cardio o pesas primero | orden de entrenamiento, efecto interferencia |
| Déficit calórico | déficit calórico cómo calcularlo | cuántas calorías restar para perder grasa |
| Cuánta proteína necesitas | cuánta proteína necesito al día | proteína por kilo de peso |
| Higiene del sueño | higiene del sueño | hábitos para dormir mejor, dormir 7-9 horas |
| Hidratación al entrenar | cuánta agua beber al entrenar | hidratación deportiva, electrolitos |
| Movilidad y estiramientos | rutina de movilidad y estiramientos | estiramientos 10 minutos, movilidad diaria |
| HIIT para principiantes | hiit para principiantes | rutina hiit 15 minutos, intervalos en casa |
| Ejercicio y salud mental | ejercicio y salud mental | ejercicio para la ansiedad, deporte y ánimo |
| Calculadoras | calculadora de IMC / calorías / proteína / agua | déficit calórico calculadora, gasto calórico diario |

**Ideas para los próximos artículos** (búsquedas con intención clara): *sentadilla búlgara técnica*, *cuántos pasos al día*, *superávit calórico para ganar músculo*, *rutina para mujeres principiantes en el gimnasio*, *estiramientos para el dolor de espalda por estar sentado*, *ayuno intermitente qué dice la ciencia*, *creatina: beneficios y dosis* (siempre con fuentes y prudencia).

---

## 7. Cómo publicar

`dist/` es un sitio estático puro. Opciones sencillas y gratuitas:

### GitHub Pages

El repositorio guarda las fuentes y `dist/`, pero Pages debe publicar **solo el contenido de `dist/`** (no la raíz del repo). La forma más sencilla:

```bash
cd saludactiva
git init && git add . && git commit -m "Primer commit"
git branch -M main
git remote add origin https://github.com/TUUSUARIO/saludactiva.git
git push -u origin main

node build.mjs                 # regenera dist/
npx gh-pages -d dist           # publica dist/ en la rama gh-pages
```

Después, en GitHub: *Settings → Pages → Source* → rama `gh-pages`, carpeta `/(root)`. Cada vez que cambies algo: `node build.mjs && npx gh-pages -d dist`.

- **Dominio propio:** añádelo en *Settings → Pages → Custom domain* y crea `public/CNAME` con tu dominio (una sola línea, sin `https://`) para que se copie a `dist/` en cada compilación.
- **Alternativa con Actions:** usa `actions/upload-pages-artifact` con `path: dist` y `actions/deploy-pages`. Así se reconstruye solo con cada push a `main`.

### Netlify / Cloudflare Pages / Vercel

- **Build command:** `node build.mjs`
- **Output / publish directory:** `dist`
- Añade tu dominio personalizado y activa HTTPS automático.

### Hosting clásico (cPanel, Plesk, FTP)

Sube el **contenido** de `dist/` a `public_html/`. Comprueba que `https://tudominio.com/ads.txt`, `/robots.txt` y `/sitemap.xml` responden correctamente.

> El sitio debe publicarse en la **raíz del dominio** (no en una subcarpeta) para que `ads.txt`, el manifest y las URLs canónicas funcionen como se espera.

---

## 8. Cómo añadir un artículo nuevo

1. Crea `content/articles/mi-nuevo-articulo.mjs`:

```js
export default {
  slug: 'mi-nuevo-articulo',                       // URL: /articulos/mi-nuevo-articulo.html
  category: 'entrenamiento',                       // entrenamiento | nutricion | perdida-de-peso | bienestar
  title: 'Título completo del artículo',
  seoTitle: 'Título SEO de hasta 55-60 caracteres', // sin la marca: se añade " | SaludActiva" si cabe
  description: 'Meta description única de 120-160 caracteres.',
  excerpt: 'Entradilla de 1-2 frases que se muestra en la cabecera y en las tarjetas.',
  published: '2026-12-31',
  updated: '2026-12-31',
  featured: false,
  icon: 'dumbbell',                                // dumbbell, apple, trending-down, heart-pulse, flame, drop, activity, egg, heart, book, shield…
  related: ['como-empezar-a-entrenar-en-casa', 'rutina-full-body-principiantes'], // slugs existentes
  faq: [ { q: 'Pregunta', a: 'Respuesta.' } ],
  content: `
<p class="article-lead">Entradilla que se elimina del cuerpo porque ya se muestra en la cabecera.</p>
<div class="keypoints"><strong class="title">Claves del artículo</strong><ul><li>Idea 1</li><li>Idea 2</li></ul></div>
<h2>Primer apartado</h2>
<p>Texto con <a href="/herramientas/calculadora-imc.html">enlaces internos</a> que empiezan por «/» (el generador los convierte en relativos).</p>
<!--AD-->  <!-- aquí se inserta el anuncio dentro del artículo -->
<h2>Segundo apartado</h2>
<div class="table-wrap"><table><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr></tbody></table></div>
<div class="callout"><strong class="title">Título del aviso</strong><p>Texto del aviso.</p></div>
`,
};
```

2. Añade su slug al campo `related` de los artículos con los que quieras enlazarlo.
3. Regenera imágenes Open Graph (para que tenga su propia imagen social) y compila:

```bash
npm run og        # crea public/assets/img/og/mi-nuevo-articulo.png
npm run build     # genera la página, la incluye en el sitemap y en su categoría
npm run check     # valida títulos, descripciones, enlaces, JSON-LD…
```

Clases útiles dentro de `content`: `.keypoints`, `.callout` (+ `warn`, `danger`, `info`), `.table-wrap`, `.faq` (se genera con el array `faq`), `<!--AD-->`. Escribe los enlaces internos con `/ruta.html`; en el contenido también puedes usar `href="/categoria/…"`, `href="/herramientas/…"` o `href="/articulos/…"`.

Para las calculadoras, edita `content/tools.mjs` (formulario + texto + FAQ) y la lógica en `CALCS` dentro de `src/app.js`.

### Generador de dieta (Colombia)

La página `herramientas/generador-dieta-personalizada.html` se construye con:

- `content/diet.mjs`: alimentos (`DIET_DATA.foods`), platos (`DIET_DATA.meals`) y definición de la página (`DIET_TOOL`, con formulario, texto SEO y FAQ).
- `src/diet-calc.mjs`: lógica pura (objetivos, selección de platos, ajuste de raciones, costo y lista de compras).
- `src/diet.js`: interfaz que pinta el resultado, «Otro menú» e impresión/PDF. Solo se carga en esa página.

**Precios (COP):** son referencias típicas de tiendas D1 y Ara en Colombia, no cotizaciones. Cada alimento tiene `packPrice` (precio del paquete), `portionsPerPack` (porciones comestibles que rinde el paquete), `pack` (texto del empaque) y los macros por porción (`kcal`, `prot`, `carb`, `fat`). Para actualizarlos, cambia `packPrice` y, si cambió el tamaño del paquete, `portionsPerPack`; el costo por porción se calcula como `packPrice / portionsPerPack`. Revisa también `DIET_DATA.updated` y `DIET_TOOL.updated` (fecha que aparece en el pie de impresión).

**Añadir alimentos o platos:** añade un objeto nuevo con un `id` único (el alimento debe existir antes de usarlo en un plato), indica sus `tags` (`vegetariano`, `sin-lactosa`, `vegano`, `sin-gluten`…) y sus `slots` (`desayuno`, `media`, `almuerzo`, `merienda`, `cena`). Mantén la cobertura mínima por patrón y comida que valida `scripts/test-diet.mjs`.

**Comprobar:** `npm test` (incluye `check.mjs` y las pruebas de datos/lógica) y después `node build.mjs`. Los precios y las porciones son editables; si cambias la lógica o los datos, vuelve a ejecutar las pruebas y la auditoría.

---

## 9. Cumplimiento legal (RGPD/LSSI) y buenas prácticas

- **Cookies:** el aviso bloquea por defecto analítica y publicidad; solo se activan al pulsar «Aceptar todas». «Rechazar» deja el sitio sin scripts de terceros. La preferencia se guarda en `localStorage` (`sa_consent_v1`) y puede retirarse desde «Preferencias de cookies» del pie (borra la preferencia y recarga la página).
- **Formulario de contacto:** no envía datos a ningún servidor; abre el cliente de correo del usuario con un `mailto:`. Si algún día quieres un formulario con backend (Formspree, Netlify Forms…), actualiza la política de privacidad.
- **Calculadoras y generador de dieta:** los datos de peso, altura, edad, preferencias, etc. se calculan en el navegador y no se envían a ninguna parte.
- **Texto legal:** las páginas son plantillas razonables para un sitio informativo español, pero **no son asesoramiento jurídico**. Si ejerces actividad comercial, revisa con un profesional los datos del titular y adapta las cláusulas a tu caso.
- **Contenido de salud:** mantén el tono prudente, no prometas curas ni resultados garantizados, cita fuentes y no des consejo individual. Si añades suplementos o medicamentos, extrema el rigor y las referencias.

---

## 10. Limitaciones conocidas y siguientes pasos recomendados

- **Autoría:** ahora mismo firma "Equipo Editorial de SaludActiva". Para maximizar las opciones de aprobación en AdSense y el posicionamiento en salud, sustituye ese texto por una persona real con formación acreditada o añade un revisor sanitario con su nombre y titulación.
- **Imágenes:** las tarjetas usan degradados e iconos SVG (rápidos y sin licencias). Puedes añadir fotos propias comprimidas (WebP) más adelante; las imágenes Open Graph ya son PNG listos para redes.
- **Buscador interno:** no hay buscador; con el tamaño actual, el blog y las categorías son suficientes. Valora añadirlo cuando superes los 40–50 artículos.
- **Newsletter:** si quieres captar suscriptores, añade un formulario de un proveedor externo y actualiza la política de privacidad.
- **Analítica:** vacía por defecto. Rellena `ga4` en `site.config.mjs` si quieres activar Google Analytics 4 (solo se cargará tras el consentimiento).
- **Dominio:** registra tu dominio, cambia `site.config.mjs`, ejecuta `node build.mjs` y comprueba con `node scripts/check.mjs`.

---

Hecho con calma y sin dependencias raras. Si algo del sitio no cuadra con tu proyecto (nombre, colores, dominio, tono de los artículos), casi todo se cambia en `site.config.mjs`, `src/styles.css` y `content/`.
