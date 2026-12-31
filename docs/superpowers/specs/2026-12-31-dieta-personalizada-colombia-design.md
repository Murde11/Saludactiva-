# Generador de dieta personalizada económica para Colombia — diseño

- **Fecha:** 2026-12-31
- **Estado:** propuesta para aprobación (revisada por builder check; dudas resueltas en el documento)
- **Proyecto:** SaludActiva — sitio estático (`~/saludactiva`), publicado en GitHub Pages bajo `/Saludactiva-/`

## 1. Intención y por qué

Añadir a Herramientas una página nueva, **Generador de dieta personalizada**, que arme en el navegador un menú semanal (7 días) según los datos y el objetivo de cada persona, usando alimentos económicos de **tiendas D1 y Ara (Colombia)**, con porciones, costo estimado en pesos colombianos (COP) y lista de compras agrupada por tienda.

El sitio ya tiene calculadoras que dan cifras (IMC, calorías, proteína, agua) pero no proponen comidas. Esta herramienta convierte esas cifras en un plan concreto y económico, atrae búsquedas en Colombia («dieta económica», «menú semanal D1», «dieta para aumentar masa muscular económica») y enlaza de forma natural con los artículos de nutrición y con las calculadoras existentes.

## 2. Objetivos

- Generar un **menú de 7 días** (lunes a domingo) con 3, 4 o 5 comidas al día adaptado a: sexo, edad, peso, altura, nivel de actividad, objetivo (perder grasa / mantener peso / ganar músculo) y alimentación (como de todo / vegetariano / sin lactosa).
- Calcular kcal y macros objetivo con la misma base que la calculadora de calorías (Mifflin-St Jeor × actividad) y ajustar las raciones de cada comida para acercarse al objetivo.
- Mostrar el **costo estimado en COP** por comida, por día y por semana, y una **lista de compras** agrupada por tienda (D1 / Ara / cualquiera de las dos) con paquetes completos y su costo.
- Permitir **regenerar otro menú** (otra combinación de platos) e **imprimir / guardar en PDF**.
- Cumplir el estándar SEO del sitio: title y description únicos, canonical, JSON-LD (WebApplication + FAQPage + BreadcrumbList), sitemap, contenido propio de ~700–900 palabras, FAQ, enlazado interno.
- Todo ocurre en el navegador: sin registro, sin backend y sin enviar datos personales.

## 3. No-objetivos y anti-objetivos

- Sin cuentas, historial ni guardado entre visitas (como mucho, el formulario recuerda lo escrito mientras la página está abierta).
- No es una dieta clínica ni una prescripción: solo adultos de 18 a 80 años; diabetes, embarazo, lactancia, enfermedad renal o hepática, trastornos de la conducta alimentaria u otras condiciones → aviso para acudir a un profesional. No se prometen resultados.
- No pretende precios exactos ni en tiempo real. No se hace scraping de D1 ni de Ara: los precios son **referencias típicas editables** en un archivo del proyecto.
- No se cambia el idioma ni la moneda del resto del sitio (que sigue en `es-ES`); solo esta página usa tratamiento y moneda de Colombia.
- No se añaden dependencias npm ni servicios externos.

## 4. Restricciones

- Sitio estático generado con `build.mjs`; plantillas en `src/templates.mjs`, JS del cliente en `src/app.js`, estilos en `src/styles.css`. Sin frameworks.
- Debe funcionar publicado en subruta (`/Saludactiva-/`): todos los recursos y enlaces internos, relativos.
- `node build.mjs` y `node scripts/check.mjs` deben terminar en verde (title ≤ 65 caracteres, description 110–165, un solo `<h1>`, JSON-LD válido, enlaces internos existentes, og:image existente).
- El contenido de salud exige tono prudente, sin curas milagrosas, con avisos y fuentes cuando se citen.
- Rendimiento: el código del generador y los datos solo se cargan en esta página, no en el resto del sitio.
- Precios en COP y alimentos habituales de Colombia (arepa, huevos, arroz, lentejas, fríjoles, plátano, yuca, papa, pollo, atún, panela, avena, leche…).

## 5. Enfoques considerados

