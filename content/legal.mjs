// Páginas institucionales y legales. Sustituye los campos entre corchetes
// ([Nombre o razón social], [NIF], [domicilio]) por tus datos reales antes de publicar.
export const PAGES = [
  {
    slug: 'sobre-nosotros',
    eyebrow: 'Quiénes somos',
    h1: 'Sobre nosotros',
    seoTitle: 'Sobre nosotros: cómo creamos contenido de salud fiable',
    description: 'Conoce la misión de SaludActiva, cómo elaboramos y actualizamos nuestros contenidos de salud, nutrición y entrenamiento y nuestro compromiso editorial.',
    updated: '2026-12-15',
    schemaType: 'AboutPage',
    showCta: true,
    content: `
<p class="article-lead">SaludActiva nace de una idea sencilla: la información sobre salud y ejercicio debería ser clara, práctica y estar basada en la evidencia, no en titulares exagerados ni en dietas milagro.</p>

<h2>Nuestra misión</h2>
<p>Queremos ayudarte a tomar mejores decisiones sobre tu cuerpo sin que necesites un máster en fisiología. Por eso escribimos guías que explican el <em>por qué</em> de las cosas, con pasos concretos y herramientas gratuitas (calculadoras de IMC, calorías, proteína e hidratación) para que puedas aplicarlo desde hoy.</p>
<p>Nos dirigimos a personas adultas que empiezan o retoman el ejercicio, que quieren ordenar su alimentación o que simplemente quieren entender qué dice la ciencia sobre el sueño, la grasa corporal o la proteína. No vendemos suplementos ni planes milagro, y no aceptamos patrocinios que condicionen el contenido.</p>

<h2>Qué encontrarás en el sitio</h2>
<ul>
  <li><strong>Entrenamiento:</strong> rutinas para casa y gimnasio, cómo ordenar cardio y fuerza, HIIT seguro para principiantes.</li>
  <li><strong>Nutrición:</strong> proteína, hidratación y hábitos sostenibles, con tablas de alimentos y ejemplos de menús.</li>
  <li><strong>Pérdida de peso:</strong> déficit calórico explicado paso a paso y estrategias realistas para perder grasa.</li>
  <li><strong>Bienestar:</strong> higiene del sueño, movilidad y estiramientos, ejercicio y salud mental.</li>
  <li><strong>Calculadoras gratuitas:</strong> resultados orientativos al instante, sin registro.</li>
</ul>

<h2>Cómo elaboramos el contenido</h2>
<ol>
  <li><strong>Elección del tema:</strong> partimos de las dudas más frecuentes de las personas que empiezan a cuidarse y de los temas con mayor demanda de información fiable.</li>
  <li><strong>Documentación:</strong> consultamos guías clínicas, organismos de referencia (OMS, EFSA, ACSM) y revisiones sistemáticas o metaanálisis recientes.</li>
  <li><strong>Redacción:</strong> escribimos en lenguaje claro, con ejemplos prácticos, cifras contrastadas y advertencias cuando el tema lo requiere.</li>
  <li><strong>Actualización:</strong> revisamos fechas, enlaces y recomendaciones de forma periódica y anotamos la fecha de última actualización en cada página.</li>
</ol>

<h2>Nuestros compromisos</h2>
<ul>
  <li><strong>Independencia:</strong> la publicidad (Google AdSense) se muestra de forma claramente etiquetada y no influye en lo que escribimos.</li>
  <li><strong>Transparencia:</strong> si nos equivocamos, corregimos. Puedes escribirnos desde la página de contacto.</li>
  <li><strong>Prudencia:</strong> no damos consejo médico individual. Nuestros artículos son educativos y siempre recomendamos acudir a un profesional sanitario ante dudas o condiciones de salud.</li>
</ul>

<h2>Equipo</h2>
<p>Los contenidos son elaborados por el equipo editorial de SaludActiva. Si eres profesional sanitario y quieres colaborar como revisor o autor, escríbenos desde la página de <a href="/contacto.html">contacto</a>.</p>

<div class="callout">
  <strong class="title">¿Quieres proponer un tema o avisar de un error?</strong>
  <p>Nos ayuda mucho. Escríbenos a través de la página de <a href="/contacto.html">contacto</a> y lo revisaremos lo antes posible.</p>
</div>`,
  },
  {
    slug: 'politica-editorial',
    eyebrow: 'Transparencia',
    h1: 'Política editorial',
    seoTitle: 'Política editorial: fuentes, revisión y publicidad',
    description: 'Política editorial de SaludActiva: fuentes que utilizamos, proceso de revisión y actualización, uso de inteligencia artificial, publicidad y correcciones.',
    updated: '2026-12-15',
    schemaType: 'WebPage',
    content: `
<p class="article-lead">La salud es un tema sensible (lo que Google denomina contenido YMYL, <em>Your Money or Your Life</em>). Por eso nos tomamos muy en serio cómo investigamos, escribimos, revisamos y financiamos lo que publicamos.</p>

<h2>1. Fuentes que utilizamos</h2>
<p>Priorizamos la evidencia de mayor calidad disponible: revisiones sistemáticas y metaanálisis, guías clínicas de sociedades científicas y documentos de organismos públicos como la Organización Mundial de la Salud (OMS), la Autoridad Europea de Seguridad Alimentaria (EFSA) o el American College of Sports Medicine (ACSM). Cuando un tema es controvertido, lo decimos y explicamos las posturas.</p>

<h2>2. Proceso de elaboración y revisión</h2>
<ol>
  <li>Selección del tema y búsqueda de fuentes primarias y secundarias.</li>
  <li>Redacción de un borrador con estructura clara: qué dice la evidencia, cómo se aplica y qué límites tiene.</li>
  <li>Comprobación de cifras, unidades y afirmaciones por una segunda persona del equipo.</li>
  <li>Revisión periódica y actualización de la fecha visible en cada artículo y calculadora.</li>
</ol>
<p>Los contenidos clínicos deben ser revisados por un profesional sanitario cualificado antes de su publicación o actualización. <em>(Nota para el propietario del sitio: sustituye este párrafo por el nombre y titulación real de tu revisor sanitario cuando lo tengas; no inventes credenciales.)</em></p>

<h2>3. Uso de inteligencia artificial</h2>
<p>Podemos utilizar herramientas de inteligencia artificial como apoyo para la redacción, la organización de borradores o la revisión de estilo. Ninguna información se publica sin verificación humana de las fuentes, los datos y las recomendaciones.</p>

<h2>4. Publicidad e independencia</h2>
<p>SaludActiva se financia con publicidad de Google AdSense y, en su caso, con colaboraciones claramente identificadas. Los anuncios se muestran en espacios etiquetados como “Publicidad” y no implican recomendación del anunciante. Ningún anunciante decide sobre el contenido editorial ni tenemos enlaces de afiliado no declarados.</p>

<h2>5. Correcciones</h2>
<p>Si detectas un error, escríbenos mediante la página de <a href="/contacto.html">contacto</a>. Revisaremos el contenido y, si procede, lo corregiremos dejando constancia de la actualización.</p>

<h2>6. Aviso médico</h2>
<p>Nuestro contenido es informativo y educativo y no sustituye una consulta médica, nutricional o de fisioterapia. No respondemos consultas clínicas individuales por correo. En caso de urgencia, acude a los servicios de emergencia.</p>`,
  },
  {
    slug: 'aviso-legal',
    eyebrow: 'Información legal',
    h1: 'Aviso legal',
    seoTitle: 'Aviso legal',
    description: 'Aviso legal de SaludActiva: datos del titular, condiciones de acceso y uso del sitio web, propiedad intelectual, responsabilidades y legislación aplicable.',
    updated: '2026-12-15',
    schemaType: 'WebPage',
    content: `
<p class="article-lead">En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos identificativos del titular de este sitio web.</p>

<h2>1. Datos del titular</h2>
<ul>
  <li><strong>Titular:</strong> [Nombre o razón social del titular]</li>
  <li><strong>NIF / CIF:</strong> [NIF]</li>
  <li><strong>Domicilio:</strong> [Domicilio fiscal]</li>
  <li><strong>Correo electrónico de contacto:</strong> <a href="mailto:{{email}}">{{email}}</a></li>
  <li><strong>Nombre del sitio:</strong> {{name}} ({{url}})</li>
</ul>
<p class="note">Antes de publicar el sitio, sustituye los campos entre corchetes por tus datos reales. Si no ejerces actividad profesional o empresarial, puedes simplificar este apartado con tu nombre y correo electrónico.</p>

<h2>2. Objeto y condiciones de acceso</h2>
<p>Este sitio web tiene carácter informativo y divulgativo sobre salud, nutrición, entrenamiento y bienestar. El acceso es gratuito y implica la aceptación de este aviso legal, de la <a href="/politica-de-privacidad.html">política de privacidad</a> y de la <a href="/politica-de-cookies.html">política de cookies</a>.</p>

<h2>3. Propiedad intelectual e industrial</h2>
<p>Los textos, diseños, logotipos, código y demás contenidos del sitio son titularidad de {{name}} o de sus autores, salvo las imágenes o recursos de terceros debidamente identificados. Queda prohibida su reproducción, distribución o transformación sin autorización expresa, salvo citas breves con enlace al original.</p>

<h2>4. Responsabilidad</h2>
<p>El titular pone el máximo cuidado en que la información esté actualizada y sea correcta, pero no garantiza la ausencia de errores ni la vigencia permanente de los contenidos. La información sanitaria publicada no sustituye la consulta con un profesional. El uso de los contenidos y de las calculadoras es responsabilidad del usuario.</p>
<p>El sitio puede incluir enlaces a páginas de terceros (por ejemplo, organismos oficiales). No nos hacemos responsables de sus contenidos ni de sus políticas de privacidad.</p>

<h2>5. Publicidad</h2>
<p>El sitio muestra anuncios servidos por Google AdSense y puede mostrar espacios publicitarios identificados como tales. El titular no se responsabiliza de los productos o servicios anunciados por terceros.</p>

<h2>6. Legislación aplicable</h2>
<p>La relación entre el titular y el usuario se rige por la legislación española vigente. Para cualquier controversia, las partes se someterán a los juzgados y tribunales del domicilio del titular, cuando la normativa de consumidores lo permita.</p>`,
  },
  {
    slug: 'politica-de-privacidad',
    eyebrow: 'Información legal',
    h1: 'Política de privacidad',
    seoTitle: 'Política de privacidad',
    description: 'Política de privacidad de SaludActiva: responsable, datos que tratamos, finalidades, cookies de Google AdSense, derechos y conservación.',
    updated: '2026-12-15',
    schemaType: 'WebPage',
    content: `
<p class="article-lead">Esta política explica qué datos personales recogemos a través de {{url}}, con qué finalidad, durante cuánto tiempo y cómo puedes ejercer tus derechos, conforme al Reglamento General de Protección de Datos (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).</p>

<h2>1. Responsable del tratamiento</h2>
<ul>
  <li><strong>Responsable:</strong> [Nombre o razón social del titular]</li>
  <li><strong>NIF / CIF:</strong> [NIF]</li>
  <li><strong>Domicilio:</strong> [Domicilio fiscal]</li>
  <li><strong>Correo electrónico:</strong> <a href="mailto:{{email}}">{{email}}</a></li>
</ul>

<h2>2. Qué datos tratamos y de dónde proceden</h2>
<ul>
  <li><strong>Datos que nos facilitas voluntariamente:</strong> nombre, correo electrónico y contenido del mensaje cuando nos escribes desde el formulario de contacto o por correo electrónico.</li>
  <li><strong>Datos técnicos de navegación:</strong> dirección IP, tipo de navegador, dispositivo, páginas visitadas y tiempo de permanencia, obtenidos mediante cookies analíticas o publicitarias solo si aceptas su uso.</li>
  <li><strong>Datos de las calculadoras y del generador de dieta:</strong> el peso, la altura, la edad, las preferencias y los minutos de ejercicio que introduces se procesan únicamente en tu navegador. No se envían ni se almacenan en nuestros servidores.</li>
</ul>

<h2>3. Finalidades y bases jurídicas</h2>
<ul>
  <li><strong>Atender consultas, sugerencias o correcciones</strong> que nos envíes: base jurídica del consentimiento (art. 6.1.a RGPD) y, en su caso, el interés legítimo en responder.</li>
  <li><strong>Analizar el tráfico y mejorar el sitio</strong> (Google Analytics): consentimiento del usuario.</li>
  <li><strong>Mostrar anuncios personalizados o no personalizados</strong> a través de Google AdSense y medir su rendimiento: consentimiento del usuario (con Cookies y el Consent Mode v2 de Google). Sin consentimiento no se cargan scripts publicitarios ni analíticos.</li>
  <li><strong>Cumplir obligaciones legales</strong> y atender posibles responsabilidades: base jurídica del interés legítimo y del cumplimiento de obligaciones legales.</li>
</ul>

<h2>4. Destinatarios y transferencias internacionales</h2>
<p>Utilizamos servicios de terceros que actúan como encargados del tratamiento o responsables independientes:</p>
<ul>
  <li><strong>Google Ireland Limited / Google LLC</strong> (AdSense, Analytics, búsqueda): tratamientos descritos en <a href="https://policies.google.com/technologies/partner-sites?hl=es" rel="nofollow noopener" target="_blank">Cómo utiliza Google la información de sitios que utilizan sus servicios</a>. Puede suponer transferencias internacionales amparadas por Decisiones de Adecuación y Cláusulas Contractuales Tipo.</li>
  <li><strong>Proveedor de alojamiento</strong> del sitio web, que trata datos técnicos por cuenta del responsable.</li>
  <li><strong>Autoridades públicas</strong> cuando exista una obligación legal.</li>
</ul>
<p>No vendemos tus datos personales a terceros.</p>

<h2>5. Conservación</h2>
<p>Los datos de contacto se conservarán el tiempo necesario para atender tu solicitud y, después, durante los plazos de prescripción legales. Los datos técnicos de navegación se conservan según la duración indicada en la <a href="/politica-de-cookies.html">política de cookies</a>.</p>

<h2>6. Tus derechos</h2>
<p>Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar tu consentimiento en cualquier momento, escribiendo a <a href="mailto:{{email}}">{{email}}</a> e indicando el derecho que deseas ejercer. También tienes derecho a reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="nofollow noopener" target="_blank">www.aepd.es</a>).</p>

<h2>7. Menores de edad</h2>
<p>El sitio está dirigido a personas mayores de 14 años. Si eres menor de esa edad, no nos facilites datos personales sin autorización de tus padres o tutores.</p>

<h2>8. Seguridad y cambios</h2>
<p>Aplicamos medidas técnicas y organizativas razonables para proteger tu información (conexión cifrada HTTPS y minimización de datos). Podemos actualizar esta política; la fecha de última actualización aparece al inicio de la página.</p>`,
  },
  {
    slug: 'politica-de-cookies',
    eyebrow: 'Información legal',
    h1: 'Política de cookies',
    seoTitle: 'Política de cookies',
    description: 'Política de cookies de SaludActiva: qué cookies usamos, cookies de Google AdSense y Analytics, cómo aceptarlas, rechazarlas o retirar tu consentimiento.',
    updated: '2026-12-15',
    schemaType: 'WebPage',
    content: `
<p class="article-lead">Las cookies son pequeños archivos que se almacenan en tu dispositivo cuando visitas un sitio web. Sirven para recordar tus preferencias, medir visitas o mostrar publicidad. Aquí te explicamos exactamente qué usamos y cómo puedes controlarlo.</p>

<h2>1. Consentimiento</h2>
<p>Al entrar en el sitio verás un aviso de cookies con dos botones: “Aceptar todas” y “Rechazar”. Solo las cookies técnicas imprescindibles están activas por defecto. Las cookies analíticas y publicitarias de Google se cargan únicamente si pulsas “Aceptar todas”. Si rechazas, no se ejecuta ningún script de medición ni de publicidad personalizada.</p>
<p>Puedes cambiar tu decisión en cualquier momento pulsando <button type="button" class="footer-link-inline" data-cookie-settings>Preferencias de cookies</button> en el pie de página, o borrando los datos de navegación de tu navegador.</p>

<h2>2. Cookies y almacenamiento que utilizamos</h2>
<div class="table-wrap">
  <table>
    <thead><tr><th>Nombre</th><th>Titularidad</th><th>Finalidad</th><th>Duración</th></tr></thead>
    <tbody>
      <tr><td><strong>sa_consent_v1</strong> (almacenamiento local)</td><td>Propia</td><td>Recordar si has aceptado o rechazado las cookies</td><td>Hasta que borres los datos del navegador</td></tr>
      <tr><td><strong>_ga, _ga_*</strong></td><td>Google Analytics</td><td>Medir visitas y comportamiento de forma agregada (solo tras aceptar)</td><td>Hasta 2 años</td></tr>
      <tr><td><strong>__gads, __gpi, _gcl_au</strong></td><td>Google AdSense</td><td>Mostrar anuncios, limitar su frecuencia y medir su rendimiento (solo tras aceptar)</td><td>Hasta 13 meses</td></tr>
      <tr><td><strong>NID, IDE, test_cookie</strong> u otras de dominios de Google</td><td>Google</td><td>Publicidad personalizada, prevención de fraude y medición</td><td>De sesión a 2 años</td></tr>
    </tbody>
  </table>
</div>
<p>Los nombres y duraciones exactos pueden variar según el navegador y las actualizaciones de Google. Para más información, consulta la <a href="https://policies.google.com/technologies/types?hl=es" rel="nofollow noopener" target="_blank">política de cookies de Google</a>.</p>

<h2>3. Proveedores terceros</h2>
<p>Google actúa como proveedor de analítica (Google Analytics) y de publicidad (Google AdSense). Google puede utilizar cookies para mostrar anuncios basados en tus visitas anteriores a este y otros sitios web. Puedes gestionar la publicidad personalizada en:</p>
<ul>
  <li><a href="https://adssettings.google.com" rel="nofollow noopener" target="_blank">Configuración de anuncios de Google</a></li>
  <li><a href="https://www.aboutads.info/choices" rel="nofollow noopener" target="_blank">aboutads.info</a> (asociaciones publicitarias de EE. UU.)</li>
  <li><a href="https://www.youronlinechoices.eu" rel="nofollow noopener" target="_blank">youronlinechoices.eu</a> (Europa)</li>
</ul>

<h2>4. Cómo desactivar las cookies en tu navegador</h2>
<p>Puedes bloquear o eliminar cookies desde la configuración de tu navegador (Chrome, Firefox, Safari, Edge, Opera). Ten en cuenta que algunas funciones del sitio podrían dejar de funcionar correctamente. Como el aviso de cookies solo se guarda en tu navegador, si borras los datos locales volverá a aparecer.</p>

<h2>5. Actualizaciones</h2>
<p>Esta política puede actualizarse cuando cambien las herramientas utilizadas o la normativa aplicable. La fecha de la última revisión figura en la parte superior.</p>`,
  },
  {
    slug: 'terminos-de-uso',
    eyebrow: 'Información legal',
    h1: 'Términos de uso',
    seoTitle: 'Términos de uso',
    description: 'Términos y condiciones de uso de SaludActiva: naturaleza informativa del contenido, obligaciones del usuario, propiedad intelectual, publicidad y responsabilidad.',
    updated: '2026-12-15',
    schemaType: 'WebPage',
    content: `
<p class="article-lead">Estos términos regulan el uso de {{url}}. Al navegar por el sitio aceptas las condiciones que se describen a continuación.</p>

<h2>1. Naturaleza del servicio</h2>
<p>{{name}} es una web de divulgación sobre salud, nutrición, entrenamiento y bienestar. Sus contenidos —artículos, guías, calculadoras y tablas— tienen finalidad informativa y educativa. No constituyen consejo médico, diagnóstico, tratamiento ni prescripción dietética individualizada.</p>

<h2>2. Uso del sitio</h2>
<p>Te comprometes a hacer un uso lícito y respetuoso del sitio, a no intentar vulnerar su seguridad o disponibilidad y a no reproducir sus contenidos sin autorización. El uso de las calculadoras es gratuito y no requiere registro; los resultados son estimaciones orientativas.</p>

<h2>3. Exención de responsabilidad sanitaria</h2>
<p>No sustituimos la valoración de un profesional sanitario. Consulta siempre con tu médico o dietista-nutricionista antes de iniciar una dieta, suplementos o un programa de ejercicio, especialmente si tienes alguna enfermedad, estás embarazada o en lactancia, eres menor de edad o tomas medicación. No nos responsabilizamos de decisiones tomadas exclusivamente a partir de la información del sitio.</p>

<h2>4. Propiedad intelectual</h2>
<p>Los contenidos originales, el diseño y el código son propiedad de {{name}} o se usan con licencia. Se permite enlazar al sitio y citar fragmentos breves indicando la fuente y el enlace. No se permite la copia íntegra ni la explotación comercial sin autorización.</p>

<h2>5. Publicidad y enlaces externos</h2>
<p>El sitio puede mostrar anuncios de Google AdSense y enlaces a webs de terceros. No controlamos ni respaldamos sus contenidos o servicios. Las relaciones publicitarias se identifican como tales.</p>

<h2>6. Modificaciones</h2>
<p>Podemos modificar estos términos, los contenidos o la disponibilidad del sitio en cualquier momento. La versión vigente será la publicada en esta página.</p>

<h2>7. Legislación aplicable</h2>
<p>Estos términos se rigen por la legislación española. Cualquier disputa se someterá a los juzgados y tribunales del domicilio del titular, salvo que la normativa de consumidores establezca otro fuero.</p>`,
  },
];

// Página de contacto (el cuerpo se genera en templates.contactPage)
export const CONTACT_PAGE = {
  slug: 'contacto',
  h1: 'Contacto',
  seoTitle: 'Contacto',
  description: 'Ponte en contacto con el equipo de SaludActiva para resolver dudas, enviar sugerencias, avisar de correcciones o proponer colaboraciones.',
  updated: '2026-12-15',
};
