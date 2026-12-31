// Herramientas interactivas. El campo `calc` debe coincidir con una clave de CALCS en src/app.js
export const TOOLS = [
  {
    slug: 'calculadora-imc',
    calc: 'imc',
    name: 'Calculadora de IMC',
    seoTitle: 'Calculadora de IMC gratis: índice de masa corporal',
    title: 'Calculadora de IMC: cuál es tu índice de masa corporal',
    description:
      'Calcula tu IMC gratis con tu peso y altura. Descubre tu categoría según la OMS, tu rango de peso saludable y las limitaciones de este índice.',
    excerpt: 'Introduce tu peso y altura para conocer tu IMC, tu categoría y tu rango de peso saludable.',
    updated: '2026-12-20',
    icon: 'activity',
    form: `
<form class="calc" data-calc="imc" novalidate>
  <h2>Calcula tu IMC</h2>
  <div class="calc-grid cols-2">
    <div class="field">
      <label for="imc-peso">Peso corporal</label>
      <div class="input-unit"><input id="imc-peso" name="peso" type="number" inputmode="decimal" step="0.1" min="30" max="300" placeholder="Ej.: 70" required><span>kg</span></div>
    </div>
    <div class="field">
      <label for="imc-altura">Altura</label>
      <div class="input-unit"><input id="imc-altura" name="altura" type="number" inputmode="decimal" step="0.5" min="100" max="250" placeholder="Ej.: 170" required><span>cm</span></div>
    </div>
  </div>
  <div class="calc-actions">
    <button class="btn btn-primary" type="submit">Calcular mi IMC</button>
    <button class="btn btn-ghost" type="reset">Limpiar</button>
  </div>
  <div class="calc-error" role="alert"></div>
  <div class="calc-result" aria-live="polite"></div>
</form>`,
    content: `
<h2>¿Qué es el índice de masa corporal?</h2>
<p>El IMC es una medida sencilla que relaciona tu peso con tu altura: se calcula dividiendo el peso en kilos entre la altura en metros elevada al cuadrado (kg/m²). Es el indicador que usan la Organización Mundial de la Salud y la mayoría de sistemas sanitarios para clasificar el peso corporal en adultos.</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>IMC (kg/m²)</th><th>Categoría</th></tr></thead>
    <tbody>
      <tr><td>Menos de 18,5</td><td>Bajo peso</td></tr>
      <tr><td>18,5 – 24,9</td><td>Peso saludable</td></tr>
      <tr><td>25,0 – 29,9</td><td>Sobrepeso</td></tr>
      <tr><td>30,0 – 34,9</td><td>Obesidad grado I</td></tr>
      <tr><td>35,0 – 39,9</td><td>Obesidad grado II</td></tr>
      <tr><td>40 o más</td><td>Obesidad grado III</td></tr>
    </tbody>
  </table>
</div>

<h2>Para qué sirve y para qué no</h2>
<p>El IMC es útil como criba rápida en población general: un IMC alto se asocia con más riesgo de diabetes tipo 2, hipertensión y enfermedad cardiovascular. Pero tiene limitaciones importantes que debes conocer antes de tomar decisiones:</p>
<ul>
  <li><strong>No distingue músculo de grasa.</strong> Un atleta con mucha masa muscular puede tener IMC de 27 y estar perfectamente sano.</li>
  <li><strong>No mide dónde se acumula la grasa.</strong> La grasa abdominal (la que rodea los órganos) es más peligrosa que la subcutánea. La circunferencia de cintura ayuda a valorarlo: por encima de 94 cm en hombres y 80 cm en mujeres se considera riesgo aumentado.</li>
  <li><strong>No sirve igual en todos.</strong> En personas mayores de 65 años puede sobreestimar el riesgo; en población asiática los puntos de corte suelen ser más bajos; y en embarazo, niñez y adolescencia no se interpreta con esta tabla.</li>
</ul>
<div class="callout">
  <strong class="title">Combínalo con otras medidas</strong>
  <p>Para una foto más completa, acompáñalo de la cintura, de fotos o medidas mensuales y de cómo te sientes y rindes. Si tu objetivo es perder grasa, el siguiente paso es calcular tu <a href="/herramientas/calculadora-calorias.html">gasto calórico diario</a>.</p>
</div>
<h2>Cómo interpretar tu resultado</h2>
<p>Si tu IMC está en peso saludable, tu objetivo es mantener hábitos: actividad física regular, fuerza dos veces por semana y alimentación variada. Si está en sobrepeso u obesidad, no entres en pánico ni busques dietas extremas: un déficit moderado y sostenido de 300–500 kcal al día suele ser la estrategia más eficaz. Tienes el paso a paso en <a href="/articulos/deficit-calorico-como-calcularlo.html">cómo calcular tu déficit calórico</a>.</p>
<p>Las personas con bajo peso deben consultar con un profesional para descartar causas médicas y recibir un plan de recuperación adecuado. En cualquier caso, esta calculadora es una orientación y no sustituye una valoración sanitaria.</p>`,
    faq: [
      {
        q: '¿El IMC es fiable?',
        a: 'Es fiable como orientación poblacional, no como diagnóstico individual. No distingue masa muscular de grasa ni mide la grasa abdominal, así que conviene interpretarlo junto a la circunferencia de cintura y la composición corporal.',
      },
      {
        q: '¿Cuál es mi peso ideal?',
        a: 'No existe un peso ideal único. La calculadora te muestra el rango de peso asociado a un IMC saludable (18,5–24,9) para tu altura. Un objetivo razonable es moverte hacia ese rango con hábitos sostenibles, más que perseguir una cifra exacta.',
      },
      {
        q: '¿El IMC sirve para niños y adolescentes?',
        a: 'No con esta tabla. En menores de 18 años se usan curvas de percentiles por edad y sexo, que debe interpretar un pediatra. En embarazo tampoco se utiliza.',
      },
    ],
  },
  {
    slug: 'calculadora-calorias',
    calc: 'calorias',
    name: 'Calculadora de calorías',
    seoTitle: 'Calculadora de calorías: gasto diario y déficit',
    title: 'Calculadora de calorías: cuántas necesitas al día',
    description:
      'Calcula tus calorías diarias con la ecuación de Mifflin-St Jeor. Obtén tu metabolismo basal, tu gasto total y objetivos para perder grasa, mantener o ganar músculo.',
    excerpt: 'Calcula tu metabolismo basal y tu gasto diario, y descubre cuántas calorías tomar para perder grasa o ganar músculo.',
    updated: '2026-12-22',
    icon: 'flame',
    form: `
<form class="calc" data-calc="calorias" novalidate>
  <h2>Calcula tus calorías diarias</h2>
  <div class="calc-grid cols-2">
    <div class="field">
      <label for="cal-sexo">Sexo biológico</label>
      <select id="cal-sexo" name="sexo">
        <option value="mujer">Mujer</option>
        <option value="hombre">Hombre</option>
      </select>
      <span class="hint">Se usa para estimar la composición corporal media.</span>
    </div>
    <div class="field">
      <label for="cal-edad">Edad</label>
      <div class="input-unit"><input id="cal-edad" name="edad" type="number" inputmode="numeric" min="14" max="100" placeholder="Ej.: 30" required><span>años</span></div>
    </div>
    <div class="field">
      <label for="cal-peso">Peso corporal</label>
      <div class="input-unit"><input id="cal-peso" name="peso" type="number" inputmode="decimal" step="0.1" min="30" max="300" placeholder="Ej.: 70" required><span>kg</span></div>
    </div>
    <div class="field">
      <label for="cal-altura">Altura</label>
      <div class="input-unit"><input id="cal-altura" name="altura" type="number" inputmode="decimal" step="0.5" min="100" max="250" placeholder="Ej.: 170" required><span>cm</span></div>
    </div>
    <div class="field">
      <label for="cal-actividad">Nivel de actividad</label>
      <select id="cal-actividad" name="actividad">
        <option value="1.2">Sedentario: trabajo sentado y poco movimiento</option>
        <option value="1.375" selected>Ligero: ejercicio 1–3 días por semana</option>
        <option value="1.55">Moderado: entrenamiento 3–5 días por semana</option>
        <option value="1.725">Intenso: entrenamiento 6–7 días por semana</option>
        <option value="1.9">Muy intenso: trabajo físico duro o doble sesión</option>
      </select>
    </div>
  </div>
  <div class="calc-actions">
    <button class="btn btn-primary" type="submit">Calcular mis calorías</button>
    <button class="btn btn-ghost" type="reset">Limpiar</button>
  </div>
  <div class="calc-error" role="alert"></div>
  <div class="calc-result" aria-live="polite"></div>
</form>`,
    content: `
<h2>Qué calcula esta herramienta</h2>
<p>La calculadora estima dos cifras clave:</p>
<ul>
  <li><strong>Metabolismo basal (MB):</strong> la energía que gastarías en reposo absoluto, solo para mantener órganos y funciones vitales.</li>
  <li><strong>Gasto energético diario total (TDEE):</strong> tu metabolismo basal multiplicado por tu nivel de actividad. Es lo que gastas de media al día, incluyendo ejercicio, trabajo y vida cotidiana.</li>
</ul>
<p>Usamos la ecuación de <strong>Mifflin-St Jeor</strong>, recomendada por la Academia de Nutrición y Dietética como la más precisa para población general:</p>
<ul>
  <li>Hombres: (10 × peso) + (6,25 × altura) − (5 × edad) + 5</li>
  <li>Mujeres: (10 × peso) + (6,25 × altura) − (5 × edad) − 161</li>
</ul>

<h2>Cómo usar tu resultado</h2>
<p>El resultado principal es tu gasto diario para mantener el peso. A partir de ahí:</p>
<ul>
  <li><strong>Perder grasa:</strong> toma un 15–20 % menos (el déficit moderado que recomendamos). Para la mayoría de personas son entre 300 y 500 kcal menos al día y una pérdida de 0,25–0,5 kg por semana.</li>
  <li><strong>Mantener:</strong> come cerca de tu gasto diario, ajustando según la báscula.</li>
  <li><strong>Ganar músculo:</strong> un superávit ligero del 10–12 % ayuda a construir tejido sin acumular grasa innecesaria, siempre con entrenamiento de fuerza.</li>
</ul>
<p>La calculadora ofrece también una estimación de proteína, pero puedes afinarla en la <a href="/herramientas/calculadora-proteina.html">calculadora de proteína</a>. Y si quieres entender la teoría antes de aplicar los números, lee nuestra guía del <a href="/articulos/deficit-calorico-como-calcularlo.html">déficit calórico</a>.</p>

<h2>Por qué tu cifra real puede variar</h2>
<p>Las ecuaciones son estimaciones con un margen de error del 10–15 % respecto a la calorimetría indirecta. La actividad física no deportiva (moverse, limpiar, subir escaleras, gestos nerviosos) varía mucho de una persona a otra y puede suponer cientos de calorías al día. Tampoco las etiquetas de los alimentos son exactas. Por eso, usa el número como punto de partida y <strong>ajusta según lo que haga tu peso durante 3–4 semanas</strong>.</p>
<div class="callout info">
  <strong class="title">No bajes demasiado</strong>
  <p>Salvo indicación profesional, no bajes de 1.200 kcal al día (mujeres) ni de 1.500 kcal (hombres). Un déficit agresivo aumenta el hambre, la pérdida de músculo y el riesgo de efecto rebote.</p>
</div>`,
    faq: [
      {
        q: '¿Cuántas calorías debo comer para perder peso?',
        a: 'Resta un 15–20 % a tu gasto diario total, normalmente entre 300 y 500 kcal. Si tu gasto es de 2.100 kcal, tu objetivo estaría entre 1.680 y 1.785 kcal. Ajústalo después con los resultados de 3–4 semanas.',
      },
      {
        q: '¿Por qué mi calculadora dice que necesito más o menos calorías que a otra persona?',
        a: 'Depende de peso, altura, edad, sexo y nivel de actividad, y también de la ecuación usada. La Mifflin-St Jeor es un buen estándar, pero es una estimación: tu gasto real puede variar un 10–15 % arriba o abajo.',
      },
      {
        q: '¿Necesito contar calorías para siempre?',
        a: 'No. Muchas personas usan el recuento durante unas semanas para calibrar porciones y luego pasan a hábitos. El número es una guía, no una condena.',
      },
    ],
  },
  {
    slug: 'calculadora-proteina',
    calc: 'proteina',
    name: 'Calculadora de proteína',
    seoTitle: 'Calculadora de proteína diaria según tu peso y objetivo',
    title: 'Calculadora de proteína: cuánta necesitas al día',
    description:
      'Calcula cuántos gramos de proteína necesitas al día según tu peso y tu objetivo: sedentario, activo, hipertrofia o déficit calórico. Incluye reparto por comidas.',
    excerpt: 'Calcula tu objetivo diario de proteína y cómo repartirlo en cada comida según tu situación.',
    updated: '2026-12-19',
    icon: 'egg',
    form: `
<form class="calc" data-calc="proteina" novalidate>
  <h2>Calcula tu proteína diaria</h2>
  <div class="calc-grid cols-2">
    <div class="field">
      <label for="pro-peso">Peso corporal</label>
      <div class="input-unit"><input id="pro-peso" name="peso" type="number" inputmode="decimal" step="0.1" min="30" max="300" placeholder="Ej.: 70" required><span>kg</span></div>
      <span class="hint">Si tienes sobrepeso, usa tu peso objetivo.</span>
    </div>
    <div class="field">
      <label for="pro-objetivo">Tu situación o objetivo</label>
      <select id="pro-objetivo" name="objetivo">
        <option value="0.8,1.0">Sedentario (0,8–1,0 g/kg)</option>
        <option value="1.2,1.6" selected>Activo o ejercicio moderado (1,2–1,6 g/kg)</option>
        <option value="1.6,2.2">Fuerza o ganar músculo (1,6–2,2 g/kg)</option>
        <option value="1.8,2.4">Déficit calórico o definir (1,8–2,4 g/kg)</option>
        <option value="1.2,1.6">Mayor de 65 años (1,2–1,6 g/kg)</option>
      </select>
    </div>
  </div>
  <div class="calc-actions">
    <button class="btn btn-primary" type="submit">Calcular mi proteína</button>
    <button class="btn btn-ghost" type="reset">Limpiar</button>
  </div>
  <div class="calc-error" role="alert"></div>
  <div class="calc-result" aria-live="polite"></div>
</form>`,
    content: `
<h2>Cuánta proteína necesitas de verdad</h2>
<p>La cantidad de proteína adecuada depende de tu peso y de lo que entrenas. La referencia mínima para no perder masa muscular es de 0,8 g por kilo al día, pero quien entrena fuerza, busca ganar músculo o está en déficit calórico se beneficia de rangos más altos, entre 1,6 y 2,4 g/kg.</p>
<p>Esta calculadora usa el peso total que introduzcas. Si tienes sobrepeso u obesidad, introduce tu peso objetivo o el peso saludable que te corresponda, y elige el rango de tu situación. La evidencia de seguridad en personas sanas indica que hasta 2 g/kg al día (e incluso algo más en deportistas) no daña los riñones. Si tienes enfermedad renal o hepática, consulta con tu médico antes de cambiar tu dieta.</p>

<h2>Cómo repartir la proteína durante el día</h2>
<ul>
  <li><strong>3–5 comidas</strong> con 25–40 g de proteína cada una funcionan bien para la mayoría.</li>
  <li><strong>Incluye proteína en el desayuno:</strong> es la comida donde más se descuida. Huevos, yogur griego, requesón o leche son opciones fáciles.</li>
  <li><strong>Alrededor del entrenamiento:</strong> no hace falta un batido inmediato; una comida completa antes o después es suficiente. El batido es práctico si te faltan gramos.</li>
  <li><strong>Fuentes vegetales:</strong> soja, tofu, legumbres, seitán, frutos secos y cereales integrales. Combínalas a lo largo del día y apunta al rango alto.</li>
</ul>
<div class="callout">
  <strong class="title">Ejemplo con 70 kg</strong>
  <p>Una persona que entrena fuerza necesita 112–154 g al día. Repartidos en cuatro comidas, salen unos 28–38 g por comida: un yogur griego con avena, un huevo y una fruta a media mañana, 150 g de pollo en la comida y un batido o requesón en la merienda permiten llegar sin sufrir.</p>
</div>
<p>Tienes más detalles y una tabla de alimentos en nuestra guía <a href="/articulos/cuanta-proteina-necesitas-al-dia.html">cuánta proteína necesitas al día</a>, y si buscas perder grasa, repasa el <a href="/articulos/deficit-calorico-como-calcularlo.html">déficit calórico</a> y la <a href="/herramientas/calculadora-calorias.html">calculadora de calorías</a>.</p>`,
    faq: [
      {
        q: '¿Es malo comer más de 30 g de proteína en una comida?',
        a: 'No. El cuerpo aprovecha comidas más grandes, aunque la digestión es más lenta. Repartir la proteína en varias tomas ayuda a la saciedad y a mantener el estímulo muscular, pero no hay una barrera estricta en 30 g.',
      },
      {
        q: '¿La proteína en polvo cuenta para el total diario?',
        a: 'Sí, cuenta igual que la de los alimentos. Es una forma cómoda de completar el objetivo cuando no llegas con la comida, no un nutriente distinto ni obligatorio.',
      },
      {
        q: '¿Las personas vegetarianas necesitan más proteína?',
        a: 'Pueden necesitar un poco más, porque las fuentes vegetales suelen tener menor digestibilidad y menos leucina. Apunta al rango alto de tu categoría y combina legumbres, cereales, soja y frutos secos a lo largo del día.',
      },
    ],
  },
  {
    slug: 'calculadora-agua',
    calc: 'agua',
    name: 'Calculadora de agua',
    seoTitle: 'Calculadora de agua diaria: cuánta hidratación necesitas',
    title: 'Calculadora de agua: cuánta hidratación necesitas al día',
    description:
      'Calcula cuánta agua necesitas al día según tu peso y los minutos de ejercicio. Estimación práctica de hidratación diaria y extra por entrenamiento.',
    excerpt: 'Calcula tu hidratación diaria orientativa según tu peso y el ejercicio que haces.',
    updated: '2026-12-12',
    icon: 'drop',
    form: `
<form class="calc" data-calc="agua" novalidate>
  <h2>Calcula tu hidratación diaria</h2>
  <div class="calc-grid cols-2">
    <div class="field">
      <label for="agua-peso">Peso corporal</label>
      <div class="input-unit"><input id="agua-peso" name="peso" type="number" inputmode="decimal" step="0.1" min="30" max="300" placeholder="Ej.: 70" required><span>kg</span></div>
    </div>
    <div class="field">
      <label for="agua-ejercicio">Ejercicio al día</label>
      <div class="input-unit"><input id="agua-ejercicio" name="ejercicio" type="number" inputmode="numeric" step="5" min="0" max="600" value="30" placeholder="Ej.: 30" required><span>min</span></div>
      <span class="hint">Minutos de actividad moderada o intensa.</span>
    </div>
  </div>
  <div class="calc-actions">
    <button class="btn btn-primary" type="submit">Calcular mi agua diaria</button>
    <button class="btn btn-ghost" type="reset">Limpiar</button>
  </div>
  <div class="calc-error" role="alert"></div>
  <div class="calc-result" aria-live="polite"></div>
</form>`,
    content: `
<h2>Cómo se calcula tu hidratación diaria</h2>
<p>Partimos de una base de 30–35 ml de líquido por kilo de peso corporal, que incluye agua, infusiones, leche, bebidas y el agua que contienen los alimentos. Después sumamos unas 2 tazas (500 ml) extra por cada hora de ejercicio, porque el sudor es la principal vía de pérdida de líquidos durante el entrenamiento.</p>
<p>Es una orientación: si hace mucho calor, sudas abundantemente o estás en altura, tus necesidades pueden ser mayores. Y si tienes una enfermedad renal, cardiaca o hepática, o tomas diuréticos, las recomendaciones pueden cambiar y debes consultar con tu médico.</p>

<h2>Señales de que estás bien hidratado</h2>
<ul>
  <li><strong>Orina de color amarillo muy pálido</strong> durante el día y sin sed excesiva.</li>
  <li><strong>Peso estable</strong> antes y después de entrenar: si pierdes más de un 1–2 % de tu peso corporal en una sesión, te has quedado corto bebiendo.</li>
  <li><strong>Sin dolor de cabeza ni mareos</strong> al levantarte o hacer esfuerzos.</li>
</ul>

<h2>Cuándo necesitas electrolitos</h2>
<p>Para la mayoría de entrenamientos de menos de una hora, el agua es suficiente. Los electrolitos y las bebidas deportivas tienen sentido cuando el ejercicio dura más de 60–90 minutos, hace calor o sudas mucho. En esos casos busca bebidas con 300–700 mg de sodio por litro y, si es muy largo, algo de carbohidratos. Puedes ampliar la información en nuestra guía de <a href="/articulos/hidratacion-cuando-entrenas.html">hidratación al entrenar</a>.</p>
<div class="callout warn">
  <strong class="title">Ni poca ni demasiada</strong>
  <p>Beber a destajo sin electrolitos en esfuerzos muy prolongados puede provocar hiponatremia (bajada peligrosa de sodio). Bebe según tu sed y tus pérdidas reales, no por una cifra fija.</p>
</div>`,
    faq: [
      {
        q: '¿Cuántos litros de agua debo beber al día?',
        a: 'Una referencia práctica para adultos es 30–35 ml por kilo de peso, más un extra por el ejercicio. Para 70 kg serían unos 2,1–2,45 litros, incluyendo todas las bebidas y el agua de los alimentos.',
      },
      {
        q: '¿El café y el té cuentan como agua?',
        a: 'Sí. En personas habituadas su efecto diurético es leve y estas bebidas contribuyen al total de líquidos del día. El alcohol, en cambio, empeora la hidratación y la recuperación.',
      },
      {
        q: '¿Cuánta agua debo beber durante el entrenamiento?',
        a: 'En sesiones de menos de una hora, bebe a demanda. Si dura más de 60–90 minutos o sudas mucho, apunta a 150–250 ml cada 15–20 minutos.',
      },
    ],
  },
];