| Enfoque | Qué es | Por qué |
|---|---|---|
| **A. Generador con costos** | Página nueva con formulario y menú semanal generado en el navegador, con precios y lista de compras | **Elegido por el usuario.** Es el más completo, personalizado y compartible |
| B. Menús fijos por presupuesto | 3–4 planes semanales escritos, sin generador | Descartado para esta fase: no es personalizado |
| C. Híbrido | A + artículos con menús fijos que enlacen al generador | Pospuesto: se puede añadir después sin rehacer nada |

## 6. Lo que verá y hará el usuario

Página: `/herramientas/generador-dieta-personalizada.html`.

### 6.1 Formulario

Mismo componente visual que las calculadoras actuales (`form.calc[data-calc="dieta"]`, `.calc-grid`, `.calc-error`, `.calc-result`):

| Campo | Control | Reglas |
|---|---|---|
| Sexo | select: Mujer / Hombre | obligatorio |
| Edad | número | 18–80 años |
| Peso | número (kg) | 40–250 kg |
| Altura | número (cm) | 130–220 cm |
| Nivel de actividad | select con los mismos valores que la calculadora de calorías (1,2 / 1,375 / 1,55 / 1,725 / 1,9) | obligatorio |
| Objetivo | select: Perder grasa / Mantener peso / Ganar músculo | obligatorio |
| Comidas al día | select: 3 / 4 / 5 | por defecto 4 |
| Alimentación | select: Como de todo / Vegetariano / Sin lactosa | por defecto «como de todo» |

Botones: **«Generar mi menú semanal»** (submit) y **«Limpiar»** (reset). Los errores se muestran en `.calc-error` con el mismo patrón actual. Al corregir datos hay que volver a pulsar el botón.

El contenedor del resultado (`.calc-result`) se coloca **fuera** del `<form>` (como hermano suyo, dentro del mismo bloque de `t.form`), para poder ocultar el formulario al imprimir sin ocultar el resultado.

### 6.2 Resultado (en `.calc-result`, `aria-live="polite"`)

1. **Resumen**: kcal/día, proteína (g), carbohidratos (g) y grasas (g) **objetivo frente a la media real del menú** (por día); costo estimado del día y de la semana (redondeado a 100 COP). Si se aplica el suelo de seguridad calórico, un aviso.
2. **Menú de 7 días** (lunes a domingo), cada día con sus comidas: nombre del plato, lista de porciones con cantidad (p. ej. «2 huevos», «1 ½ taza de arroz»), kcal y costo de la comida, y total del día.
3. **Lista de compras semanal**: por tienda (D1, Ara, «en cualquiera de las dos»), cada alimento con paquetes completos a comprar («2 bolsas de 500 g»), costo estimado por tienda y total. Explicación breve de que se redondea a paquetes completos.
4. **Botones de resultado**: «Otro menú» (regenera con otra semilla) y «Imprimir / Guardar en PDF» (llama a `window.print()`).
5. **Notas**: aviso médico (orientativo, no sustituye a profesional; no apto para menores ni condiciones especiales sin supervisión) y aviso de precios («precios de referencia en tiendas D1 y Ara, aproximados y variables por ciudad y fecha; actualizados el …»).

Formato de números y moneda: `Intl.NumberFormat('es-CO')` → coma decimal, punto de miles, `$ 123.400` (COP sin decimales, redondeo a 100).

### 6.3 Contenido SEO bajo el formulario

- Explicación de cómo funciona (3–4 pasos), qué alimentos y tiendas se usan, cómo se calcula el costo, cómo usar la lista de compras, cómo ajustar el menú a tu presupuesto.
- Tabla de ejemplo con algunos alimentos y precios de referencia (COP).
- FAQ (4–5 preguntas): ¿es gratis?, ¿sirve si tengo diabetes o estoy embarazada?, ¿cómo se calculan los precios?, ¿puedo usarla fuera de Colombia?, ¿los menús se repiten?
- Autoría, fecha de actualización y aviso de responsabilidad (los mismos componentes que el resto de herramientas).

## 7. Datos y precios — `content/diet.mjs`

Todo el contenido editable vive en un archivo nuevo, `content/diet.mjs`, que exporta `DIET_DATA` y `DIET_TOOL`.

### 7.1 Alimentos (`foods`, ~40–45)

Cada alimento:

