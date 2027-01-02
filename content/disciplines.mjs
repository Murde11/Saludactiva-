// Disciplinas de entrenamiento con sus planes por nivel (principiante, intermedio y avanzado).
// Añadir una disciplina = añadir un objeto a este array: build.mjs genera su
// página (/disciplinas/<slug>.html), la tarjeta en la portada y su entrada en
// el menú del pie y en el sitemap. Cada disciplina declara sus niveles en `levels`.
export const DISCIPLINES = [
  {
    slug: 'running',
    name: 'Running',
    icon: 'footprints',
    short: 'Tres planes de 8 semanas (principiante, intermedio y avanzado): de caminar a correr hasta preparar un 10 km.',
    title: 'Running: planes de entrenamiento por niveles',
    seoTitle: 'Running: planes para principiante, intermedio y avanzado',
    description:
      'Planes de running para principiante, intermedio y avanzado: de caminar y correr a 5 km hasta un ciclo de 8 semanas para preparar un 10 km.',
    excerpt:
      'Tres planes claros según tu punto de partida: empieza a correr desde cero, pasa de 5 a 10 km o entrena con un ciclo avanzado de rodajes, series y tirada larga.',
    updated: '2027-01-01',
    related: ['cardio-o-pesas-primero', 'hidratacion-cuando-entrenas', 'estiramientos-movilidad-diaria'],
    tools: ['calculadora-calorias', 'calculadora-agua'],
    faq: [
      {
        q: '¿Cómo sé qué nivel de running me corresponde?',
        a: 'Principiante: empiezas desde cero o no corres 20–30 minutos seguidos. Intermedio: ya trotas 30 minutos o haces 5 km con facilidad tres veces por semana. Avanzado: tienes una base de 25–35 km semanales y buscas un 10 km, una media o mejorar marcas. Si dudas entre dos niveles, empieza por el más suave y sube en dos o tres semanas.',
      },
      {
        q: '¿Cuántos días a la semana hay que correr en cada nivel?',
        a: 'En el plan principiante, tres días no consecutivos; en el intermedio, tres o cuatro; en el avanzado, cinco o seis con una o dos sesiones de calidad y el resto a ritmo fácil. El descanso entre sesiones es parte del entrenamiento.',
      },
      {
        q: '¿Qué ritmo debo llevar en los rodajes?',
        a: 'Uno en el que puedas hablar con frases cortas. En las series y cambios de ritmo irás más rápido, pero el 80 % del volumen debe ser cómodo para que tu cuerpo asimile la carga.',
      },
      {
        q: '¿Cuándo debo cambiar de zapatillas?',
        a: 'Como orientación general, cada 500–800 km de uso. Si notas la amortiguación plana, molestias nuevas en las articulaciones o la suela desgastada de forma desigual, es momento de renovarlas.',
      },
    ],
    levels: [
      {
        id: 'principiante',
        name: 'Principiante',
        tagline: 'Empieza desde cero o retoma tras un parón',
        frequency: '3 días por semana',
        duration: '20–40 min por sesión',
        material: 'Calzado deportivo',
        content: `
<div class="keypoints">
  <strong class="title">Claves del plan principiante</strong>
  <ul>
    <li><strong>Tres sesiones semanales no consecutivas</strong> de 20 a 40 minutos, alternando caminata y trote muy suave.</li>
    <li>La primera mitad del plan se camina más de lo que se corre: es normal y prepara tendones, pies y corazón.</li>
    <li>Habla mientras trotas. Si no puedes mantener una conversación con frases cortas, baja el ritmo.</li>
    <li>Añade dos sesiones cortas de fuerza en casa para proteger rodillas y tobillos.</li>
  </ul>
</div>
<h2 id="running-principiante-plan">Plan de 8 semanas para empezar a correr</h2>
<p>Reparte las tres sesiones en días no consecutivos (por ejemplo, lunes, miércoles y sábado). Cada sesión se mide por tiempo, no por distancia, para que el ritmo no te empuje a ir demasiado rápido. En la tabla, «rondas» significa repetir el bloque de trote y caminata el número de veces indicado.</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>Semanas</th><th>Bloque de cada sesión</th><th>Objetivo</th></tr></thead>
    <tbody>
      <tr><td>Semanas 1–2</td><td>8 rondas de 1 min de trote muy suave + 2 min de caminata</td><td>Sumar 24 min de actividad y acostumbrar pies y tendones</td></tr>
      <tr><td>Semanas 3–4</td><td>6 rondas de 2 min de trote + 1 min de caminata</td><td>Mantener el ritmo conversacional durante más tiempo seguido</td></tr>
      <tr><td>Semanas 5–6</td><td>5 rondas de 3 min de trote + 1 min de caminata</td><td>Acercarse al trote continuo sin llegar a la fatiga</td></tr>
      <tr><td>Semanas 7–8</td><td>20–30 min de trote continuo suave (hasta completar 5 km)</td><td>Terminar el plan trotando media hora seguidas o 5 km</td></tr>
    </tbody>
  </table>
</div>
<p>Si una semana se te hace dura (respiración muy agitada, piernas cargadas o molestias), repítela antes de pasar a la siguiente. Si se cancela una sesión por lluvia o agenda, no la recuperes al día siguiente: sigue el orden y mantén el descanso.</p>
<h2 id="running-principiante-calentamiento">Calentamiento y vuelta a la calma</h2>
<p>Antes de cada sesión, dedica 5–6 minutos a caminar a paso ligero, hacer 10 círculos de tobillos por lado, 10 balanceos de pierna y 10 elevaciones de rodilla suaves. Los dos primeros minutos de trote son parte del calentamiento. Al terminar, camina 3–5 minutos hasta recuperar la respiración y estira con suavidad cuádriceps, gemelos e isquiotibiales, sin rebotes y sin buscar dolor. Tienes una rutina completa en <a href="/articulos/estiramientos-movilidad-diaria.html">estiramientos y movilidad diaria</a>.</p>
<h2 id="running-principiante-fuerza">Fuerza complementaria para corredores</h2>
<p>Dos sesiones cortas de 15–20 minutos por semana, en días distintos a los de correr, reducen el riesgo de lesiones por sobrecarga. Haz este circuito con 2–3 series:</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × repeticiones</th><th>Por qué importa</th></tr></thead>
    <tbody>
      <tr><td>Puente de glúteo</td><td>3 × 10–12</td><td>Fortalece glúteos y cadera, clave para el impulso</td></tr>
      <tr><td>Sentadilla búlgara (o zancada)</td><td>2 × 8–10 por pierna</td><td>Estabilidad y fuerza unilateral</td></tr>
      <tr><td>Gemelos de pie</td><td>3 × 12–15</td><td>Previene molestias en tendón de Aquiles y espinillas</td></tr>
      <tr><td>Plancha frontal</td><td>3 × 30–40 s</td><td>Core estable para mantener la postura al cansarte</td></tr>
    </tbody>
  </table>
</div>
<h2 id="running-principiante-progresar">Cómo progresar sin lesionarte</h2>
<ul>
  <li><strong>Regla del 10 %:</strong> cuando pases a trote continuo, aumenta el tiempo o la distancia de una semana a la siguiente como máximo un 10 %.</li>
  <li><strong>Ritmo conversacional:</strong> si a mitad del bloque no puedes decir una frase corta, afloja. Es mejor trotar más lento y completo que ir rápido y cortar.</li>
  <li><strong>Alterna días:</strong> nunca dos sesiones de running seguidas. Entre medias, camina, estira o entrena fuerza.</li>
  <li><strong>Semanas de descarga:</strong> cada cuatro o cinco semanas, reduce el volumen a la mitad durante una semana.</li>
  <li><strong>Molestias puntuales:</strong> agujetas leves y cansancio entran dentro de lo esperado. Dolor que te hace cojear, que aparece siempre en el mismo punto o que no mejora en 48 horas es motivo para parar y consultar.</li>
</ul>
<h2 id="running-principiante-errores">Errores frecuentes al empezar a correr</h2>
<ul>
  <li><strong>Querer llegar a los 5 km en tres semanas.</strong> La adaptación de tendones y huesos va más lenta que la del corazón.</li>
  <li><strong>Saltarse las caminatas como si fueran tiempo perdido.</strong> Caminar es la herramienta que te permite trotar sin parar más adelante.</li>
  <li><strong>Ir rápido porque el primer minuto se siente cómodo.</strong> Guarda energía: el ritmo de conversación es tu brújula.</li>
  <li><strong>Correr con calzado inadecuado o gastado</strong>, o estrenar zapatillas en la sesión más larga de la semana.</li>
  <li><strong>Entrenar con dolor agudo</strong> «porque hay que aguantar». Un dolor que te hace cojear no es parte del entrenamiento.</li>
</ul>
<div class="callout">
  <strong class="title">Consulta antes de correr si…</strong>
  <p>Tienes problemas de corazón, hipertensión sin controlar, asma grave, lesiones recientes de rodilla, tobillo o cadera, sobrepeso importante, estás embarazada o tienes más de 60 años y llevas tiempo sin actividad física. El plan es conservador, pero siempre se adapta mejor con el consejo de un profesional.</p>
</div>
<!--AD-->
<p>Cuando termines las 8 semanas, mantén dos o tres salidas de 20–30 minutos durante un mes antes de pasar al <a href="#nivel-intermedio">plan intermedio</a>. Si quieres hidratarte bien en días de calor, usa la <a href="/herramientas/calculadora-agua.html">calculadora de agua diaria</a> como referencia.</p>
`,
      },
      {
        id: 'intermedio',
        name: 'Intermedio',
        tagline: 'Ya corres 30 minutos y quieres llegar a 10 km',
        frequency: '3–4 días por semana',
        duration: '30–50 min por sesión',
        material: 'Calzado deportivo y reloj',
        content: `
<div class="keypoints">
  <strong class="title">Claves del plan intermedio</strong>
  <ul>
    <li>Punto de partida: trotas 30 minutos seguidos o completas 5 km con facilidad tres veces por semana.</li>
    <li>En 8 semanas pasas de 5 a 10 km combinando <strong>rodaje suave, una sesión de calidad y una tirada larga</strong>.</li>
    <li>La tirada larga siempre a ritmo conversacional: crece como máximo un 10 % por semana.</li>
    <li>Mantén dos días de fuerza y respeta la semana de descarga de la mitad del ciclo.</li>
  </ul>
</div>
<h2 id="running-intermedio-plan">Plan de 8 semanas para pasar de 5 a 10 km</h2>
<p>Este esquema usa tres días principales (rodaje suave, calidad y tirada larga) y deja un cuarto día opcional de trote muy suave de 20–25 minutos. La «calidad» alterna series cortas e intervalos algo más largos a esfuerzo 7/10: debes poder decir frases cortas, nunca esprintar.</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>Semana</th><th>Rodaje suave</th><th>Calidad</th><th>Tirada larga</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>25 min</td><td>6 × 1 min fuerte + 2 min caminando</td><td>6 km suave</td></tr>
      <tr><td>2</td><td>30 min</td><td>8 × 1 min fuerte + 90 s caminando</td><td>7 km suave</td></tr>
      <tr><td>3</td><td>30 min</td><td>5 × 3 min fuertes + 2 min trotando</td><td>8 km suave</td></tr>
      <tr><td>4 (descarga)</td><td>20 min</td><td>6 × 1 min fuerte + 2 min caminando</td><td>5 km suave</td></tr>
      <tr><td>5</td><td>35 min</td><td>6 × 3 min fuertes + 2 min trotando</td><td>9 km suave</td></tr>
      <tr><td>6</td><td>35 min</td><td>4 × 5 min fuertes + 2 min trotando</td><td>9–10 km suave</td></tr>
      <tr><td>7</td><td>30 min</td><td>3 × 8 min fuertes + 2 min trotando</td><td>8 km suave</td></tr>
      <tr><td>8</td><td>20 min</td><td>4 × 1 min fuerte (activación)</td><td>10 km suave o 60 min</td></tr>
    </tbody>
  </table>
</div>
<p>Reparte las sesiones dejando al menos un día entre la calidad y la tirada larga. Si la semana 6 se te hace muy dura, repite la 5 antes de seguir; la semana 8 debe llegar con ganas, no con agotamiento.</p>
<h2 id="running-intermedio-series">Cómo hacer las series sin quemarte</h2>
<ul>
  <li><strong>Calentamiento (10 min):</strong> 6–8 minutos de trote muy suave, movilidad de tobillos y cadera y 2–3 progresiones de 20 segundos.</li>
  <li><strong>Esfuerzo 7/10:</strong> respiración fuerte pero controlada; si no puedes decir una frase corta, has ido demasiado rápido.</li>
  <li><strong>Recuperación:</strong> camina o trota muy despacio durante el tiempo indicado. No pares del todo salvo que lo necesites.</li>
  <li><strong>Vuelta a la calma:</strong> 5 minutos de trote suave o caminata y estiramientos suaves.</li>
</ul>
<h2 id="running-intermedio-fuerza">Fuerza para corredores</h2>
<p>Dos sesiones semanales de 20 minutos, en días de no correr o después de un rodaje fácil:</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × repeticiones</th><th>Objetivo</th></tr></thead>
    <tbody>
      <tr><td>Peso muerto rumano con mancuernas o banda</td><td>3 × 8–10</td><td>Fuerza de isquiotibiales y glúteos</td></tr>
      <tr><td>Sentadilla búlgara</td><td>3 × 8 por pierna</td><td>Estabilidad de rodilla y cadera</td></tr>
      <tr><td>Gemelos de pie con carga</td><td>3 × 12–15</td><td>Tendón de Aquiles resistente</td></tr>
      <tr><td>Puente de glúteo a una pierna</td><td>3 × 10–12</td><td>Potencia y control de la pelvis</td></tr>
      <tr><td>Plancha frontal</td><td>3 × 40 s</td><td>Core estable en tiradas largas</td></tr>
    </tbody>
  </table>
</div>
<h2 id="running-intermedio-errores">Errores frecuentes en nivel intermedio</h2>
<ul>
  <li><strong>Hacer las series demasiado rápido.</strong> La calidad no es correr a tope: es mantener un esfuerzo sostenido y repetible.</li>
  <li><strong>Alargar la tirada larga más del 10 % de una semana a otra.</strong> La prisa en el volumen es la vía más directa a una tendinitis.</li>
  <li><strong>Descuidar fuerza y sueño.</strong> Si duermes poco y no entrenas fuerza, las marcas se estancan y las molestias aparecen; revisa <a href="/articulos/higiene-del-sueno.html">higiene del sueño</a>.</li>
  <li><strong>Estrenar zapatillas el día de la tirada larga</strong> o con las zapatillas ya gastadas.</li>
  <li><strong>Ignorar el dolor que cambia la zancada.</strong> Para, descansa y consulta si no mejora en 48–72 horas.</li>
</ul>
<h2 id="running-intermedio-recuperacion">Recuperación e hidratación</h2>
<p>Para sesiones de menos de 60 minutos, agua antes y después es suficiente; bebe a sorbos durante el día y comprueba que tu orina es de color claro. Puedes usar la <a href="/herramientas/calculadora-calorias.html">calculadora de calorías</a> para orientar tu gasto energético y la <a href="/herramientas/calculadora-agua.html">calculadora de agua</a> para una referencia de hidratación. Si algún día cambias el running por pesas, mira <a href="/articulos/cardio-o-pesas-primero.html">cardio o pesas primero</a>. Cuando encadenes 10 km con comodidad, pasa al <a href="#nivel-avanzado">plan avanzado</a>.</p>
`,
      },
      {
        id: 'avanzado',
        name: 'Avanzado',
        tagline: 'Base de 25–35 km semanales y objetivos de rendimiento',
        frequency: '5–6 días por semana',
        duration: '40–70 min por sesión',
        material: 'Reloj con GPS, calzado y ropa técnica',
        content: `
<div class="keypoints">
  <strong class="title">Claves del plan avanzado</strong>
  <ul>
    <li>Para corredores con base de <strong>25–35 km semanales</strong> que ya completan 10 km y quieren mejorar marcas o preparar una media maratón.</li>
    <li>Ciclo de 8 semanas con cinco o seis salidas: rodajes fáciles, una o dos sesiones de calidad y una tirada larga.</li>
    <li>Regla <strong>80/20</strong>: el 80 % del volumen a ritmo fácil y solo el 20 % a intensidad.</li>
    <li>Dos sesiones de fuerza, una descarga en la semana 4 y otra al final del ciclo.</li>
  </ul>
</div>
<h2 id="running-avanzado-plan">Ciclo de 8 semanas: rodaje, calidad y tirada larga</h2>
<p>Los ritmos de las sesiones de calidad son orientativos: «ritmo 5 km» y «ritmo 10 km» significan el ritmo que podrías mantener en una carrera de esas distancias, no tu máximo de un día suelto. Los rodajes fáciles se hacen a ritmo conversacional, incluso los días en que te sientas con fuerza.</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>Semana</th><th>Rodajes fáciles</th><th>Calidad</th><th>Tirada larga</th><th>Volumen aprox.</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>2 × 8 km</td><td>8 × 400 m a ritmo 5 km (rec. 90 s)</td><td>14 km</td><td>35 km</td></tr>
      <tr><td>2</td><td>2 × 8 km</td><td>Tempo 2 × 10 min (rec. 3 min)</td><td>16 km</td><td>38 km</td></tr>
      <tr><td>3</td><td>2 × 8 km</td><td>6 × 1000 m a ritmo 10 km (rec. 2 min)</td><td>18 km</td><td>42 km</td></tr>
      <tr><td>4 (descarga)</td><td>2 × 6 km</td><td>6 × 200 m rápidos y cómodos</td><td>10 km</td><td>25 km</td></tr>
      <tr><td>5</td><td>2 × 9 km</td><td>Progresivo 12 km (últimos 4 km a ritmo medio)</td><td>18 km</td><td>44 km</td></tr>
      <tr><td>6</td><td>2 × 9 km</td><td>4 × 2000 m a ritmo 10 km (rec. 2–3 min)</td><td>20 km</td><td>47 km</td></tr>
      <tr><td>7</td><td>2 × 8 km</td><td>Tempo 20 min + 4 × 200 m</td><td>14 km</td><td>35 km</td></tr>
      <tr><td>8</td><td>2 × 6 km + activación 4 km</td><td>4 × 100 m suaves (activación)</td><td>10 km o media maratón</td><td>30 km + test</td></tr>
    </tbody>
  </table>
</div>
<p>La recuperación entre series puede ser caminando o trotando muy suave; elige lo que te permita repetir el ritmo objetivo en la última repetición. Si una sesión de calidad sale mal dos semanas seguidas, reduce el volumen un 20 % y revisa sueño y comida antes de forzar.</p>
<h2 id="running-avanzado-ritmos">Distribución 80/20 y ritmos</h2>
<ul>
  <li><strong>Fácil:</strong> puedes mantener una conversación completa. Es el ritmo de todos los rodajes y de la mayor parte del plan.</li>
  <li><strong>Tempo:</strong> esfuerzo cómodo-duro, puedes decir frases cortas. No debe dejarte tirado el día siguiente.</li>
  <li><strong>Series:</strong> a ritmo de 5 km o 10 km, repetibles y con técnica estable cuando llega el cansancio.</li>
  <li><strong>Progresivo:</strong> empieza fácil y baja el ritmo en los últimos kilómetros sin llegar al máximo.</li>
</ul>
<h2 id="running-avanzado-fuerza">Fuerza y prevención de lesiones</h2>
<p>Dos días por semana, 25–30 minutos, integrados como sesiones de fuerza o como complemento después de un rodaje fácil:</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × repeticiones</th><th>Objetivo</th></tr></thead>
    <tbody>
      <tr><td>Peso muerto rumano</td><td>3 × 6–8</td><td>Cadena posterior fuerte y económica</td></tr>
      <tr><td>Sentadilla búlgara</td><td>3 × 8 por pierna</td><td>Estabilidad y potencia unilateral</td></tr>
      <tr><td>Gemelos con carga</td><td>4 × 10–12</td><td>Tendón de Aquiles y prevención de espinillas</td></tr>
      <tr><td>Puente de glúteo</td><td>3 × 12</td><td>Glúteo activo y pelvis estable</td></tr>
      <tr><td>Plancha lateral</td><td>3 × 30–40 s por lado</td><td>Core lateral para la zancada</td></tr>
    </tbody>
  </table>
</div>
<h2 id="running-avanzado-tirada">Tirada larga, hidratación y nutrición</h2>
<p>En salidas de más de 60–90 minutos, lleva agua y valora geles o bebida con carbohidratos (como orientación, 30–60 g por hora) si ya los has probado en entrenamientos. En días de calor añade sales o bebida isotónica y cuida la hidratación antes de salir; puedes estimar tu referencia con la <a href="/herramientas/calculadora-agua.html">calculadora de agua</a> y tu gasto con la <a href="/herramientas/calculadora-calorias.html">calculadora de calorías</a>. Desayuna 2–3 horas antes de la tirada larga y prueba cualquier gel o comida nueva lejos del día de la prueba.</p>
<h2 id="running-avanzado-errores">Errores frecuentes en nivel avanzado</h2>
<ul>
  <li><strong>Hacer todas las salidas a ritmo medio.</strong> Es la forma más común de estancarse: fácil de verdad, rápido de verdad, poco terreno intermedio.</li>
  <li><strong>Añadir volumen demasiado rápido</strong> o saltarse la semana de descarga.</li>
  <li><strong>Ignorar el sueño y el estrés:</strong> si el pulso en rodajes fáciles sube de forma sostenida, toca bajar carga; revisa <a href="/articulos/higiene-del-sueno.html">higiene del sueño</a>.</li>
  <li><strong>Correr con molestias que cambian la zancada</strong> o competir todos los fines de semana.</li>
  <li><strong>No registrar sesiones y sensaciones:</strong> sin datos no sabes si el ciclo funciona.</li>
</ul>
<div class="callout">
  <strong class="title">Señales para bajar el ritmo</strong>
  <p>Dolor que modifica la forma de correr, pulso elevado en rodajes fáciles durante varios días, insomnio o irritabilidad son avisos para hacer una semana de descarga. Si el dolor no cede en una semana, consulta con un profesional sanitario. También puedes complementar con <a href="/articulos/estiramientos-movilidad-diaria.html">estiramientos y movilidad</a> y con un día de fuerza de tren superior, como el <a href="/disciplinas/calistenia.html">plan de calistenia</a>.</p>
</div>
`,
      },
    ],
  },
  {
    slug: 'calistenia',
    name: 'Calistenia',
    icon: 'pull-up',
    short: 'Planes de calistenia en casa para principiante, intermedio y avanzado: de las flexiones en pared a las dominadas lastradas.',
    title: 'Calistenia: planes de entrenamiento por niveles',
    seoTitle: 'Calistenia: planes principiante, intermedio y avanzado',
    description:
      'Rutinas de calistenia para principiante, intermedio y avanzado: tres planes en casa con progresiones, tablas de sesiones y cómo ganar fuerza sin gimnasio.',
    excerpt:
      'Entrena con tu peso según tu nivel: desde la primera flexión en pared hasta dominadas, fondos y ejercicios de skill avanzados, con tres rutinas semanales listas para seguir.',
    updated: '2027-01-01',
    related: ['como-empezar-a-entrenar-en-casa', 'rutina-full-body-principiantes', 'cuanta-proteina-necesitas-al-dia'],
    tools: ['calculadora-imc', 'calculadora-proteina', 'calculadora-calorias'],
    faq: [
      {
        q: '¿Cómo elijo mi nivel de calistenia?',
        a: 'Principiante: aún no haces flexiones completas o estás empezando. Intermedio: haces 3 series de 10 flexiones, sentadillas y remos, y quieres dominadas y fondos. Avanzado: ya haces dominadas, fondos y pistol con soltura y buscas lastre o skills. Ante la duda, elige el plan más suave.',
      },
      {
        q: '¿Necesito una barra de dominadas para empezar?',
        a: 'Para el plan principiante no: con una mesa firme y una silla puedes hacer remos y progresiones. En intermedio y avanzado una barra en casa o en el parque te abrirá las dominadas y los ejercicios colgados; una banda elástica ayuda como asistencia.',
      },
      {
        q: '¿Cómo paso de un nivel al siguiente?',
        a: 'Cuando completes el techo de repeticiones del plan en todas las series con técnica y te sobre una o dos repeticiones por serie, prueba el siguiente nivel durante dos semanas. Si no llegas al rango mínimo, vuelve al plan anterior o repite una semana de descarga.',
      },
      {
        q: '¿Se puede ganar músculo con calistenia?',
        a: 'Sí, sobre todo con sobrecarga progresiva: más repeticiones, variantes más difíciles o lastre. La constancia, dormir 7–8 horas y comer suficiente proteína importan más que el ejercicio concreto.',
      },
    ],
    levels: [
      {
        id: 'principiante',
        name: 'Principiante',
        tagline: 'Sin experiencia o sin flexiones completas',
        frequency: '3 días por semana',
        duration: '25–40 min por sesión',
        material: 'Esterilla, silla y mesa firme',
        content: `
<div class="keypoints">
  <strong class="title">Claves del plan principiante</strong>
  <ul>
    <li><strong>Tres sesiones semanales no consecutivas</strong> (A, B y C) de 25–40 minutos en casa o en un parque.</li>
    <li>Cada ejercicio tiene una <strong>escalera de progresiones</strong>: haz la versión que te permita completar las series con buena técnica.</li>
    <li>Sube de nivel cuando completes el techo de repeticiones en todas las series, no antes.</li>
    <li>Deja <strong>1–2 repeticiones en reserva</strong> al final de cada serie: no hace falta llegar al fallo.</li>
  </ul>
</div>
<h2 id="calistenia-principiante-rutina">Rutina de 3 días para empezar</h2>
<p>Descansa 60–90 segundos entre series de los ejercicios principales y 45–60 segundos en core y accesorios. Anota el número de repeticiones de cada serie: es tu referencia para progresar.</p>
<h3>Día A — Empuje y piernas</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Clave técnica</th></tr></thead>
    <tbody>
      <tr><td>Flexiones (variante de tu nivel)</td><td>3 × 6–12</td><td>Cuerpo en línea, manos a la altura del pecho</td></tr>
      <tr><td>Fondos en silla</td><td>3 × 6–10</td><td>Codos hacia atrás, sin encoger los hombros</td></tr>
      <tr><td>Sentadilla al aire</td><td>3 × 10–15</td><td>Rodillas hacia fuera, peso en todo el pie</td></tr>
      <tr><td>Zancadas alternas</td><td>3 × 8–10 por pierna</td><td>Torso erguido, paso amplio y controlado</td></tr>
      <tr><td>Plancha frontal</td><td>3 × 20–40 s</td><td>Aprieta glúteos y abdomen, cuello neutro</td></tr>
    </tbody>
  </table>
</div>
<h3>Día B — Tirón y cadena posterior</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Clave técnica</th></tr></thead>
    <tbody>
      <tr><td>Remo invertido en mesa firme</td><td>3 × 6–12</td><td>Cuerpo recto, lleva el pecho hacia el borde</td></tr>
      <tr><td>Dominadas negativas o colgado activo</td><td>3 × 3–5</td><td>Baja despacio y controla el final del recorrido</td></tr>
      <tr><td>Puente de glúteo a una pierna</td><td>3 × 8–12 por lado</td><td>Empuja con el talón, sin arquear la zona lumbar</td></tr>
      <tr><td>Sentadilla búlgara</td><td>3 × 6–10 por pierna</td><td>Pie trasero elevado, rodilla delantera estable</td></tr>
      <tr><td>Bird-dog</td><td>3 × 8–10 por lado</td><td>Cadera quieta y movimiento fluido</td></tr>
    </tbody>
  </table>
</div>
<h3>Día C — Cuerpo completo</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Clave técnica</th></tr></thead>
    <tbody>
      <tr><td>Flexiones</td><td>3 × 6–12</td><td>Bajada de 2 segundos, subida firme</td></tr>
      <tr><td>Remo invertido</td><td>3 × 6–12</td><td>Escápulas hacia dentro al final del tirón</td></tr>
      <tr><td>Sentadilla con pausa de 2 s</td><td>3 × 10–15</td><td>Pausa abajo sin rebotar</td></tr>
      <tr><td>Escaladores</td><td>3 × 20–30 s</td><td>Cadera baja y ritmo controlado</td></tr>
      <tr><td>Plancha lateral</td><td>3 × 20–30 s por lado</td><td>Cadera arriba, cuerpo en línea recta</td></tr>
      <tr><td>Colgado en barra</td><td>3 × 15–20 s</td><td>Hombros activos, agarre firme</td></tr>
    </tbody>
  </table>
</div>
<h2 id="calistenia-principiante-progresiones">Progresiones desde cero</h2>
<p>Cada ejercicio es una escalera. Empieza en el escalón que puedas hacer con técnica y avanza al siguiente cuando completes el techo de repeticiones en las tres series.</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Progresión de menor a mayor dificultad</th></tr></thead>
    <tbody>
      <tr><td>Flexiones</td><td>En pared → manos en mesa → manos en silla → rodillas en el suelo → completas → pies elevados</td></tr>
      <tr><td>Dominadas</td><td>Colgado activo 15–20 s → negativas de 3–5 s → dominada asistida con banda → dominada completa</td></tr>
      <tr><td>Remo invertido</td><td>Rodillas flexionadas → piernas extendidas → pies elevados</td></tr>
      <tr><td>Sentadillas</td><td>Al aire → con pausa → búlgara → pistol asistida a banco</td></tr>
      <tr><td>Plancha</td><td>20 s → 40 s → con toque de hombro → con un pie elevado</td></tr>
    </tbody>
  </table>
</div>
<h2 id="calistenia-principiante-progresar">Cómo progresar semana a semana</h2>
<ul>
  <li><strong>Doble progresión:</strong> cuando llegues al techo de repeticiones (por ejemplo, 3 × 12 en flexiones) con técnica, pasa a la siguiente progresión y vuelve a empezar por el rango bajo (3 × 6).</li>
  <li><strong>Registra tus sesiones:</strong> una nota en el móvil con series y repeticiones basta. Si haces siempre lo mismo, no hay estímulo nuevo.</li>
  <li><strong>Descarga cada 4–5 semanas:</strong> reduce a la mitad las series o haz una semana con repeticiones más bajas.</li>
  <li><strong>Días de descanso:</strong> camina, estira o juega; no añadas otra sesión de fuerza el mismo día.</li>
</ul>
<h2 id="calistenia-principiante-errores">Errores frecuentes al empezar</h2>
<ul>
  <li><strong>Saltarse las progresiones</strong> e intentar dominadas completas sin haber trabajado el colgado activo y las negativas.</li>
  <li><strong>Entrenar al fallo en todas las series.</strong> Deja 1–2 repeticiones en reserva y acumularás menos fatiga y más volumen total.</li>
  <li><strong>Olvidar las piernas</strong> porque «no hacen falta para las dominadas». Sentadillas, zancadas y puentes de glúteo son parte del equilibrio y evitan lesiones.</li>
  <li><strong>Calentar poco:</strong> hombros y muñecas son articulaciones sensibles; los círculos y las flexiones en pared te ahorran molestias.</li>
  <li><strong>No descansar entre sesiones</strong> o añadir series extra por entusiasmo las primeras semanas.</li>
</ul>
<div class="callout">
  <strong class="title">Técnica antes que repeticiones</strong>
  <p>Es mejor una serie de 6 flexiones con el cuerpo alineado que 12 con la cadera caída o los codos abiertos en exceso. Si un ejercicio deja de salir con el control, vuelve a la progresión anterior: no es un retroceso, es entrenar donde realmente toca.</p>
</div>
<!--AD-->
<p>Si quieres montar tu espacio y tu semana desde cero, empieza por <a href="/articulos/como-empezar-a-entrenar-en-casa.html">cómo empezar a entrenar en casa</a>. Cuando domines las flexiones completas y los remos con piernas extendidas, pasa al <a href="#nivel-intermedio">plan intermedio</a>.</p>
`,
      },
      {
        id: 'intermedio',
        name: 'Intermedio',
        tagline: 'Ya haces flexiones, remos y sentadillas y quieres dominadas',
        frequency: '4 días por semana',
        duration: '35–50 min por sesión',
        material: 'Barra, banda elástica y silla',
        content: `
<div class="keypoints">
  <strong class="title">Claves del plan intermedio</strong>
  <ul>
    <li>Punto de partida: haces 3 × 10 flexiones completas, sentadillas y remos con piernas extendidas.</li>
    <li><strong>Cuatro sesiones semanales</strong> con más volumen: 3–4 series por ejercicio y rangos de 6–15 repeticiones.</li>
    <li>El objetivo del ciclo es encadenar <strong>dominadas completas y fondos</strong> y acercarte a la pistol.</li>
    <li>Deja 1–2 repeticiones en reserva; si un ejercicio pierde la técnica, quédate en la variante anterior.</li>
  </ul>
</div>
<h2 id="calistenia-intermedio-rutina">Rutina de 4 días</h2>
<p>Organiza las sesiones en días no consecutivos (por ejemplo, lunes, martes, jueves y viernes, o lunes, miércoles, viernes y sábado). Descansa 90 segundos en los ejercicios principales y 60 segundos en accesorios y core.</p>
<h3>Día A — Empuje y core</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Clave técnica</th></tr></thead>
    <tbody>
      <tr><td>Flexiones completas</td><td>4 × 8–12</td><td>Bajada de 2 s, codos a 45° del torso</td></tr>
      <tr><td>Fondos en silla o paralelas</td><td>3 × 6–10</td><td>Hombros lejos de las orejas, baja hasta 90°</td></tr>
      <tr><td>Flexiones con pies elevados</td><td>3 × 6–10</td><td>Cuerpo en línea, sin arquear la espalda</td></tr>
      <tr><td>Press en pica (o flexión en pica)</td><td>3 × 5–8</td><td>Cadera alta, corona de la cabeza hacia el suelo</td></tr>
      <tr><td>Plancha con toque de hombros</td><td>3 × 20–30 s</td><td>Cadera estable, sin balanceo</td></tr>
    </tbody>
  </table>
</div>
<h3>Día B — Tirón</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Clave técnica</th></tr></thead>
    <tbody>
      <tr><td>Dominadas negativas</td><td>4 × 3–5</td><td>Baja de 4–5 s, sin dejarte caer</td></tr>
      <tr><td>Dominadas asistidas con banda (o remo invertido con pies elevados)</td><td>3 × 5–8</td><td>Barbilla por encima de la barra, hombros activos</td></tr>
      <tr><td>Remo invertido con pies elevados</td><td>4 × 6–10</td><td>Cuerpo recto, pecho hacia la barra o mesa</td></tr>
      <tr><td>Remo con banda o toalla</td><td>3 × 10–12</td><td>Tira con los codos hacia atrás</td></tr>
      <tr><td>Curl de bíceps con banda o mochila</td><td>3 × 10–12</td><td>Sin balanceo del torso</td></tr>
      <tr><td>Colgado activo en barra</td><td>3 × 20–30 s</td><td>Escápulas hacia abajo, cuerpo relajado</td></tr>
    </tbody>
  </table>
</div>
<h3>Día C — Piernas y core</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Clave técnica</th></tr></thead>
    <tbody>
      <tr><td>Sentadilla búlgara</td><td>4 × 8–10 por pierna</td><td>Pie trasero elevado, rodilla delantera estable</td></tr>
      <tr><td>Pistol asistida a silla o banco</td><td>3 × 5–8 por pierna</td><td>Baja controlado, toca el banco y sube sin impulso</td></tr>
      <tr><td>Puente de glúteo a una pierna</td><td>3 × 10–12 por lado</td><td>Empuja con el talón, sin arquear la lumbar</td></tr>
      <tr><td>Gemelos a una pierna</td><td>4 × 12–15</td><td>Rango completo, pausa arriba</td></tr>
      <tr><td>Elevación de piernas colgado o en silla</td><td>3 × 8–12</td><td>Sin balanceo, controla la bajada</td></tr>
    </tbody>
  </table>
</div>
<h3>Día D — Cuerpo completo</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Clave técnica</th></tr></thead>
    <tbody>
      <tr><td>Flexiones</td><td>3 × 10–15</td><td>Ritmo constante, sin rebotar</td></tr>
      <tr><td>Remo invertido</td><td>3 × 8–12</td><td>Escápulas retraídas al final</td></tr>
      <tr><td>Zancadas alternas</td><td>3 × 10 por pierna</td><td>Paso largo, torso erguido</td></tr>
      <tr><td>Dominadas negativas</td><td>3 × 3–5</td><td>Bajada lenta y controlada</td></tr>
      <tr><td>Escaladores</td><td>3 × 30 s</td><td>Cadera baja, ritmo sostenido</td></tr>
      <tr><td>Plancha lateral</td><td>3 × 30 s por lado</td><td>Cadera arriba, cuerpo en línea</td></tr>
    </tbody>
  </table>
</div>
<h2 id="calistenia-intermedio-progresar">Cómo pasar al siguiente nivel</h2>
<ul>
  <li><strong>Cierra la dominada:</strong> cuando hagas 4 × 5 negativas de 5 segundos y 3 × 8 asistidas con banda, prueba tu primera dominada completa con series de 2–3 repeticiones.</li>
  <li><strong>Suma lastre cuando sobre:</strong> si completas el techo de repeticiones en todas las series y te sobran 2 repeticiones, añade una variante más difícil o una mochila con 2–5 kg.</li>
  <li><strong>Fondos y pistol:</strong> progresa de silla a paralelas y de pistol asistida a bajada de 3 segundos sin apoyo.</li>
  <li><strong>Descarga cada 4–5 semanas</strong> reduciendo series a la mitad; el descanso es parte del plan.</li>
</ul>
<h2 id="calistenia-intermedio-errores">Errores frecuentes en nivel intermedio</h2>
<ul>
  <li><strong>Saltar a variantes duras</strong> (dominada a una mano, muscle-up) antes de dominar la dominada completa y los fondos.</li>
  <li><strong>Volumen excesivo:</strong> añadir series extra cada semana acaba en codos y hombros sobrecargados.</li>
  <li><strong>Entrenar tirón y empuje en días consecutivos</strong> sin 48 horas de descanso para el mismo grupo.</li>
  <li><strong>Descartar las piernas</strong> o el core: un cuerpo fuerte es un conjunto, no solo brazos.</li>
  <li><strong>Comer poco:</strong> si buscas fuerza, usa la <a href="/herramientas/calculadora-proteina.html">calculadora de proteína</a> como orientación y revisa tu <a href="/herramientas/calculadora-calorias.html">gasto calórico</a>.</li>
</ul>
<div class="callout">
  <strong class="title">Muñecas y codos</strong>
  <p>Si notas dolor en muñecas al hacer flexiones, calienta con círculos y apoya sobre puños o mancuernas ligeras. El dolor en el codo que aumenta con las negativas suele pedir más descanso y menos volumen de tirón esa semana.</p>
</div>
<p>Cuando encadenes dominadas completas, fondos en paralelas y pistols sin ayuda, pasa al <a href="#nivel-avanzado">plan avanzado</a>. Si vienes de cero, empieza por el <a href="#nivel-principiante">plan principiante</a>.</p>
`,
      },
      {
        id: 'avanzado',
        name: 'Avanzado',
        tagline: 'Dominadas, fondos y pistol consolidadas; buscas lastre y skill',
        frequency: '5 días por semana',
        duration: '45–70 min por sesión',
        material: 'Barra, paralelas o anillas y lastre',
        content: `
<div class="keypoints">
  <strong class="title">Claves del plan avanzado</strong>
  <ul>
    <li>Para quien ya hace dominadas, fondos y pistols con técnica y quiere <strong>fuerza con lastre y trabajo de skill</strong>.</li>
    <li><strong>Cinco sesiones semanales</strong>: tirón lastrado, empuje, piernas, skill y core-resistencia.</li>
    <li>Practica el skill al principio de la sesión, cuando estás fresco, y deja el lastre para los ejercicios que ya dominas.</li>
    <li>Rango de fuerza: 4–6 repeticiones con 1–2 en reserva; una descarga cada 4–5 semanas.</li>
  </ul>
</div>
<h2 id="calistenia-avanzado-rutina">Ciclo de fuerza y skill de 5 días</h2>
<p>Descansa 2–3 minutos en los ejercicios lastrados y 90 segundos en accesorios. Si una sesión se te hace corta, no añadas ejercicios: sube un poco la carga o mejora la calidad del movimiento. Elige un skill principal por ciclo (dominada a una mano asistida, muscle-up o handstand) y practícalo en los días indicados.</p>
<h3>Día 1 — Tirón lastrado</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Objetivo</th></tr></thead>
    <tbody>
      <tr><td>Dominadas lastradas</td><td>5 × 4–6</td><td>Fuerza de tirón vertical</td></tr>
      <tr><td>Remo en anillas o remo invertido pies muy elevados</td><td>4 × 6–8</td><td>Fuerza horizontal</td></tr>
      <tr><td>Dominada archer o negativas a una mano asistidas</td><td>3 × 3–4</td><td>Progresión de skill</td></tr>
      <tr><td>Face pull con banda</td><td>3 × 12–15</td><td>Salud del hombro</td></tr>
      <tr><td>Colgado con una mano (o colgado activo)</td><td>3 × 10–15 s por lado</td><td>Agarre y estabilidad</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 2 — Empuje</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Objetivo</th></tr></thead>
    <tbody>
      <tr><td>Fondos en paralelas lastrados</td><td>5 × 4–6</td><td>Fuerza de empuje</td></tr>
      <tr><td>Flexiones con pies muy elevados o arqueras</td><td>4 × 6–8</td><td>Empuje horizontal</td></tr>
      <tr><td>Press en pica (pies elevados)</td><td>4 × 6–10</td><td>Empuje vertical</td></tr>
      <tr><td>Handstand en pared</td><td>4 × 30–45 s</td><td>Skill y control corporal</td></tr>
      <tr><td>Plancha con codos</td><td>3 × 45 s</td><td>Core anterior</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 3 — Piernas</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Objetivo</th></tr></thead>
    <tbody>
      <tr><td>Pistol completa</td><td>4 × 6–8 por pierna</td><td>Fuerza unilateral</td></tr>
      <tr><td>Sentadilla búlgara con lastre</td><td>4 × 8–10 por pierna</td><td>Cuádriceps y glúteo</td></tr>
      <tr><td>Peso muerto a una pierna con mancuerna</td><td>4 × 8–10 por pierna</td><td>Cadena posterior y equilibrio</td></tr>
      <tr><td>Gemelos a una pierna</td><td>4 × 12–15</td><td>Tobillo resistente</td></tr>
      <tr><td>Plancha frontal con lastre</td><td>3 × 45 s</td><td>Core bajo carga</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 4 — Skill y cuerpo completo</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Objetivo</th></tr></thead>
    <tbody>
      <tr><td>Muscle-up (o transición en barra baja)</td><td>5 × 2–3</td><td>Skill principal de tirón-empuje</td></tr>
      <tr><td>Handstand libre junto a pared</td><td>5 × 20–30 s</td><td>Equilibrio y control</td></tr>
      <tr><td>Flexiones arqueras</td><td>3 × 8–10</td><td>Empuje unilateral</td></tr>
      <tr><td>Remo en anillas</td><td>3 × 8–10</td><td>Tirón horizontal</td></tr>
      <tr><td>L-sit</td><td>4 × 10–20 s</td><td>Core y compresión</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 5 — Core y resistencia</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Objetivo</th></tr></thead>
    <tbody>
      <tr><td>Elevación de rodillas colgado</td><td>4 × 10–15</td><td>Core y agarre</td></tr>
      <tr><td>Plancha lateral</td><td>3 × 30–45 s por lado</td><td>Core lateral</td></tr>
      <tr><td>Superman</td><td>3 × 12</td><td>Cadena posterior</td></tr>
      <tr><td>Flexiones</td><td>2 × 20–30</td><td>Resistencia de empuje</td></tr>
      <tr><td>Dominadas</td><td>2 × 8–12</td><td>Resistencia de tirón</td></tr>
    </tbody>
  </table>
</div>
<h2 id="calistenia-avanzado-progresar">Progresión, lastre y descarga</h2>
<ul>
  <li><strong>Sube el lastre cuando llegues al techo</strong> de repeticiones en todas las series con técnica; añade un 2,5–5 % (1,25–2,5 kg) y vuelve al rango bajo.</li>
  <li><strong>Skill al principio</strong> de la sesión, con series cortas y descansos amplios; no lo practiques al fallo.</li>
  <li><strong>Autorregula:</strong> si dos sesiones seguidas no progresas en un ejercicio o notas articulaciones cargadas, haz una semana de descarga con la mitad de series.</li>
  <li><strong>Registra cada sesión</strong>: peso, repeticiones y sensación. Es la única forma de saber si el ciclo funciona.</li>
</ul>
<h2 id="calistenia-avanzado-errores">Errores frecuentes en nivel avanzado</h2>
<ul>
  <li><strong>Añadir lastre antes de dominar la técnica:</strong> una dominada con balanceo y 10 kg extra no es fuerza, es riesgo.</li>
  <li><strong>Acumular volumen y series extra</strong> sin respetar descansos ni descargas: los codos y los hombros son los primeros en quejarse.</li>
  <li><strong>Olvidar la movilidad de muñeca, hombro y cadera</strong>, imprescindible para handstand, pistol y muscle-up.</li>
  <li><strong>Descuidar piernas y core</strong> o no entrenar la resistencia: el cuerpo completo rinde mejor.</li>
  <li><strong>Dormir poco y comer por debajo de tus necesidades:</strong> revisa <a href="/herramientas/calculadora-proteina.html">proteína</a>, <a href="/herramientas/calculadora-calorias.html">calorías</a> y <a href="/articulos/higiene-del-sueno.html">higiene del sueño</a>.</li>
</ul>
<div class="callout">
  <strong class="title">Cuándo dar marcha atrás</strong>
  <p>Dolor en el hombro que aparece en el press o en el handstand, molestias en el codo con las dominadas o incapacidad para completar una sesión ligera dos días seguidos son señales de descanso. Si el dolor persiste una semana, consulta con un profesional sanitario. Si algún día no tienes barra, el <a href="/disciplinas/gimnasio.html">plan de gimnasio</a> o la <a href="/articulos/rutina-full-body-principiantes.html">rutina full body</a> te mantienen activo.</p>
</div>
`,
      },
    ],
  },
  {
    slug: 'gimnasio',
    name: 'Gimnasio',
    icon: 'dumbbell',
    short: 'Planes de gimnasio para principiante, intermedio y avanzado: full body de 3 días, torso-pierna de 4 y bloque de 5 días.',
    title: 'Gimnasio: planes de entrenamiento por niveles',
    seoTitle: 'Gimnasio: planes principiante, intermedio y avanzado',
    description:
      'Rutinas de gimnasio para principiante, intermedio y avanzado: full body de 3 días, torso-pierna de 4 y bloque de 5 días con doble progresión y tablas.',
    excerpt:
      'Da igual si es tu primera semana en la sala o llevas años levantando: elige el plan que encaja con tu nivel y sigue una estructura probada para progresar con seguridad.',
    updated: '2027-01-01',
    related: ['rutina-full-body-principiantes', 'deficit-calorico-como-calcularlo', 'cardio-o-pesas-primero'],
    tools: ['calculadora-calorias', 'calculadora-proteina', 'calculadora-imc'],
    faq: [
      {
        q: '¿Cómo elijo mi nivel de gimnasio?',
        a: 'Principiante: es tu primera vez o vuelves tras un parón largo. Intermedio: llevas 3–6 meses entrenando con constancia y controlas los básicos. Avanzado: más de un año entrenando, técnica consolidada y cargas que ya no suben sesión a sesión. Si dudas, empieza por el nivel más bajo.',
      },
      {
        q: '¿Máquinas o peso libre?',
        a: 'La rutina mezcla ambos. Las máquinas son una forma segura de aprender patrones y acumular volumen; el peso libre (mancuernas y barra) recluta más estabilizadores. Pide ayuda al personal si dudas de la técnica.',
      },
      {
        q: '¿Cuánto peso debo levantar?',
        a: 'Una carga que te permita completar el rango de repeticiones con técnica y te deje 2–3 repeticiones en reserva (RIR 2–3). Si puedes hacer el techo sobrado, sube un 5–10 % la próxima sesión; si no llegas al mínimo, baja el peso.',
      },
      {
        q: '¿Necesito hacer cardio para perder grasa?',
        a: 'No es obligatorio, pero ayuda. La fuerza conserva músculo y el déficit calórico hace el resto. Caminar a diario o hacer 2–3 sesiones suaves de cardio es suficiente; puedes estimar tus necesidades con la calculadora de calorías.',
      },
    ],
    levels: [
      {
        id: 'principiante',
        name: 'Principiante',
        tagline: 'Primeras semanas en la sala o vuelta tras un parón',
        frequency: '3 días por semana',
        duration: '45–60 min por sesión',
        material: 'Acceso a gimnasio',
        content: `
<div class="keypoints">
  <strong class="title">Claves del plan principiante</strong>
  <ul>
    <li><strong>Tres sesiones semanales no consecutivas</strong> (A, B y C) de 45–60 minutos con los básicos de fuerza y accesorios.</li>
    <li>Elige un peso que te permita terminar cada serie con <strong>2–3 repeticiones en reserva</strong> y buena técnica.</li>
    <li>Sube de peso cuando completes el techo del rango en todas las series (doble progresión).</li>
    <li>Anota peso y repeticiones de cada sesión: sin registro no hay progresión.</li>
  </ul>
</div>
<h2 id="gimnasio-principiante-rutina">Rutina full body de 3 días</h2>
<p>Descansa 90 segundos en los ejercicios grandes y 60 segundos en los accesorios. Reparte las sesiones en días no consecutivos (por ejemplo, lunes, miércoles y viernes). Empieza con cargas conservadoras los primeros 10–14 días para aprender la técnica.</p>
<h3>Día A — Empuje, tirón y cuádriceps</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Sentadilla con barra o goblet (mancuerna al pecho)</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Press de banca o press de pecho en máquina</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Remo con barra o en polea baja</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Peso muerto rumano con mancuernas</td><td>3 × 10–12</td><td>75 s</td></tr>
      <tr><td>Press de hombro con mancuernas</td><td>3 × 10–12</td><td>60 s</td></tr>
      <tr><td>Plancha frontal</td><td>3 × 30–45 s</td><td>45 s</td></tr>
    </tbody>
  </table>
</div>
<h3>Día B — Cadena posterior y tracción</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Peso muerto rumano con barra o mancuernas</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Press inclinado con mancuernas</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Jalón al pecho o dominadas asistidas</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Prensa de piernas o zancadas con mancuernas</td><td>3 × 10–12</td><td>75 s</td></tr>
      <tr><td>Elevaciones laterales</td><td>3 × 12–15</td><td>60 s</td></tr>
      <tr><td>Bird-dog</td><td>3 × 10 por lado</td><td>45 s</td></tr>
    </tbody>
  </table>
</div>
<h3>Día C — Mixto y accesorios</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Sentadilla búlgara o prensa</td><td>3 × 10–12</td><td>75 s</td></tr>
      <tr><td>Press de banca con mancuernas o fondos asistidos</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Remo en polea baja o con mancuerna</td><td>3 × 10–12</td><td>75 s</td></tr>
      <tr><td>Hip thrust o puente de glúteo con disco</td><td>3 × 10–12</td><td>60 s</td></tr>
      <tr><td>Curl de bíceps + extensión de tríceps</td><td>2 × 12 cada uno</td><td>45 s</td></tr>
      <tr><td>Plancha lateral</td><td>3 × 20–30 s por lado</td><td>45 s</td></tr>
    </tbody>
  </table>
</div>
<h2 id="gimnasio-principiante-calor">Calentamiento y técnica básica</h2>
<ul>
  <li>4 minutos de bici, cinta o caminata ligera; 10 círculos de hombros, 10 rotaciones de cadera y 10 sentadillas al aire.</li>
  <li>2 series ligeras (al 50 % del peso de trabajo) del primer ejercicio del día.</li>
  <li>Movimientos controlados, sin impulso y con el rango completo que puedas dominar. Usa los seguros del rack en sentadilla.</li>
  <li>Exhala en la parte de esfuerzo; no bloquees la respiración durante series largas.</li>
</ul>
<h2 id="gimnasio-principiante-progresar">Cómo elegir el peso y cuándo subirlo</h2>
<p>Elige una carga con la que puedas completar el rango de repeticiones con técnica limpia y terminar cada serie con la sensación de que podrías hacer <strong>dos o tres repeticiones más</strong> (RIR 2–3). Usa la <strong>doble progresión</strong>: cuando consigas el techo del rango en todas las series (por ejemplo, 3 × 12 en sentadilla) con buena técnica, sube el peso un 5–10 % y vuelve al rango bajo (3 × 8).</p>
<div class="callout">
  <strong class="title">Ejemplo de progresión en sentadilla</strong>
  <p>Semana 1: 40 kg × 10, 10, 9. Semana 2: 40 kg × 11, 10, 10. Semana 3: 40 kg × 12, 11, 11. Semana 4: 42,5 kg × 9, 9, 8. Y vuelves a empezar la escalera con más carga. Así de simple.</p>
</div>
<h2 id="gimnasio-principiante-errores">Errores frecuentes al empezar en el gimnasio</h2>
<ul>
  <li><strong>Cambiar de rutina cada semana</strong> porque un vídeo dice otra cosa. La constancia en los mismos ejercicios es lo que permite progresar.</li>
  <li><strong>Levantar más de lo que puedes controlar</strong> por orgullo o por prisa.</li>
  <li><strong>Saltarse el calentamiento</strong> y las series ligeras de aproximación, o descansar cinco minutos entre series por mirar el móvil.</li>
  <li><strong>No anotar nada:</strong> sin registro no sabes si subes, repites o retrocedes.</li>
  <li><strong>Descuidar la comida y el sueño.</strong> Estima tu proteína con la <a href="/herramientas/calculadora-proteina.html">calculadora de proteína</a> y revisa tu <a href="/herramientas/calculadora-imc.html">IMC</a> solo como referencia general.</li>
</ul>
<!--AD-->
<p>Cuando encadenes dos o tres meses con tres sesiones semanales y subidas de carga regulares, pasa al <a href="#nivel-intermedio">plan intermedio</a>. Si entrenas en casa, la <a href="/articulos/como-empezar-a-entrenar-en-casa.html">guía para entrenar en casa</a> te da alternativas.</p>
`,
      },
      {
        id: 'intermedio',
        name: 'Intermedio',
        tagline: '3–6 meses entrenando: buscas más volumen y progreso constante',
        frequency: '4 días por semana',
        duration: '55–70 min por sesión',
        material: 'Gimnasio con barra, mancuernas y poleas',
        content: `
<div class="keypoints">
  <strong class="title">Claves del plan intermedio</strong>
  <ul>
    <li>Punto de partida: llevas 3–6 meses entrenando y controlas sentadilla, press, remo y peso muerto.</li>
    <li><strong>Cuatro sesiones semanales</strong> con reparto torso-pierna (A/B/C/D): más volumen por grupo y dos estímulos por semana.</li>
    <li>Rangos de 6–12 repeticiones en básicos y 10–15 en accesorios, con 2 repeticiones en reserva.</li>
    <li>Semana de descarga cada 5–6 semanas y registro de cargas en cada sesión.</li>
  </ul>
</div>
<h2 id="gimnasio-intermedio-rutina">Rutina torso-pierna de 4 días</h2>
<p>Organiza las sesiones como torso A, pierna A, torso B y pierna B en días no consecutivos (por ejemplo, lunes, martes, jueves y viernes). Descansa 2 minutos en los básicos y 90 segundos en accesorios.</p>
<h3>Día 1 — Torso A (empuje)</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Press de banca con barra</td><td>4 × 6–10</td><td>2 min</td></tr>
      <tr><td>Press inclinado con mancuernas</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Remo con barra</td><td>4 × 6–10</td><td>2 min</td></tr>
      <tr><td>Jalón al pecho o dominadas asistidas</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Elevaciones laterales</td><td>3 × 12–15</td><td>60 s</td></tr>
      <tr><td>Curl de bíceps con mancuernas</td><td>3 × 10–12</td><td>60 s</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 2 — Pierna A (cuádriceps)</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Sentadilla con barra</td><td>4 × 6–10</td><td>2–3 min</td></tr>
      <tr><td>Prensa de piernas</td><td>3 × 10–12</td><td>2 min</td></tr>
      <tr><td>Curl femoral</td><td>3 × 10–12</td><td>90 s</td></tr>
      <tr><td>Zancadas con mancuernas</td><td>3 × 10–12 por pierna</td><td>90 s</td></tr>
      <tr><td>Gemelos de pie</td><td>4 × 12–15</td><td>60 s</td></tr>
      <tr><td>Plancha frontal</td><td>3 × 45 s</td><td>45 s</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 3 — Torso B (tirón)</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Peso muerto convencional</td><td>4 × 5–8</td><td>2–3 min</td></tr>
      <tr><td>Press inclinado con barra o mancuernas</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Remo en polea baja</td><td>3 × 10–12</td><td>90 s</td></tr>
      <tr><td>Jalón al pecho o dominadas</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Press de hombro con mancuernas</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Extensión de tríceps en polea</td><td>3 × 10–12</td><td>60 s</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 4 — Pierna B (cadena posterior)</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Peso muerto rumano</td><td>4 × 8–10</td><td>2 min</td></tr>
      <tr><td>Hip thrust con barra</td><td>4 × 8–12</td><td>90 s</td></tr>
      <tr><td>Extensión de cuádriceps</td><td>3 × 12–15</td><td>90 s</td></tr>
      <tr><td>Sentadilla búlgara</td><td>3 × 10–12 por pierna</td><td>90 s</td></tr>
      <tr><td>Gemelos sentado</td><td>4 × 12–15</td><td>60 s</td></tr>
      <tr><td>Plancha lateral</td><td>3 × 30–40 s por lado</td><td>45 s</td></tr>
    </tbody>
  </table>
</div>
<h2 id="gimnasio-intermedio-progresar">Cómo elegir cargas y progresar</h2>
<ul>
  <li><strong>Doble progresión:</strong> sube el peso cuando completes el techo del rango en todas las series con técnica (un 2,5–5 % en empujes y tirones, un 5–10 % en piernas) y vuelve al rango bajo.</li>
  <li><strong>RIR 2:</strong> termina cada serie con la sensación de poder hacer dos repeticiones más; no necesitas fallar para crecer.</li>
  <li><strong>Semana de descarga</strong> cada 5–6 semanas: reduce series a la mitad y mantén el peso o baja un 10 %.</li>
  <li><strong>Registra cada sesión</strong> con peso y repeticiones; si un ejercicio lleva dos semanas estancado, revisa sueño, comida y descansos antes de cambiar nada.</li>
</ul>
<h2 id="gimnasio-intermedio-cardio">Cardio y pasos diarios</h2>
<p>Con cuatro días de fuerza, basta con 2–3 sesiones de cardio suave de 20–30 minutos (cinta inclinada, bici, elíptica o caminata rápida) y sumar entre 7 000 y 10 000 pasos al día. Si tu objetivo es perder grasa, aplica un déficit moderado: calcula tu gasto con la <a href="/herramientas/calculadora-calorias.html">calculadora de calorías</a> y revisa <a href="/articulos/deficit-calorico-como-calcularlo.html">cómo calcular un déficit</a>.</p>
<h2 id="gimnasio-intermedio-errores">Errores frecuentes en nivel intermedio</h2>
<ul>
  <li><strong>Demasiado accesorio y poco básico:</strong> las sentadillas, presses, remos y pesos muertos son los que más te hacen progresar.</li>
  <li><strong>Añadir series cada semana</strong> sin mejorar la recuperación: más volumen no es mejor si no puedes rendir.</li>
  <li><strong>Cambiar de rutina antes de 8–12 semanas</strong> o saltarse las descargas.</li>
  <li><strong>Desatender la técnica en las cargas altas</strong> o entrenar con dolor articular.</li>
  <li><strong>Olvidar la proteína y el sueño:</strong> usa la <a href="/herramientas/calculadora-proteina.html">calculadora de proteína</a> y duerme 7–8 horas.</li>
</ul>
<div class="callout">
  <strong class="title">Cuándo pasar al nivel avanzado</strong>
  <p>Cuando lleves al menos un año entrenando, domines los básicos con buena técnica y tus cargas hayan dejado de subir sesión a sesión con las 4 sesiones de este plan. Antes de eso, la mejor inversión es repetir el ciclo con más carga o hacer una descarga y volver a empezar. Cuando lo cumplas, el <a href="#nivel-avanzado">plan avanzado</a> te espera.</p>
</div>
`,
      },
      {
        id: 'avanzado',
        name: 'Avanzado',
        tagline: 'Más de un año entrenando con técnica y cargas consolidadas',
        frequency: '5 días por semana',
        duration: '60–90 min por sesión',
        material: 'Gimnasio completo',
        content: `
<div class="keypoints">
  <strong class="title">Claves del plan avanzado</strong>
  <ul>
    <li>Para quien lleva más de un año entrenando, domina los básicos y necesita <strong>organizar fuerza y volumen</strong> para seguir progresando.</li>
    <li>Bloque de 8 semanas con cinco sesiones: empuje, pierna A, tirón, pierna B y sesión cuerpo completo o de puntos débiles.</li>
    <li>Semanas 1–4 con foco en fuerza (4–6 repeticiones en básicos) y semanas 5–8 con foco en volumen (6–10 repeticiones en básicos, 10–15 en accesorios).</li>
    <li>Descarga en las semanas 4 y 8 (−40 % de volumen); RIR 1–2.</li>
  </ul>
</div>
<h2 id="gimnasio-avanzado-rutina">Bloque de 8 semanas: fuerza y volumen (5 días)</h2>
<p>La tabla muestra el rango de repeticiones para cada bloque: primero el de fuerza (semanas 1–4) y después el de volumen (semanas 5–8). Descansa 3 minutos en los básicos de fuerza, 2 minutos en volumen y 60–90 segundos en accesorios.</p>
<h3>Día 1 — Empuje</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Press de banca con barra</td><td>5 × 4–6 (fuerza) / 4 × 6–10 (volumen)</td><td>3 min / 2 min</td></tr>
      <tr><td>Press inclinado con mancuernas</td><td>4 × 6–10</td><td>2 min</td></tr>
      <tr><td>Press militar con barra o mancuernas</td><td>4 × 6–8</td><td>2 min</td></tr>
      <tr><td>Fondos lastrados en paralelas</td><td>3 × 6–10</td><td>90 s</td></tr>
      <tr><td>Elevaciones laterales</td><td>4 × 12–15</td><td>60 s</td></tr>
      <tr><td>Extensión de tríceps en polea</td><td>4 × 10–12</td><td>60 s</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 2 — Pierna A</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Sentadilla con barra</td><td>5 × 4–6 (fuerza) / 4 × 6–10 (volumen)</td><td>3 min / 2 min</td></tr>
      <tr><td>Peso muerto rumano</td><td>4 × 6–8</td><td>2 min</td></tr>
      <tr><td>Prensa de piernas</td><td>4 × 8–12</td><td>2 min</td></tr>
      <tr><td>Curl femoral</td><td>4 × 8–12</td><td>90 s</td></tr>
      <tr><td>Gemelos de pie</td><td>5 × 10–15</td><td>60 s</td></tr>
      <tr><td>Plancha frontal con disco</td><td>3 × 45 s</td><td>45 s</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 3 — Tirón</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Peso muerto convencional</td><td>4 × 4–6 (fuerza) / 4 × 5–8 (volumen)</td><td>3 min / 2 min</td></tr>
      <tr><td>Dominadas lastradas</td><td>4 × 5–8</td><td>2 min</td></tr>
      <tr><td>Remo con barra</td><td>4 × 6–10</td><td>2 min</td></tr>
      <tr><td>Remo en polea baja</td><td>4 × 8–12</td><td>90 s</td></tr>
      <tr><td>Face pull con cuerda</td><td>4 × 12–15</td><td>60 s</td></tr>
      <tr><td>Curl de bíceps con barra o mancuernas</td><td>4 × 8–12</td><td>60 s</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 4 — Pierna B</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Sentadilla frontal o búlgara</td><td>4 × 6–10</td><td>2 min</td></tr>
      <tr><td>Hip thrust con barra</td><td>4 × 6–10</td><td>2 min</td></tr>
      <tr><td>Extensión de cuádriceps</td><td>4 × 10–15</td><td>90 s</td></tr>
      <tr><td>Curl femoral sentado</td><td>4 × 10–15</td><td>90 s</td></tr>
      <tr><td>Gemelos sentado</td><td>5 × 12–15</td><td>60 s</td></tr>
      <tr><td>Plancha lateral con disco</td><td>3 × 40 s por lado</td><td>45 s</td></tr>
    </tbody>
  </table>
</div>
<h3>Día 5 — Cuerpo completo y puntos débiles</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th></tr></thead>
    <tbody>
      <tr><td>Press de banca o press inclinado</td><td>3 × 8–12</td><td>2 min</td></tr>
      <tr><td>Remo con barra o dominadas</td><td>3 × 8–12</td><td>2 min</td></tr>
      <tr><td>Sentadilla o prensa</td><td>3 × 10–12</td><td>2 min</td></tr>
      <tr><td>Press de hombro con mancuernas</td><td>3 × 8–12</td><td>90 s</td></tr>
      <tr><td>Core a elección (rueda abdominal, elevación de piernas o plancha)</td><td>3 × 12–15</td><td>60 s</td></tr>
      <tr><td>Punto débil: 1–2 ejercicios extra para el grupo que quieras reforzar</td><td>2–3 × 10–15</td><td>60 s</td></tr>
    </tbody>
  </table>
</div>
<h2 id="gimnasio-avanzado-bloque">Organizar el bloque: fuerza y volumen</h2>
<ul>
  <li><strong>Semanas 1–4 (fuerza):</strong> básicos a 4–6 repeticiones con RIR 1–2 y descansos de 3 minutos; accesorios a 8–12.</li>
  <li><strong>Semana 4:</strong> descarga con el 60 % del volumen (por ejemplo, 3 series en lugar de 5) manteniendo la técnica y sin buscar récords.</li>
  <li><strong>Semanas 5–8 (volumen):</strong> básicos a 6–10 repeticiones y accesorios a 10–15, con descansos de 2 minutos; RIR 1–2.</li>
  <li><strong>Semana 8:</strong> descarga y repetición del bloque con cargas algo mayores o nuevo objetivo.</li>
</ul>
<h2 id="gimnasio-avanzado-progresar">Progresión y autorregulación</h2>
<p>Sube la carga cuando completes el techo de repeticiones en todas las series con técnica: 2,5 kg en ejercicios de tren superior y 5 kg en los de tren inferior. Si dos sesiones consecutivas no progresas en un básico, no añadas series: revisa sueño, estrés y comida, y aplica una descarga de una semana con la mitad de volumen. Lleva un registro de cargas, repeticiones y sensaciones (RIR).</p>
<h2 id="gimnasio-avanzado-recuperacion">Nutrición, sueño y recuperación</h2>
<p>Con este volumen, la recuperación manda: duerme 7–9 horas, come suficiente proteína (como orientación 1,6–2,2 g por kg de peso; puedes usar la <a href="/herramientas/calculadora-proteina.html">calculadora de proteína</a>) y ajusta las calorías a tu objetivo con la <a href="/herramientas/calculadora-calorias.html">calculadora de calorías</a>. Si buscas ganar músculo, un superávit ligero es suficiente; si buscas perder grasa, un déficit moderado con proteína alta protege mejor la fuerza. Revisa también <a href="/articulos/higiene-del-sueno.html">higiene del sueño</a> y dedica 10 minutos de movilidad en días de descanso.</p>
<h2 id="gimnasio-avanzado-errores">Errores frecuentes en nivel avanzado</h2>
<ul>
  <li><strong>Acumular volumen sin recuperar:</strong> si las marcas bajan dos semanas seguidas, el problema suele ser de descanso, no de falta de series.</li>
  <li><strong>Sacrificar los básicos por accesorios</strong> o entrenar al fallo en sentadilla y peso muerto sin seguros.</li>
  <li><strong>Ignorar dolores articulares o tendinosos</strong> para no «perder el bloque».</li>
  <li><strong>No hacer descargas</strong> o saltarse días de sueño de forma crónica.</li>
  <li><strong>Compararse con otros</strong> en lugar de con tu propio registro.</li>
</ul>
<div class="callout">
  <strong class="title">Prioridad: la salud del tendón</strong>
  <p>En niveles avanzados las lesiones suelen avisar antes de aparecer: molestia que no desaparece al calentar, dolor que limita el rango o cargas que bajan. Para una semana, reduce el volumen a la mitad y consulta con un profesional sanitario si persiste. Si tu objetivo es la fuerza con peso corporal, el <a href="/disciplinas/calistenia.html">plan avanzado de calistenia</a> es un buen complemento; y si quieres una base más sencilla, vuelve a la <a href="/articulos/rutina-full-body-principiantes.html">rutina full body</a>.</p>
</div>
`,
      },
    ],
  },
];
