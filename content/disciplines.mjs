// Disciplinas de entrenamiento con su plan práctico.
// Añadir una disciplina = añadir un objeto a este array: build.mjs genera su
// página (/disciplinas/<slug>.html), la tarjeta en la portada y su entrada en
// el menú del pie y en el sitemap.
export const DISCIPLINES = [
  {
    slug: 'running',
    name: 'Running',
    icon: 'footprints',
    short: 'Plan de 8 semanas para pasar de caminar a correr 30 minutos o 5 km sin agobios.',
    title: 'Running para principiantes: plan de 8 semanas para empezar a correr',
    seoTitle: 'Running para principiantes: plan de 8 semanas',
    description:
      'Plan de running para principiantes en 8 semanas: caminar y correr, calentamiento, fuerza complementaria y errores que evitar para llegar a 30 minutos o 5 km.',
    excerpt:
      'Correr no se aprende en un día: se aprende alternando marcha y trote, respetando los días de descanso y subiendo la carga poco a poco. Este plan de 8 semanas te lleva de cero a trotar 30 minutos seguidos o completar 5 km sin prisas.',
    level: 'Principiante',
    frequency: '3 días por semana',
    duration: '20–40 min por sesión',
    material: 'Calzado deportivo',
    updated: '2027-01-01',
    related: ['cardio-o-pesas-primero', 'hidratacion-cuando-entrenas', 'estiramientos-movilidad-diaria'],
    tools: ['calculadora-calorias', 'calculadora-agua'],
    faq: [
      {
        q: '¿Cuántos días a la semana debo correr si estoy empezando?',
        a: 'Con tres días no consecutivos por semana es más que suficiente. El descanso entre sesiones es cuando tu cuerpo se adapta: correr todos los días desde el principio es la forma más habitual de acabar con molestias en rodillas o espinillas.',
      },
      {
        q: '¿Qué ritmo tengo que llevar en el trote?',
        a: 'Uno en el que puedas mantener una conversación con frases cortas. Si no puedes hablar mientras trotas, vas demasiado rápido; si puedes cantar, te has quedado corto. La velocidad llegará sola cuando tu corazón y tus piernas se adapten.',
      },
      {
        q: '¿Puedo hacer el plan en cinta o en un parque pequeño?',
        a: 'Sí. La cinta permite controlar ritmo y duración con precisión, y las vueltas a un parque o a una pista funcionan igual de bien. Lo importante es respetar los tiempos de trote y caminata de cada semana, no el lugar.',
      },
      {
        q: '¿Cuándo debo cambiar de zapatillas?',
        a: 'Como orientación general, cada 500–800 km de uso. Si notas que la amortiguación se ha vuelto plana, que te duelen las articulaciones sin haber cambiado de rutina o que la suela está desgastada de forma desigual, es momento de renovarlas.',
      },
    ],
    content: `
<p class="article-lead">Correr no se aprende en un día: se aprende alternando marcha y trote, respetando los días de descanso y subiendo la carga poco a poco. Este plan de 8 semanas te lleva de cero a trotar 30 minutos seguidos o completar 5 km sin prisas.</p>
<div class="keypoints">
  <strong class="title">Claves del plan</strong>
  <ul>
    <li><strong>Tres sesiones semanales no consecutivas</strong> de 20 a 40 minutos, siempre empezando por caminata y trote muy suave.</li>
    <li>La primera mitad del plan se camina más de lo que se corre: es normal y es lo que prepara tendones, pies y corazón.</li>
    <li>Habla mientras trotas. Si no puedes mantener una conversación con frases cortas, baja el ritmo.</li>
    <li>Añade dos sesiones cortas de fuerza en casa para proteger rodillas y tobillos.</li>
  </ul>
</div>
<h2>Para quién es este plan</h2>
<p>Está pensado para personas que quieren empezar a correr desde cero, que nunca han corrido de forma regular o que lo intentaron hace tiempo y lo dejaron por molestias o por ir demasiado rápido. También sirve para retomar la actividad después de un parón largo, siempre que tu médico te haya dado el visto bueno si tienes alguna condición de salud.</p>
<p>Si ya corres 20–30 minutos seguidos sin esfuerzo, este plan se te quedará corto: en ese caso céntrate en la fuerza complementaria y en aumentar el volumen con la regla del 10 % que explicamos más abajo.</p>
<h2>Antes de empezar: material y seguridad</h2>
<ul>
  <li><strong>Zapatillas de running</strong> con amortiguación y talla correcta (deja un dedo libre delante del dedo gordo). No uses zapatillas de gimnasio o de calle si vas a correr tres veces por semana.</li>
  <li><strong>Ropa cómoda y transpirable</strong>, y una capa ligera si hace frío o lluvia fina. En días calurosos, gorra y protección solar.</li>
  <li><strong>Un reloj o el móvil</strong> para cronometrar los intervalos. Puedes usar avisos de sonido cada minuto.</li>
  <li><strong>Agua</strong> antes (un vaso grande 30–60 minutos antes basta para sesiones cortas) y después de entrenar.</li>
</ul>
<div class="callout">
  <strong class="title">Consulta antes de correr si…</strong>
  <p>Tienes problemas de corazón, hipertensión sin controlar, asma grave, lesiones recientes de rodilla, tobillo o cadera, sobrepeso importante, estás embarazada o tienes más de 60 años y llevas tiempo sin actividad física. El plan es conservador, pero siempre se adapta mejor con el consejo de un profesional.</p>
</div>
<h2>Calentamiento y vuelta a la calma</h2>
<p>Antes de cada sesión, dedica 5–6 minutos a:</p>
<ul>
  <li>Caminar a paso ligero durante 3 minutos para subir la temperatura.</li>
  <li>10 círculos de tobillos por lado, 10 balanceos de pierna por delante y por detrás y 10 elevaciones de rodilla suaves.</li>
  <li>Después del primer bloque de caminata, empieza el trote muy suave: los dos primeros minutos son parte del calentamiento.</li>
</ul>
<p>Al terminar, camina 3–5 minutos hasta que la respiración vuelva a la normalidad y estira con suavidad cuádriceps, gemelos e isquiotibiales, sin rebotes y sin buscar dolor. Nuestra guía de <a href="/articulos/estiramientos-movilidad-diaria.html">estiramientos y movilidad diaria</a> tiene una rutina completa de 10 minutos.</p>
<h2>Plan de 8 semanas: de caminar a correr</h2>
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
<p>Si una semana se te hace dura (respiración muy agitada, piernas cargadas o molestias), repítela antes de pasar a la siguiente. Y si una sesión se cancela por lluvia o por agenda, no la recuperes al día siguiente: sigue el orden y mantén el descanso entre sesiones.</p>
<h2>Cómo progresar sin lesionarte</h2>
<ul>
  <li><strong>Regla del 10 %:</strong> cuando pases a trote continuo, aumenta el tiempo o la distancia de una semana a la siguiente como máximo un 10 %.</li>
  <li><strong>Escucha el ritmo conversacional:</strong> si a mitad del bloque no puedes decir una frase corta, afloja. Es mejor trotar más lento y completo que ir rápido y cortar.</li>
  <li><strong>Alterna días:</strong> nunca dos sesiones de running seguidas. Entre medias, camina, estira o entrena fuerza.</li>
  <li><strong>Semanas de descarga:</strong> cada cuatro o cinco semanas, reduce el volumen a la mitad durante una semana. Llegarás más fresco a la siguiente.</li>
  <li><strong>Molestias puntuales:</strong> agujetas leves y cansancio están dentro de lo esperado. Dolor que cojea, que aparece siempre en el mismo punto o que no mejora en 48 horas es motivo para parar y consultar.</li>
</ul>
<h2>Fuerza complementaria para corredores</h2>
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
<h2>Hidratación y alimentación en días de running</h2>
<p>Para sesiones de menos de 45 minutos, agua antes y después es suficiente; no necesitas bebidas deportivas. Si sudas mucho o hace calor, bebe a sorbos durante el día y comprueba que tu orina es de color claro. Puedes calcular una referencia orientativa con la <a href="/herramientas/calculadora-agua.html">calculadora de agua diaria</a> y estimar tu gasto energético con la <a href="/herramientas/calculadora-calorias.html">calculadora de calorías</a>. Tampoco hace falta comer justo antes de correr: espera al menos una hora y media si la comida ha sido copiosa.</p>
<h2>Errores frecuentes al empezar a correr</h2>
<ul>
  <li><strong>Querer llegar a los 5 km en tres semanas.</strong> El plan es progresivo por algo: la adaptación de tendones y huesos va más lenta que la del corazón.</li>
  <li><strong>Saltarse las caminatas como si fueran tiempo perdido.</strong> Caminar no es rendirse; es la herramienta que te permite trotar sin parar más adelante.</li>
  <li><strong>Ir rápido porque el primer minuto se siente cómodo.</strong> Guarda energía: el ritmo de conversación es tu brújula.</li>
  <li><strong>Correr con calzado inadecuado o gastado</strong>, o estrenar zapatillas en la sesión más larga de la semana.</li>
  <li><strong>Entrenar con dolor agudo</strong> «porque hay que aguantar». Un dolor que te hace cojear no es parte del entrenamiento.</li>
  <li><strong>Descuidar el sueño y la alimentación.</strong> Recuperar bien es la mitad del progreso; mira también nuestra guía de <a href="/articulos/higiene-del-sueno.html">higiene del sueño</a>.</li>
</ul>
<h2>Después del plan: ¿qué tomo?</h2>
<p>Al terminar las 8 semanas, lo más sensato es mantener dos o tres salidas de 20–30 minutos a la semana durante un mes, y solo después empezar a alargar una de ellas (la del fin de semana, por ejemplo) de forma gradual. La combinación de running con entrenamiento de fuerza es una de las opciones más completas; explicamos cómo ordenar ambas en <a href="/articulos/cardio-o-pesas-primero.html">cardio o pesas primero</a> y, si no sabes por dónde empezar con las pesas, tienes la <a href="/articulos/rutina-full-body-principiantes.html">rutina full body para principiantes</a>.</p>
<!--AD-->
<p>No necesitas más material del que usas para caminar y un poco de paciencia. Si quieres una estructura semanal lista para todos los días, nuestra <a href="/articulos/rutina-full-body-principiantes.html">rutina full body</a> complementa perfectamente a las tres salidas de running.</p>
`,
  },
  {
    slug: 'calistenia',
    name: 'Calistenia',
    icon: 'pull-up',
    short: 'Rutina full body en casa de 3 días con progresiones para flexiones, dominadas y plancha.',
    title: 'Calistenia para principiantes: rutina full body en casa',
    seoTitle: 'Calistenia para principiantes: rutina full body en casa',
    description:
      'Rutina de calistenia para principiantes: 3 días de cuerpo completo en casa, progresiones de flexiones y dominadas y cómo avanzar sin material de gimnasio.',
    excerpt:
      'La calistenia entrena fuerza con tu propio peso: solo necesitas una barra o una mesa firme y las progresiones correctas. Esta rutina de tres días trabaja empuje, tirón, piernas y core desde tu nivel actual.',
    level: 'Principiante',
    frequency: '3 días por semana',
    duration: '30–45 min por sesión',
    material: 'Barra o mesa firme (opcional)',
    updated: '2027-01-01',
    related: ['como-empezar-a-entrenar-en-casa', 'rutina-full-body-principiantes', 'cuanta-proteina-necesitas-al-dia'],
    tools: ['calculadora-imc', 'calculadora-proteina', 'calculadora-calorias'],
    faq: [
      {
        q: '¿Necesito una barra de dominadas para empezar calistenia?',
        a: 'No es imprescindible. Puedes empezar con remo invertido en una mesa firme, negativas de dominada si tienes acceso a una barra o una banda elástica. Cuando puedas hacer 3 series de 8–10 flexiones completas, una barra en casa o en un parque te abrirá el resto de progresiones.',
      },
      {
        q: '¿Cuántas veces por semana debo entrenar calistenia?',
        a: 'Tres sesiones no consecutivas (por ejemplo, lunes, miércoles y viernes) son suficientes para progresar durante los primeros meses. El descanso entre sesiones también entrena: los músculos y tendones se adaptan cuando les das tiempo.',
      },
      {
        q: '¿Qué hago si no puedo hacer ni una flexión completa?',
        a: 'Empieza en la progresión que te permita completar las series con buena técnica: flexiones en pared, con manos elevadas en una mesa o silla, o inclinadas. Cuando llegues a 3 series de 10–12 repeticiones con el techo de la progresión, pasa a la siguiente. La tabla de progresiones de esta guía te lo detalla.',
      },
      {
        q: '¿La calistenia sirve para ganar músculo?',
        a: 'Sí, sobre todo al principio y si aplicas sobrecarga progresiva: más repeticiones, variantes más difíciles o lastre cuando las dominadas o los fondos ya te resultan fáciles. Para ganar músculo son más importantes la constancia, la progresión y comer suficiente proteína que hacer un ejercicio concreto.',
      },
    ],
    content: `
<p class="article-lead">La calistenia entrena fuerza con tu propio peso: solo necesitas una barra o una mesa firme y las progresiones correctas. Esta rutina de tres días trabaja empuje, tirón, piernas y core desde tu nivel actual.</p>
<div class="keypoints">
  <strong class="title">Claves de la rutina</strong>
  <ul>
    <li><strong>Tres sesiones semanales no consecutivas</strong> (A, B y C) de 30–45 minutos en casa o en un parque.</li>
    <li>Cada ejercicio tiene una <strong>escalera de progresiones</strong>: haz la versión que te permita completar las series con buena técnica.</li>
    <li>Sube de nivel cuando completes el techo de repeticiones en todas las series, no antes.</li>
    <li>Deja <strong>1–2 repeticiones en reserva</strong> al final de cada serie: no hace falta llegar al fallo.</li>
  </ul>
</div>
<h2>Para quién es esta rutina</h2>
<p>Está pensada para quien empieza en la calistenia o quiere entrenar fuerza en casa sin comprar material. Funciona igual si vienes del sedentarismo, si ya entrenas otra disciplina y quieres un día de peso corporal o si estás viajando y no tienes gimnasio. Si nunca has hecho ejercicio o tienes alguna lesión, empieza por las variantes más suaves y confirma con tu médico.</p>
<h2>Material mínimo y seguridad</h2>
<ul>
  <li><strong>Una superficie firme y antideslizante:</strong> esterilla o alfombra en casa; césped o arena compacta en el parque.</li>
  <li><strong>Una mesa o un banco estable</strong> para los remos invertidos, y una silla resistente para los fondos.</li>
  <li><strong>Una barra de dominadas</strong> en casa o en el parque si quieres avanzar en dominadas; si no, en las primeras semanas bastan el colgado activo y las negativas con ayuda.</li>
  <li><strong>Una banda elástica</strong> (opcional) para asistir dominadas y progresar en remos.</li>
</ul>
<div class="callout">
  <strong class="title">Técnica antes que repeticiones</strong>
  <p>Es mejor una serie de 6 flexiones con el cuerpo alineado que 12 con la cadera caída o los codos abiertos en exceso. Si un ejercicio deja de salir con el control, vuelve a la progresión anterior: no es un retroceso, es entrenar donde realmente toca.</p>
</div>
<h2>Calentamiento (5–8 minutos)</h2>
<ul>
  <li>2 minutos de caminata en el sitio o trote suave, subiendo rodillas y talones.</li>
  <li>10 círculos de hombros hacia delante y 10 hacia atrás; 10 rotaciones de cadera y 10 de tobillos.</li>
  <li>10 sentadillas al aire y 8–10 flexiones en pared a ritmo tranquilo.</li>
  <li>Una serie ligera de la primera variante que vayas a hacer ese día.</li>
</ul>
<h2>Rutina de calistenia de 3 días</h2>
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
<h2>Tabla de progresiones</h2>
<p>Cada ejercicio es una escalera. Empieza en el escalón que puedas hacer con técnica y avanza al siguiente cuando completes el techo de repeticiones en las tres series.</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>Ejercicio</th><th>Progresión de menor a mayor dificultad</th></tr></thead>
    <tbody>
      <tr><td>Flexiones</td><td>En pared → manos en mesa → manos en silla → rodillas en el suelo → completas → pies elevados o con mochila</td></tr>
      <tr><td>Dominadas</td><td>Colgado activo 15–20 s → negativas de 3–5 s → dominada asistida con banda → dominada completa → lastrada</td></tr>
      <tr><td>Remo invertido</td><td>Rodillas flexionadas → piernas extendidas → pies elevados → lastre o una mano</td></tr>
      <tr><td>Sentadillas</td><td>Al aire → con pausa → búlgara → pistol asistida a banco → pistol completa</td></tr>
      <tr><td>Plancha</td><td>20 s → 40 s → con toque de hombro → con un pie elevado</td></tr>
    </tbody>
  </table>
</div>
<h2>Cómo progresar semana a semana</h2>
<ul>
  <li><strong>Doble progresión:</strong> cuando llegues al techo de repeticiones (por ejemplo, 3 × 12 en flexiones) con técnica, pasa a la siguiente progresión y vuelve a empezar por el rango bajo (3 × 6).</li>
  <li><strong>Registra tus sesiones:</strong> una nota en el móvil con series y repeticiones basta. Si haces siempre lo mismo, no hay estímulo nuevo.</li>
  <li><strong>Descarga cada 4–5 semanas:</strong> reduce a la mitad las series o haz una semana con repeticiones más bajas y notarás cómo vuelves con más ganas.</li>
  <li><strong>Días de descanso:</strong> camina, estira o juega con los niños; no añadas otra sesión de fuerza el mismo día.</li>
</ul>
<h2>Errores frecuentes en calistenia</h2>
<ul>
  <li><strong>Saltarse las progresiones</strong> e intentar dominadas completas sin haber trabajado el colgado activo y las negativas.</li>
  <li><strong>Entrenar al fallo en todas las series.</strong> Deja 1–2 repeticiones en reserva y acumularás menos fatiga y más volumen total.</li>
  <li><strong>Olvidar las piernas</strong> porque «no hacen falta para las dominadas». Sentadillas, zancadas y puentes de glúteo son parte del equilibrio y evitan lesiones.</li>
  <li><strong>Calentar poco:</strong> hombros y muñecas son articulaciones sensibles; los círculos y las flexiones en pared son baratos y te ahorran molestias.</li>
  <li><strong>No descansar entre sesiones</strong> o añadir series extra por entusiasmo las primeras semanas.</li>
</ul>
<h2>Nutrición y recuperación</h2>
<p>La calistenia exige fuerza relativa: mover tu peso. Para progresar necesitas comer suficiente proteína (puedes orientarte con la <a href="/herramientas/calculadora-proteina.html">calculadora de proteína</a>) y no vivir en déficit si quieres ganar músculo. Si tu objetivo es perder grasa, un déficit moderado y una buena cantidad de proteínas te ayudarán a mantener la fuerza mientras se va la grasa; calcula tu gasto con la <a href="/herramientas/calculadora-calorias.html">calculadora de calorías</a> y estima tu estado con la <a href="/herramientas/calculadora-imc.html">calculadora de IMC</a>. Y duerme 7–8 horas: es cuando se reconstruye el músculo.</p>
<!--AD-->
<p>Si quieres una guía más general sobre cómo montar tu espacio y tu semana, empieza por <a href="/articulos/como-empezar-a-entrenar-en-casa.html">cómo empezar a entrenar en casa</a>, y complementa la calistenia con la <a href="/articulos/rutina-full-body-principiantes.html">rutina full body para principiantes</a> si tienes acceso a gimnasio.</p>
`,
  },
  {
    slug: 'gimnasio',
    name: 'Gimnasio',
    icon: 'dumbbell',
    short: 'Rutina full body de 3 días para aprender los básicos y progresar con cargas.',
    title: 'Gimnasio para principiantes: rutina full body de 3 días',
    seoTitle: 'Gimnasio para principiantes: rutina full body de 3 días',
    description:
      'Rutina de gimnasio para principiantes: full body de 3 días con series, repeticiones y descansos, cómo elegir el peso y subir cargas con la doble progresión.',
    excerpt:
      'Empezar en el gimnasio sin saber qué hacer es la causa más común de abandonar. Esta rutina full body de tres días te da un plan cerrado, seguro y fácil de progresar durante tus primeros meses.',
    level: 'Principiante',
    frequency: '3 días por semana',
    duration: '45–60 min por sesión',
    material: 'Acceso a gimnasio',
    updated: '2027-01-01',
    related: ['rutina-full-body-principiantes', 'deficit-calorico-como-calcularlo', 'cardio-o-pesas-primero'],
    tools: ['calculadora-calorias', 'calculadora-proteina', 'calculadora-imc'],
    faq: [
      {
        q: '¿Cuántos días tengo que ir al gimnasio si estoy empezando?',
        a: 'Tres días no consecutivos por semana es el punto de partida ideal. Entrenas todo el cuerpo cada sesión, practicas los movimientos básicos tres veces por semana y dejas tiempo suficiente para recuperarte. Con el tiempo se pueden añadir días, pero no es necesario para progresar los primeros meses.',
      },
      {
        q: '¿Es mejor usar máquinas o peso libre al principio?',
        a: 'Las máquinas son una forma segura de aprender el patrón de movimiento y pueden ser tu red de seguridad. Los ejercicios de peso libre (mancuernas, barra) reclutan más grupos musculares y estabilizadores, y por eso la rutina mezcla ambos. Si una máquina te resulta incómoda o dudas de la técnica, pide ayuda al personal de la sala.',
      },
      {
        q: '¿Cuánto peso debo levantar?',
        a: 'Elige una carga que te permita completar el rango de repeticiones con técnica limpia y te deje 2–3 repeticiones en reserva al final de cada serie. Si puedes hacer 12 repeticiones sobradas, sube un 5–10 % la próxima vez; si no llegas a 8 con buena técnica, baja el peso.',
      },
      {
        q: '¿Necesito hacer cardio para perder grasa?',
        a: 'No es obligatorio, pero ayuda. El entrenamiento de fuerza conserva músculo y el déficit calórico hace el resto. Caminar a diario es la forma más sencilla y sostenible de aumentar el gasto; puedes estimar tus necesidades con la calculadora de calorías y aplicar un déficit moderado.',
      },
    ],
    content: `
<p class="article-lead">Empezar en el gimnasio sin saber qué hacer es la causa más común de abandonar. Esta rutina full body de tres días te da un plan cerrado, seguro y fácil de progresar durante tus primeros meses.</p>
<div class="keypoints">
  <strong class="title">Claves de la rutina</strong>
  <ul>
    <li><strong>Tres sesiones semanales no consecutivas</strong> (A, B y C) de 45–60 minutos, con los básicos de fuerza y accesorios.</li>
    <li>Elige un peso que te permita terminar cada serie con <strong>2–3 repeticiones en reserva</strong> y buena técnica.</li>
    <li>Sube de peso cuando completes el techo del rango en todas las series (doble progresión).</li>
    <li>Anota peso y repeticiones de cada sesión: sin registro no hay progresión.</li>
  </ul>
</div>
<h2>Para quién es esta rutina</h2>
<p>Es un plan para los primeros 3–6 meses de gimnasio, tanto si nunca has tocado una barra como si vuelves tras un parón. Si tienes experiencia con ejercicios básicos y cargas moderadas, probablemente te resulte corta: en ese caso puedes usar la versión avanzada o repartirla en más días. Si tienes lesiones, problemas cardiovasculares o dudas médicas, consulta antes de empezar.</p>
<h2>Antes de tu primera sesión</h2>
<ul>
  <li>Lleva una botella de agua, una toalla y calzado deportivo limpio. Ropa cómoda y, si el gimnasio lo requiere, una ropa de cambio.</li>
  <li>Reconoce la sala: dónde están la sentadilla, la prensa, la polea, las mancuernas y el área de estiramientos. Si dudas, pregunta al personal.</li>
  <li>Empieza con cargas conservadoras los primeros 10–14 días para aprender la técnica y evitar agujetas exageradas.</li>
</ul>
<h2>Calentamiento (8–10 minutos)</h2>
<ul>
  <li>4 minutos de bici, cinta o caminata ligera para subir la temperatura.</li>
  <li>Movilidad articular: 10 círculos de hombros, 10 rotaciones de cadera y 10 sentadillas al aire.</li>
  <li>2 series ligeras (al 50 % del peso de trabajo) del primer ejercicio del día.</li>
</ul>
<h2>Rutina full body de 3 días</h2>
<p>Descansa 90 segundos en los ejercicios grandes y 60 segundos en los accesorios. Reparte las sesiones en días no consecutivos (por ejemplo, lunes, miércoles y viernes).</p>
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
<h2>Cómo elegir el peso y cuándo subirlo</h2>
<p>Elige una carga con la que puedas completar el rango de repeticiones con técnica limpia y terminar cada serie con la sensación de que podrías hacer <strong>dos o tres repeticiones más</strong> (RIR 2–3). Esa es tu zona de trabajo. No hace falta llegar al fallo, sobre todo las primeras semanas.</p>
<p>Usa la <strong>doble progresión</strong>: cuando consigas el techo del rango en todas las series (por ejemplo, 3 × 12 en sentadilla) con buena técnica, sube el peso un 5–10 % en la siguiente sesión y vuelve al rango bajo (3 × 8). Si no llegas al mínimo de repeticiones con el peso nuevo, baja el peso o repite el peso anterior una semana más.</p>
<div class="callout">
  <strong class="title">Ejemplo de progresión en sentadilla</strong>
  <p>Semana 1: 40 kg × 10, 10, 9. Semana 2: 40 kg × 11, 10, 10. Semana 3: 40 kg × 12, 11, 11. Semana 4: 42,5 kg × 9, 9, 8. Y vuelves a empezar la escalera con más carga. Así de simple.</p>
</div>
<h2>Técnica, máquinas y seguridad</h2>
<ul>
  <li><strong>Prioriza la técnica:</strong> movimientos controlados, sin impulso y con el rango completo que puedas dominar. Pide a alguien de confianza que te grabe una serie si dudas.</li>
  <li><strong>Máquinas:</strong> ajusta el asiento y el apoyo para que la articulación trabaje en una posición natural. Si notas pinzamiento o dolor articular, cambia el ajuste o pregunta al personal.</li>
  <li><strong>Seguridad en la barra:</strong> usa los seguros del rack en sentadilla y, si entrenas solo, prefiere prensa o mancuernas para el press cuando la carga sea alta.</li>
  <li><strong>Respira:</strong> exhala en la parte de esfuerzo, sin bloquear la respiración durante series largas.</li>
  <li><strong>Descansa entre sesiones:</strong> al menos 48 horas entre dos sesiones que compartan los mismos grupos musculares, o entrena días no consecutivos.</li>
</ul>
<h2>Cardio y pasos diarios (opcional)</h2>
<p>No es obligatorio para progresar con las pesas, pero ayuda a la salud cardiovascular y al equilibrio energético. Si quieres incluirlo, reserva 2–3 sesiones de 20–30 minutos de cardio suave después de las pesas o en días separados, y suma pasos diarios caminando. Para estimar tu gasto y ajustar un déficit moderado, usa la <a href="/herramientas/calculadora-calorias.html">calculadora de calorías</a>; si dudas de por dónde ordenar ambas cosas, lee <a href="/articulos/cardio-o-pesas-primero.html">cardio o pesas primero</a>.</p>
<h2>Errores frecuentes al empezar en el gimnasio</h2>
<ul>
  <li><strong>Cambiar de rutina cada semana</strong> porque un vídeo dice otra cosa. La constancia en los mismos ejercicios es lo que permite progresar.</li>
  <li><strong>Levantar más de lo que puedes controlar</strong> por orgullo o por prisa. Una carga seria termina la serie con técnica, no con la cadera despegada.</li>
  <li><strong>Saltarse el calentamiento</strong> y las series ligeras de aproximación, o descansar cinco minutos entre series por mirar el móvil.</li>
  <li><strong>No anotar nada:</strong> sin registro no sabes si subes, repites o retrocedes.</li>
  <li><strong>Descuidar la comida y el sueño.</strong> Estimula la proteína suficiente con la <a href="/herramientas/calculadora-proteina.html">calculadora de proteína</a> y revisa tu <a href="/herramientas/calculadora-imc.html">IMC</a> solo como referencia general, no como diagnóstico.</li>
</ul>
<h2>Después de las primeras 8–12 semanas</h2>
<p>Cuando encadenes dos o tres meses con tres sesiones semanales y subidas de carga regulares, tienes varias opciones: mantener el full body y añadir una cuarta sesión, pasar a un esquema torso-pierna o seguir igual priorizando los ejercicios básicos. Lo importante es no cambiar antes de llevar un registro claro de tus marcas. Tienes más detalle en la <a href="/articulos/rutina-full-body-principiantes.html">rutina full body para principiantes</a> y en la guía de <a href="/articulos/deficit-calorico-como-calcularlo.html">cómo calcular un déficit calórico</a> si tu objetivo es perder grasa.</p>
<!--AD-->
<p>La ropa, la música y el resto de la sala pueden esperar: con esta rutina y un cuaderno de marcas tienes todo lo que necesitas para tus primeras semanas. Y si algún día no puedes ir al gimnasio, mantén el hábito con la <a href="/articulos/como-empezar-a-entrenar-en-casa.html">rutina en casa</a>.</p>
`,
  },
];