| Campo | Significado | Ejemplo |
|---|---|---|
| `id` | identificador único | `arroz` |
| `name` | nombre visible | `Arroz blanco` |
| `store` | tienda de referencia | `'D1'`, `'Ara'` o `'ambas'` |
| `portion` | texto de la porción comestible | `1 taza cocida` |
| `kcal`, `prot`, `carb`, `fat` | macros por porción | `205`, `4`, `45`, `0.4` |
| `pack` | paquete que se compra | `bolsa de 500 g` |
| `packPrice` | precio de referencia del paquete en COP | `2.500` |
| `portionsPerPack` | porciones comestibles que rinde un paquete | `10` |
| `qtyStep`, `min`, `max` | redondeo y límites de la cantidad en un plato | `0.25`, `0.25`, `2` |
| `tags` | `vegano`, `vegetariano`, `sin-lactosa`, `sin-gluten`… | `['vegano','vegetariano','sin-lactosa','sin-gluten']` |

Categorías mínimas: proteínas animales (pollo, huevo, atún, carne de res/pescado económico, queso), proteínas vegetales (lentejas, fríjoles, garbanzos, soya/texturizada si aplica), carbohidratos (arroz, arepa, plátano, yuca, papa, pasta, pan, avena, maíz), grasas (aceite, aguacate, maní), verduras y frutas económicas (tomate, cebolla, zanahoria, repollo, espinaca, banano, papaya, naranja, mora), lácteos (leche, queso, yogurt), otros (panela, chocolate de mesa, condimentos). Las cantidades son de porción comestible y los macros, cifras redondas basadas en tablas de composición de alimentos; los precios, referencias típicas de D1/Ara 2025–2026 (paquete ÷ porciones). El archivo lleva `updated` y una nota de cómo actualizar precios.

### 7.2 Platos o plantillas de comida (`meals`, ~50–60)

Cada plato: `id`, `name` («Arepa con huevos pericos y chocolate»), `slots` (en qué comidas encaja: `desayuno`, `media`, `almuerzo`, `merienda`, `cena`), `items` (`[{ food: 'huevo', qty: 2 }, …]`), `prep` (una línea opcional de preparación). Los macros y el costo **no se escriben a mano**: se calculan a partir de los alimentos.

Las etiquetas dietéticas de un plato se derivan de sus alimentos (un plato es vegetariano si todos sus alimentos lo son; sin lactosa si ninguno lleva lácteo…).

Requisitos de cobertura: al menos 5 desayunos, 6 almuerzos, 6 cenas y 4 meriendas/medias por cada patrón (omnívoro, vegetariano y sin lactosa), para que el generador siempre tenga de dónde elegir.

### 7.3 Validación de datos

`scripts/check.mjs` valida los datos (al importar `content/diet.mjs`): ids únicos, alimentos referenciados existentes, valores positivos, `portionsPerPack > 0`, cobertura mínima por preferencia y slot, y que cada plato tenga items. Un fallo aquí debe romper la comprobación.

## 8. Lógica del generador — `src/diet.js`

Archivo nuevo solo para esta página; `build.mjs` lo copia a `dist/assets/diet.js` con hash de caché y lo carga con `defer` únicamente en la página de la dieta. Lee los datos del `<script type="application/json" id="dieta-data">` que el build incrusta en la página (JSON con `<` escapado como `\u003c`). No depende de `app.js`; registra su propio listener sobre `form[data-calc="dieta"]`.

1. **Cálculo energético** (igual que la calculadora de calorías): TMB = 10·peso + 6,25·altura − 5·edad + (hombre ? +5 : −161); GET = TMB × actividad; objetivo: perder = GET × 0,80, mantener = GET, ganar = GET × 1,12. Suelo de seguridad: 1.200 kcal (mujeres) / 1.500 kcal (hombres); si se aplica, se avisa.
2. **Macros objetivo**: proteína = peso × 1,8 (perder) / 1,6 (mantener) / 2,0 (ganar) g/kg, redondeada a 5 g; grasa = 27 % de las kcal; carbohidratos = resto. El menú busca quedar a **±10 % del objetivo de proteína** (ver paso 5); grasas e hidratos son orientativos y se muestran como media real.
3. **Reparto por comida**:
   - 3 comidas: desayuno 30 %, almuerzo 40 %, cena 30 %.
   - 4: desayuno 27 %, almuerzo 38 %, merienda 10 %, cena 25 %.
   - 5: desayuno 25 %, media mañana 10 %, almuerzo 35 %, merienda 10 %, cena 20 %.
