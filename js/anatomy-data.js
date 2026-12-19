/* Preguntas y respuestas del examen de anatomía — texto fiel al material del curso */
export const ANATOMY_SECTIONS = [
  { id: "planos", label: "Planos y definiciones" },
  { id: "columna", label: "Vértebra y columna" },
  { id: "pelvis", label: "Cintura pélvica" },
  { id: "torax", label: "Caja torácica" },
  { id: "escapular", label: "Cintura escapular" },
  { id: "mano-pie", label: "Mano y pie" },
];

export const ANATOMY_QUESTIONS = [
  {
    id: "a01",
    section: "planos",
    title: "En los planos de movimiento, ¿qué movimientos tiene cada plano?",
    answerHtml: `<ul>
<li><strong>Plano sagital.</strong> Divide el cuerpo en derecha e izquierda. Movimientos: flexión y extensión.</li>
<li><strong>Plano frontal.</strong> Divide el cuerpo en anterior y posterior. Extremidades: abducción y aducción. Tronco: inclinación lateral derecha e izquierda.</li>
<li><strong>Plano transversal.</strong> Divide el cuerpo en superior e inferior. Extremidades: rotación externa e interna. Tronco y cuello: rotación derecha e izquierda.</li>
</ul>`,
    hintIcon: "🏹 · 🪞 · 🌀",
    hintText:
      "Perfil como arquero (doblar/estirar) · De cara al espejo (abrir/cerrar, inclinarse) · Remolino horizontal (girar)",
  },
  {
    id: "a02",
    section: "planos",
    title: "¿Qué es el periostio?",
    answerHtml: `<p>Membrana que recubre el hueso a modo de piel.</p>`,
    hintIcon: "🦴🧥",
    hintText: "Abrigo o funda fina que envuelve todo por fuera (peri = alrededor)",
  },
  {
    id: "a03",
    section: "planos",
    title: "Definición de qué es una articulación.",
    answerHtml: `<p>La unión de dos o más huesos.</p>`,
    hintIcon: "🦴🤝🦴",
    hintText: "Punto de encuentro donde se dan la mano dos o más piezas",
  },
  {
    id: "a04",
    section: "planos",
    title: "La congruencia.",
    answerHtml: `<p>Es la superficie de contacto de una articulación.</p>
<ul>
<li>Más congruencia: menos movilidad y menos riesgo de lesión.</li>
<li>Menos congruencia: más movilidad y más riesgo de lesión.</li>
</ul>`,
    hintIcon: "🧩🔒",
    hintText: "Cuanto mejor encaja la pieza, menos baila y menos se rompe",
  },
  {
    id: "a05",
    section: "planos",
    title: "Tipos de cartílago, y un ejemplo.",
    answerHtml: `<p>El manual dice: 3 tipos, cartílago fibroso, rodetes o meniscos. No da un ejemplo aparte de esos nombres.</p>`,
    hintIcon: "🧵 · 🍩 · 🌙",
    hintText: "Hilo resistente · aro/anillo que rodea · media luna amortiguadora (son 3)",
  },
  {
    id: "a06",
    section: "planos",
    title: "Líquido sinovial y funciones.",
    answerHtml: `<p>Es el líquido que llena la cavidad articular, segregado por la sinovial. Cumple dos funciones:</p>
<ol>
<li>Lubrica las superficies y facilita el movimiento.</li>
<li>Nutre el cartílago.</li>
</ol>`,
    hintIcon: "🛢️ · 🥗",
    hintText: "Dos trabajos: aceite para deslizar sin roce + comida para alimentar",
  },
  {
    id: "a07",
    section: "planos",
    title: "Definición y características del ligamento, y diferencia entre un ligamento y un tendón.",
    answerHtml: `<p>El ligamento es una banda fibrosa que une dos huesos vecinos. Características: inelásticos y ricos en receptores nerviosos sensitivos. Su lesión es el esguince.</p>
<p><strong>Diferencia:</strong> el ligamento une dos huesos vecinos entre sí y da estabilidad articular. El tendón une el músculo al hueso y, por la contracción del músculo, da movilidad a la articulación.</p>`,
    hintIcon: "🦴🔗🦴 · 💪🔗🦴",
    hintText:
      "Uno ata pieza con pieza (frena y da firmeza; si falla → torcedura); el otro ata motor con pieza (tira y mueve)",
  },
  {
    id: "a08",
    section: "columna",
    title: "Las partes de una vértebra y tipos. Solo nombrarlos.",
    answerHtml: `<p>Tiene 2 partes:</p>
<ul>
<li>Cuerpo vertebral.</li>
<li>Arco posterior: 2 pedículos, 2 apófisis articulares, 2 apófisis transversas, 2 láminas y 1 apófisis espinosa.</li>
</ul>
<p>La charnela: vértebras que sirven de anclaje para unir una zona vertebral con otra. Sus apófisis articulares superiores son diferentes a las inferiores.</p>`,
    hintIcon: "🧱 + 🌈 · 🚪",
    hintText:
      "Bloque delante + arco detrás (cuatro pares y una cola: 2-2-2-2-1) · Bisagra de puerta que une dos tramos distintos",
  },
  {
    id: "a09",
    section: "columna",
    title: "Columna vertebral: regiones, vértebras y movimientos.",
    answerHtml: `<p>Se divide en 5 regiones. El manual dice que está compuesta por 26 articulaciones, no da un número total de vértebras aparte de las regiones.</p>
<table>
<thead><tr><th>Región</th><th>Vértebras</th><th>Movimiento limitado</th></tr></thead>
<tbody>
<tr><td>Cervical</td><td>7</td><td>Lateralización</td></tr>
<tr><td>Dorsal</td><td>12</td><td>Extensión</td></tr>
<tr><td>Lumbar</td><td>5</td><td>Rotación</td></tr>
<tr><td>Sacro</td><td>1 pieza, fusión de 5</td><td>—</td></tr>
<tr><td>Coxis</td><td>1 pieza, fusión de 3 a 5</td><td>—</td></tr>
</tbody>
</table>
<p>El manual no dice «cuántos movimientos tiene» la columna en conjunto. Por región, el movimiento limitado es el de la tabla.</p>`,
    hintIcon: "🏛️ · 🕖🕛🕔",
    hintText:
      "5 tramos · Comidas del día (7 · 12 · 5) + dos bloques fusionados · Frenos: cuello no se ladea, pecho no se arquea atrás, zona baja no gira",
  },
  {
    id: "a10",
    section: "columna",
    title: "Región cervical, particularidades.",
    answerHtml: `<ul>
<li><strong>C1 atlas</strong> no tiene cuerpo vertebral.</li>
<li><strong>C2 axis</strong> tiene apófisis odontoides.</li>
<li>Las espinosas cervicales son irregulares y bífidas y facilitan la extensión del cuello.</li>
<li>Las apófisis unciformes limitan la lateralización.</li>
</ul>`,
    hintIcon: "🌍🚫🧱 · 🦷",
    hintText:
      "La 1.ª sostiene el mundo sin bloque delante · La 2.ª saca un colmillo hacia arriba · Puntas partidas atrás y topes laterales",
  },
  {
    id: "a11",
    section: "columna",
    title: "Región dorsal.",
    answerHtml: `<p>Compuesta por 12 vértebras.</p>`,
    hintIcon: "🕛🏛️",
    hintText: "La hora de comer (como las horas del reloj)",
  },
  {
    id: "a12",
    section: "columna",
    title: "Nomenclatura de las regiones.",
    answerHtml: `<ul>
<li>C1 a C7 (cervical).</li>
<li>D1 a D12 (dorsal, también llamada T1 a T12).</li>
<li>L1 a L5 (lumbar).</li>
<li>S1 (sacro).</li>
</ul>`,
    hintIcon: "🔤🔢",
    hintText:
      "Inicial de cada tramo + su número (el segundo tramo tiene dos letras posibles; abajo solo cuenta la 1.ª)",
  },
  {
    id: "a13",
    section: "columna",
    title: "Ligamentos de la columna vertebral.",
    answerHtml: `<p>6 ligamentos, en 2 grupos.</p>
<ul>
<li>3 continuos, de occipital a sacro: vertebral común anterior, vertebral común posterior y supraespinoso.</li>
<li>3 discontinuos, de vértebra a vértebra: interespinoso, intertransverso y amarillo.</li>
</ul>`,
    hintIcon: "🚆🚆🚆 · 🔗🔗💛",
    hintText:
      "6 en dos bandos: 3 trenes largos de punta a punta (delante, detrás, por encima) · 3 puentes cortos entre vecinas (entre puntas, entre alas y el de color sol)",
  },
  {
    id: "a14",
    section: "pelvis",
    title: "¿Quién forma la cintura pélvica?",
    answerHtml: `<p>2 huesos ilíacos, el coxis y el sacro.</p>
<p>Dos ilíacos, sacro y coxis.</p>
<p>Es la misma respuesta: la cintura pélvica está compuesta por 2 huesos ilíacos, el coxis y el sacro.</p>`,
    hintIcon: "🐴🐴 · ⛪ · 🐾",
    hintText: "Un par de la Ilíada + lo sagrado + la colita final",
  },
  {
    id: "a15",
    section: "pelvis",
    title: "El hueso ilíaco y las espinas, ¿qué espinas hay, por ejemplo?",
    answerHtml: `<p>Hueso plano, fusión de ilion, isquion y pubis. Partes palpables: crestas ilíacas; EIAS, EIAI, EIPS y EIPI; espina púbica; tuberosidad isquiática; cotilo o acetábulo; agujero obturador.</p>
<p>Las espinas son EIAS (espina ilíaca anterosuperior), EIAI (anteroinferior), EIPS (posterosuperior) y EIPI (posteroinferior), más la espina púbica.</p>`,
    hintIcon: "🐴 · 🌵🌵 · 🌵🌵",
    hintText:
      "Tres piezas fundidas · 4 puntas en cruz (2 delante arriba/abajo, 2 detrás arriba/abajo) + 1 delante en la zona de la berenjena 🍆",
  },
  {
    id: "a16",
    section: "pelvis",
    title: "El hueso sacro.",
    answerHtml: `<p>Hueso triangular, fusión de 5 vértebras. Partes palpables: agujeros sacros anteriores y posteriores, cresta sacra, platillo sacro, promontorio, alerones, carillas auriculares sacras y hiato sacro.</p>`,
    hintIcon: "⛪🔺🖐️",
    hintText:
      "Triángulo sagrado formado por 5 piezas fundidas (con agujeros, cresta, meseta, saliente, alas y abertura final)",
  },
  {
    id: "a17",
    section: "torax",
    title: "¿Quién forma la caja torácica?",
    answerHtml: `<p>24 costillas, el esternón y 12 vértebras dorsales.</p>`,
    hintIcon: "🍖 · ⭐ · 🕛🏛️",
    hintText: "12 pares en jaula + estrella delante + las de la hora de comer detrás",
  },
  {
    id: "a18",
    section: "torax",
    title: "¿Cuántas costillas verdaderas y falsas? ¿Por qué son verdaderas? ¿O por qué son falsas?",
    answerHtml: `<p><strong>Verdaderas: 7 pares. Falsas: 3 pares. Flotantes: 2 pares.</strong></p>
<ul><li><strong>7 pares de costillas verdaderas:</strong> cada una se une directamente al esternón mediante su propio cartílago costal.</li><li><strong>3 pares de costillas falsas:</strong> se unen indirectamente al esternón a través del cartílago costal de la 7.ª costilla (cartílago común).</li><li><strong>2 pares de costillas flotantes:</strong> no se unen al esternón (su extremo anterior queda libre).</li></ul>`,
    hintIcon: "🍖 → ⭐ · 🤝 · 🎈",
    hintText:
      "Tres grupos (7 · 3 · 2): línea directa con pase propio · se enganchan al pase de la 7.ª · sueltas al aire",
  },
  {
    id: "a19",
    section: "torax",
    title: "Caja torácica: vértebras dorsales, costillas y esternón.",
    answerHtml: `<p><strong>Sección:</strong> caja torácica, vértebras dorsales, costillas y esternón.</p>
<ul>
<li>12 vértebras dorsales.</li>
<li>Costillas. Partes: cabeza, cuello, tuberosidad y cuerpo.</li>
<li>Clasificación. Verdaderas: 7 pares. Falsas: 3 pares. Flotantes: 2 pares.</li>
<li>Movimientos de las costillas. Palanca de bomba y asa de cubo.</li>
<li>Esternón. Manubrio, cuerpo y apéndice xifoides.</li>
</ul>
<p class="badge-ref">Material de referencia — no son preguntas de examen</p>
<p>Las 4 articulaciones:</p>
<ul>
<li>Costotransversa: costilla + apófisis transversa.</li>
<li>Costovertebral: costilla + cuerpo vertebral.</li>
<li>Costocondral: costilla + cartílago.</li>
<li>Esternocondral: esternón + cartílago.</li>
</ul>`,
    hintIcon: "🍖 ⛽🪣 · ⭐🗡️",
    hintText:
      "Jaula: 4 partes por pieza, dos movimientos (surtidor de agua + asa) · La estrella parece una espada (empuñadura, hoja y punta)",
  },
  {
    id: "a20",
    section: "escapular",
    title: "¿Quién forma la cintura escapular?",
    answerHtml: `<p>Así lo dice el manual: esternón, 2 clavículas y 2 omóplatos (escápulas).</p>`,
    hintIcon: "⭐ · 🌺🌺 · 🏃🏃",
    hintText: "Una estrella en el centro + dos pares (claveles delante y escapar detrás)",
  },
  {
    id: "a21",
    section: "escapular",
    title: "¿Qué huesos forman la articulación del hombro?",
    answerHtml: `<p>La articulación escapulohumeral o glenohumeral es el hombro. La glenoide de la escápula articula con la cabeza del húmero.</p>`,
    hintIcon: "🧑 · 🏃 + 💧",
    hintText: "Escapar + humedad (cabeza encajada en la cavidad)",
  },
  {
    id: "a22",
    section: "escapular",
    title: "¿Qué huesos forman la articulación del codo?",
    answerHtml: `<p>Así lo dice el manual.</p>`,
    hintIcon: "🦾 · 💧 + 📻 + 🧊",
    hintText: "Tres invitados: humedad arriba + radio (pulgar) + cubito de hielo (meñique)",
  },
  {
    id: "a23",
    section: "escapular",
    title: "¿Qué huesos forman la articulación de la cadera?",
    answerHtml: `<p>Así lo dice el manual.</p>`,
    hintIcon: "💃 · 🐴 + 🙏🐱",
    hintText: "La Ilíada + fe y el gatito",
  },
  {
    id: "a24",
    section: "escapular",
    title: "¿Qué huesos forman la articulación de la rodilla?",
    answerHtml: `<p>Así lo dice el manual: el fémur, la tibia y la rótula.</p>`,
    hintIcon: "🎡 · 🙏🐱 + 🍵 (🚫🍐)",
    hintText: "Fe y gatito + rueda + taza de té caliente (la pera NO entra)",
  },
  {
    id: "a25",
    section: "mano-pie",
    title: "Los huesos de la mano. Menciona la fila del carpo.",
    answerHtml: `<ul>
<li>8 huesos carpianos.</li>
<li>1.ª fila antebraquial: escafoides, semilunar, piramidal y pisiforme.</li>
<li>2.ª fila metacarpiana: trapecio, trapezoide, hueso grande y hueso ganchoso.</li>
<li>5 metacarpianos, que forman la palma.</li>
<li>14 falanges. Todos los dedos tienen 3, salvo el pulgar, que tiene 2 y tiene 2 huesos sesamoideos.</li>
</ul>`,
    hintIcon: "🎪 · ♾️🎪 · ⚔️",
    hintText:
      "8 en dos filas de 4 («En Soledad Pido Pan» · «dos formas geométricas, grande y gancho») + 5 palma + 14 ejército (pulgar solo 2)",
  },
  {
    id: "a26",
    section: "mano-pie",
    title: "¿Quién forma los huesos de la mano? ¿Qué forma los carpianos?",
    answerHtml: `<p>Los huesos de la mano son 8 carpianos, 5 metacarpianos y 14 falanges. Los carpianos se reparten en las dos filas de arriba.</p>`,
    hintIcon: "✋ · 🎪 + ♾️🎪 + ⚔️",
    hintText: "Tres bloques (8 + 5 + 14): carpa en dos filas de 4, Meta + carpa y ejército",
  },
  {
    id: "a27",
    section: "mano-pie",
    title: "Los movimientos de la mano.",
    answerHtml: `<p>Flexión y extensión. Abducción (inclinación radial) y aducción (inclinación cubital).</p>`,
    hintIcon: "✋ ↕️ · 📻 ↔️ 🧊",
    hintText: "Arriba/abajo + ladear hacia la radio (pulgar) o hacia el cubito de hielo (meñique)",
  },
  {
    id: "a28",
    section: "mano-pie",
    title: "¿Quién forma los huesos del pie?",
    answerHtml: `<ul>
<li>Retropié o tarso posterior: calcáneo y astrágalo.</li>
<li>Mediopié o tarso anterior: cuboides, escafoides y 3 cuñas.</li>
<li>Antepié: 5 metatarsianos y 14 falanges.</li>
</ul>`,
    hintIcon: "⬜💀 🔮👄 · 🪣 🧑‍🚀 🍰 · ♾️🦶 ⚔️",
    hintText:
      "Atrás (cal + cráneo · astro + tragar) · Medio (cubo · escafandra · 3 dulces) · Delante (Meta-pie 5 · ejército 14)",
  },
  {
    id: "a29",
    section: "mano-pie",
    title: "La pisada y los movimientos del pie: ¿quién hace la inversión y la eversión?",
    answerHtml: `<p><strong>Pisada, según el manual:</strong></p>
<ul>
<li>Pie externo o de recepción: calcáneo, cuboides, 4.º y 5.º dedo.</li>
<li>Pie interno o de propulsión: astrágalo, escafoides, 3 cuñas y 1.º, 2.º y 3.º dedo.</li>
</ul>
<p><strong>Movimientos:</strong> flexión dorsal y flexión plantar; supinación y pronación; abducción y aducción.</p>
<p><strong>Movimientos compuestos:</strong></p>
<ul>
<li>Inversión: flexión plantar, aducción y supinación.</li>
<li>Eversión: flexión dorsal, abducción y pronación.</li>
</ul>
<p>El manual describe de qué se compone cada movimiento. No nombra un hueso que «haga» la inversión o la eversión.</p>`,
    hintIcon: "🦶 📥📤 · 🔄",
    hintText:
      "Fuera recibe (cal+cráneo + cubo + 4.º-5.º) · Dentro empuja (astro+tragar + escafandra + cuñas + 1.º-3.º) · Cada giro compuesto suma 3 ingredientes",
  },
];