4. **Selección de platos**: PRNG con semilla (mulberry32); «Otro menú» genera una semilla nueva. Para cada día y comida se elige al azar entre los platos elegibles (slot ∩ preferencia), **puntuando por densidad de proteína** (se prefieren los platos que ayudan a cubrir la proteína de la comida) y evitando repetir el mismo plato en los últimos 3 días; si no hay suficientes candidatos, se relaja la restricción. En almuerzo y cena se procura que la fuente principal de proteína no coincida el mismo día.
5. **Ajuste de raciones**: factor = kcal objetivo de la comida / kcal base del plato; cada cantidad se multiplica por el factor y se cuantiza con `qtyStep`, `min` y `max` del alimento (huevos y unidades enteras de un paso; arroz/pasta/legumbres de 0,25; carnes de 0,5…). Después, pases de corrección sobre el día completo: (a) si las kcal quedan fuera de ±7 % del objetivo, se ajusta la ración del alimento principal del día (arroz, arepa, pan, plátano, aceite o proteína) con los límites relajados, hasta 3 pases; (b) si la proteína queda por debajo del 90 % del objetivo, se refuerza o añade una porción de proteína magra (huevo, pollo, atún, lentejas…) en la comida con más margen. Se recalcula todo con las cantidades finales. Si tras los pases no se alcanza el objetivo (solo en casos extremos), se muestra el valor real y una nota.
6. **Costos**: costo de la comida = Σ (cantidad / `portionsPerPack`) × `packPrice`; día = suma de comidas; semana = suma de días. La **lista de compras** suma las cantidades de cada alimento en los 7 días, las convierte en paquetes completos (`Math.ceil`, con tolerancia del 5 % para no comprar un paquete extra por una fracción mínima) y calcula el costo de la lista; el resultado muestra el costo del menú y el de la lista (que puede ser algo mayor por el redondeo a paquetes).
7. **Presentación**: cantidades legibles (fracciones ¼, ½, ¾), nombres de tienda y moneda con `Intl.NumberFormat('es-CO')` y respaldo manual si no existe.
8. **Errores**: mensajes concretos en `.calc-error`; el resultado anterior se oculta si hay error. Reset limpia error y resultado.

## 9. Integración en el sitio

- **`content/diet.mjs`**: exporta `DIET_TOOL` con la misma forma que los elementos de `TOOLS` (`slug: 'generador-dieta-personalizada'`, `calc: 'dieta'`, `name`, `seoTitle`, `title`, `description`, `excerpt`, `updated: '2026-12-31'`, `icon`, `form`, `content`, `faq`) más `eyebrow: 'Herramienta gratuita'`, `lang: 'es-CO'`, `priceCurrency: 'COP'` y `script: 'diet'`.
- **`build.mjs`**: `const tools = [...TOOLS, DIET_TOOL]` en `ctx.tools` (así aparece sola en la parrilla de inicio, barra lateral de herramientas, página de herramientas y sitemap). Copia `src/diet.js` a `dist/assets/diet.js` con hash. `setAssets` incluye `diet`. Al renderizar la herramienta, `toolPage` incrusta el JSON de datos y el script.
- **`src/templates.mjs`**:
  - `layout()` acepta `extraScripts` (etiquetas `<script>` extra antes de `</body>`).
  - `toolPage()`: usa `t.eyebrow || 'Calculadora gratuita'`; `inLanguage` del JSON-LD = `t.lang || 'es-ES'`; `priceCurrency` = `t.priceCurrency || 'EUR'`; si `t.data` existe, añade `<script type="application/json" id="dieta-data">` al cuerpo (las herramientas normales no llevan nada).
  - `TOOL_RELATED['generador-dieta-personalizada']`: déficit calórico, proteína, hidratación (artículos existentes).
- **`src/app.js`**: sin cambios funcionales; el generador vive aparte.
- **`src/styles.css`**: estilos nuevos para resumen, días, comidas, lista de compras, badges y reglas `@media print`.
- **`content/legal.mjs`**: añadir una frase en Privacidad indicando que el generador de dieta se ejecuta en el navegador y no envía datos.
- **`content/tools.mjs`**: sin cambios (o solo si se quiere mencionar el generador en el texto de otra herramienta; no es necesario).
- **`README.md`**: sección breve de cómo actualizar precios, alimentos y platos; y que el generador está en `content/diet.mjs` + `src/diet.js`.

## 10. Impresión

Al imprimir con un resultado visible se imprime **solo el resultado**: resumen, menú de 7 días, lista de compras y avisos, más un pie «Precios de referencia D1/Ara — actualizado el …». `@media print` oculta cabecera, pie, barra lateral, anuncios, hero, texto SEO, FAQ, autor, formulario y botones; el resultado se muestra a ancho completo en blanco y negro legible, sin cortes dentro de un día (`break-inside: avoid`). El contenedor del resultado va fuera del `<form>` (ver §6.1) para que ocultar el formulario no oculte el resultado. «Imprimir / Guardar en PDF» ejecuta `window.print()`; el navegador ofrece guardar como PDF.

## 11. SEO de la página

- **URL**: `/herramientas/generador-dieta-personalizada.html`.
- **`<title>`**: «Dieta personalizada económica en Colombia (D1, Ara) | SaludActiva» (65 caracteres; el layout no añade la marca porque el título completo ya cabe).
- **`<h1>`**: «Generador de dieta personalizada económica para Colombia».
- **Meta description**: única, 110–165 caracteres, con «menú semanal», «D1 y Ara», «COP», «gratis».
- **JSON-LD**: `WebApplication` (HealthApplication, `priceCurrency: COP`, `inLanguage: es-CO`), `FAQPage`, `BreadcrumbList` (Inicio → Herramientas → Generador de dieta personalizada). Breadcrumb visible coherente.
- **Open Graph**: imagen por defecto del sitio (no se genera imagen propia en esta fase).
- **Enlazado interno**: aparece en la parrilla de herramientas, barra lateral y menú; enlaza a los artículos de déficit calórico, proteína e hidratación y a las calculadoras de calorías y proteína.

## 12. Privacidad y avisos

- Los datos del formulario no salen del navegador ni se guardan; no hay cookies nuevas.
- Aviso médico visible en el resultado y en el texto de la página; no se promete ni se garantiza pérdida de grasa ni ganancia muscular.
- Aviso de precios: referencia editable, aproximada y variable por ciudad y fecha; no es una oferta ni una tarifa oficial de D1/Ara.

## 13. Verificación

1. `node build.mjs` y `node scripts/check.mjs` en verde (incluida la validación de datos de dieta).
2. Pruebas de DOM con linkedom en la carpeta temporal de pruebas existente (`/data/data/com.termux/files/usr/tmp/opencode/sa-test`):
   - Matriz de perfiles típicos (pesos 50–120 kg, alturas 150–195 cm, edades 18–65, las 5 actividades, 3 objetivos, 3 preferencias y 3 números de comidas): 7 días sin errores, kcal diarias dentro de ±10 % del objetivo y proteína media ≥ 90 % del objetivo (cuando el patrón elegido permite cubrirla).
   - Casos extremos (40 kg, 250 kg, 130 cm, 220 cm, 80 años, actividad 1,9): no fallan ni cuelgan; si no se alcanza el objetivo, se muestra el valor real y una nota.
   - «Vegetariano» no incluye alimentos no vegetarianos; «sin lactosa» no incluye lácteos.
   - La lista de compras agrupa por tienda, los totales son positivos y el costo del menú es coherente con la suma de días.
   - «Otro menú» cambia la selección; los errores de validación se muestran; el botón de imprimir llama a `window.print`; el resultado se renderiza fuera del formulario.
3. Comprobación manual en navegador (local): generar, revisar el menú, la lista de compras y la vista previa de impresión (solo el resultado + avisos + pie de precios).

## 14. Lo que queda a decisión de quien construye

- Los alimentos, platos y precios concretos (referencias típicas D1/Ara en COP, marcados como editables) y su redondeo.
- El estilo exacto de las tarjetas de día/lista de compras dentro de la línea visual actual.
- La redacción final del contenido SEO y de las FAQ (respetando los límites de longitud).
- Detalles de cuantización de raciones y de resolución de empates en la selección aleatoria.
