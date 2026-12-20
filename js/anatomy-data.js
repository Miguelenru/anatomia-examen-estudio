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
    hintIcon: `<div class="hint-rows">
<div class="hint-row"><span class="hint-lbl">Sagital</span> 🏹 <span class="hint-sep">→</span> ⬅️|➡️ <span class="hint-sep">·</span> 💪🦵</div>
<div class="hint-row"><span class="hint-lbl">Frontal</span> 👑 <span class="hint-sep">→</span> 👤|🔙 <span class="hint-sep">·</span> 🦅↔️ <span class="hint-sep">·</span> 🧍↘️</div>
<div class="hint-row"><span class="hint-lbl">Transv.</span> ✂️➖ <span class="hint-sep">→</span> ⬆️/⬇️ <span class="hint-sep">·</span> 🔄🧭</div>
</div>`,
    hintText: `<span class="hint-row-text"><strong>Sagital:</strong> 🏹 Sagitario / flecha que corta de perfil · divide en derecha e izquierda · 💪🦵 flexión y extensión (doblar y estirar adelante/atrás).</span>
<span class="hint-row-text"><strong>Frontal (coronal):</strong> 👑 corona / de frente · divide en anterior/delante y posterior/detrás · 🦅↔️ abducción (abrir/alejar extremidades) · 🧍↘️ aducción e inclinación lateral del tronco.</span>
<span class="hint-row-text"><strong>Transversal (horizontal):</strong> ✂️➖ corte horizontal por la cintura · divide en superior/arriba e inferior/abajo · 🔄🧭 rotación interna y externa (girar sobre el eje).</span>`,
  },
  {
    id: "a02",
    section: "planos",
    title: "¿Qué es el periostio?",
    answerHtml: `<p>Membrana que recubre el hueso a modo de piel.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🦴 <span class="hint-sep">→</span> 🧥 <span class="hint-sep">→</span> 🫧</div>
</div>`,
    hintText:
      "Peri = alrededor · el periostio es la «piel» o funda fina que envuelve el hueso por fuera (protege y nutre)",
  },
  {
    id: "a03",
    section: "planos",
    title: "Definición de qué es una articulación.",
    answerHtml: `<p>La unión de dos o más huesos.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🦴 <span class="hint-sep">+</span> 🦴 <span class="hint-sep">→</span> 🤝 <span class="hint-sep">·</span> ≥2️⃣</div>
</div>`,
    hintText:
      "Unión de dos o más huesos · el punto de encuentro donde las piezas óseas se articulan entre sí",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🧩🔒 <span class="hint-sep">→</span> 🛼⬇️ <span class="hint-sep">·</span> 🩹⬇️</div>
<div class="hint-row">🧩💨 <span class="hint-sep">→</span> 🛼⬆️ <span class="hint-sep">·</span> 🩹⬆️</div>
</div>`,
    hintText:
      "Superficie de contacto de la articulación · más congruencia = más encaje = menos movilidad y menos riesgo · menos congruencia = más hueco = más movilidad y más riesgo de lesión",
  },
  {
    id: "a05",
    section: "planos",
    title: "Tipos de cartílago, y un ejemplo.",
    answerHtml: `<p>El manual nombra 3 tipos: <strong>cartílago fibroso</strong>, <strong>rodetes</strong> y <strong>meniscos</strong>.</p>
<p>Ejemplos fáciles de recordar:</p>
<ul>
<li><strong>Meniscos:</strong> rodilla (el más fácil de recordar).</li>
<li><strong>Cartílago fibroso:</strong> discos intervertebrales (o sínfisis púbica).</li>
<li><strong>Rodetes:</strong> hombro o cadera.</li>
</ul>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row"><span class="hint-lbl">1</span> 🧵 <span class="hint-sep">fibroso · discos</span></div>
<div class="hint-row"><span class="hint-lbl">2</span> 🍩 <span class="hint-sep">rodetes · hombro/cadera</span></div>
<div class="hint-row"><span class="hint-lbl">3</span> 🌙 <span class="hint-sep">meniscos → rodilla</span></div>
</div>`,
    hintText:
      "Tres tipos: cartílago fibroso (discos intervertebrales) · rodetes (hombro o cadera) · meniscos → rodilla (el más fácil de recordar)",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🛁 <span class="hint-sep">→</span> 🛢️💧 <span class="hint-sep">·</span> 🦴↔️🦴</div>
<div class="hint-row">1️⃣ 🛢️ <span class="hint-sep">·</span> 2️⃣ 🥗🧬</div>
</div>`,
    hintText:
      "Llena la cavidad articular (sinovial lo segrega) · función 1: lubrica y facilita el deslizamiento · función 2: nutre el cartílago",
  },
  {
    id: "a07",
    section: "planos",
    title: "Definición y características del ligamento, y diferencia entre un ligamento y un tendón.",
    answerHtml: `<p>El ligamento es una banda fibrosa que une dos huesos vecinos. Características: inelásticos y ricos en receptores nerviosos sensitivos. Su lesión es el esguince.</p>
<p><strong>Diferencia:</strong> el ligamento une dos huesos vecinos entre sí y da estabilidad articular. El tendón une el músculo al hueso y, por la contracción del músculo, da movilidad a la articulación.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row"><span class="hint-lbl">Lig.</span> 🦴🔗🦴 <span class="hint-sep">·</span> 🧱🚫 <span class="hint-sep">·</span> ⚡️👂 <span class="hint-sep">·</span> 🩹</div>
<div class="hint-row"><span class="hint-lbl">Tend.</span> 💪🔗🦴 <span class="hint-sep">·</span> 🏋️↔️</div>
</div>`,
    hintText:
      "Ligamento: banda fibrosa entre dos huesos vecinos · inelástico · rico en receptores sensitivos · lesión = esguince · da estabilidad. Tendón: une músculo al hueso · transmite la contracción y da movilidad",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🧱 <span class="hint-sep">cuerpo</span> <span class="hint-sep">+</span> 🌈 <span class="hint-sep">arco posterior</span></div>
<div class="hint-row">2️⃣ pedículos <span class="hint-sep">·</span> 2️⃣ articulares <span class="hint-sep">·</span> 2️⃣ transversas <span class="hint-sep">·</span> 2️⃣ láminas <span class="hint-sep">·</span> 1️⃣ espinosa</div>
<div class="hint-row">🚪 <span class="hint-sep">charnela / bisagra entre zonas</span></div>
</div>`,
    hintText:
      "Dos partes: cuerpo vertebral + arco posterior (2 pedículos, 2 apófisis articulares, 2 transversas, 2 láminas, 1 espinosa) · la «charnela» une tramos con caras articulares distintas arriba y abajo",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🏛️ <span class="hint-sep">5 regiones · 26 articulaciones</span></div>
<div class="hint-row">🕖7 cerv. <span class="hint-sep">·</span> 🕛12 dors. <span class="hint-sep">·</span> 🕔5 lum. <span class="hint-sep">·</span> ⛪ sacro <span class="hint-sep">·</span> 🐾 coxis</div>
<div class="hint-row">🚫↔️ cerv. <span class="hint-sep">·</span> 🚫⬆️ dors. <span class="hint-sep">·</span> 🚫🔄 lum.</div>
</div>`,
    hintText:
      "Vértebras 🏛️: 5 regiones · cervicales 7, dorsales 12, lumbares 5, sacro (5 fundidas), coxis (3–5 fundidas) · movimiento limitado por zona: cervical → lateralización · dorsal → extensión · lumbar → rotación",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row">C1 🌍 <span class="hint-sep">·</span> 🚫🧱</div>
<div class="hint-row">C2 🦷 <span class="hint-sep">odontoides</span></div>
<div class="hint-row">🔱 espinas <span class="hint-sep">·</span> 🪝 unciformes <span class="hint-sep">→</span> 🚫↔️</div>
</div>`,
    hintText:
      "Atlas (C1): sostiene el mundo, sin cuerpo vertebral · Axis (C2): apófisis odontoides (colmillo) · espinosas bífidas facilitan extensión · unciformes frenan la lateralización",
  },
  {
    id: "a11",
    section: "columna",
    title: "Región dorsal.",
    answerHtml: `<p>Compuesta por 12 vértebras.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🕛 <span class="hint-sep">→</span> 1️⃣2️⃣ <span class="hint-sep">vértebras dorsales</span></div>
<div class="hint-row">🚫⬆️ <span class="hint-sep">extensión limitada</span></div>
</div>`,
    hintText:
      "12 vértebras · mnemotecnia del reloj: a las 12 (hora de comer) · región dorsal = torácica, unida a las costillas",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row">C1–C7 <span class="hint-sep">·</span> D1–D12 / T1–T12 <span class="hint-sep">·</span> L1–L5 <span class="hint-sep">·</span> S1</div>
</div>`,
    hintText:
      "Inicial del tramo + número: C cervical 1–7 · D o T dorsal/torácica 1–12 · L lumbar 1–5 · S sacro (1 pieza)",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row"><span class="hint-lbl">6 total</span> 3️⃣ continuos <span class="hint-sep">+</span> 3️⃣ discontinuos</div>
<div class="hint-row">🚆⬇️ ant. <span class="hint-sep">·</span> 🚆⬆️ post. <span class="hint-sep">·</span> 🚆🔝 supraespinoso</div>
<div class="hint-row">🔗 interespinoso <span class="hint-sep">·</span> 🔗 intertransverso <span class="hint-sep">·</span> 💛 amarillo</div>
</div>`,
    hintText:
      "Seis ligamentos en dos grupos · 3 continuos occipital→sacro: común anterior, común posterior, supraespinoso · 3 entre vértebras vecinas: interespinoso, intertransverso, amarillo (el del color sol)",
  },
  {
    id: "a14",
    section: "pelvis",
    title: "¿Quién forma la cintura pélvica?",
    answerHtml: `<p>2 huesos ilíacos, el coxis y el sacro.</p>
<p>Dos ilíacos, sacro y coxis.</p>
<p>Es la misma respuesta: la cintura pélvica está compuesta por 2 huesos ilíacos, el coxis y el sacro.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🐴🐴 <span class="hint-sep">ilíacos</span> <span class="hint-sep">+</span> ⛪ <span class="hint-sep">sacro</span> <span class="hint-sep">+</span> 🐾 <span class="hint-sep">coxis</span></div>
</div>`,
    hintText: "Ilíaco 🐴 (dos) + Sacro ⛪ + coxis (cola) · la cintura pélvica",
  },
  {
    id: "a15",
    section: "pelvis",
    title: "El hueso ilíaco y las espinas, ¿qué espinas hay, por ejemplo?",
    answerHtml: `<p>Hueso plano, fusión de ilion, isquion y pubis. Partes palpables: crestas ilíacas; EIAS, EIAI, EIPS y EIPI; espina púbica; tuberosidad isquiática; cotilo o acetábulo; agujero obturador.</p>
<p>Las espinas son EIAS (espina ilíaca anterosuperior), EIAI (anteroinferior), EIPS (posterosuperior) y EIPI (posteroinferior), más la espina púbica.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🐴 <span class="hint-sep">ilion + isquion + pubis</span></div>
<div class="hint-row">🌵 EIAS <span class="hint-sep">·</span> 🌵 EIAI <span class="hint-sep">·</span> 🌵 EIPS <span class="hint-sep">·</span> 🌵 EIPI</div>
<div class="hint-row">🍆 espina púbica <span class="hint-sep">·</span> 🪑 isquion <span class="hint-sep">·</span> 🫙 cotilo</div>
</div>`,
    hintText:
      "Ilíaco 🐴: fusión de ilion, isquion y pubis · cuatro espinas ilíacas (EIAS, EIAI, EIPS, EIPI) · espina púbica · palpa crestas, tuberosidad isquiática y acetábulo",
  },
  {
    id: "a16",
    section: "pelvis",
    title: "El hueso sacro.",
    answerHtml: `<p>Hueso triangular, fusión de 5 vértebras. Partes palpables: agujeros sacros anteriores y posteriores, cresta sacra, platillo sacro, promontorio, alerones, carillas auriculares sacras y hiato sacro.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">⛪ <span class="hint-sep">5 vértebras fundidas</span> <span class="hint-sep">·</span> 🔺</div>
<div class="hint-row">🕳️ agujeros <span class="hint-sep">·</span> ⛰️ cresta <span class="hint-sep">·</span> 🍽️ platillo <span class="hint-sep">·</span> 🦅 alas</div>
</div>`,
    hintText:
      "Sacro ⛪: hueso triangular, 5 vértebras fusionadas · promontorio, carillas auriculares, agujeros sacros, cresta, platillo, alerones, hiato",
  },
  {
    id: "a17",
    section: "torax",
    title: "¿Quién forma la caja torácica?",
    answerHtml: `<p>24 costillas, el esternón y 12 vértebras dorsales.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🍖×12 <span class="hint-sep">costillas</span> <span class="hint-sep">+</span> ⭐ <span class="hint-sep">esternón</span> <span class="hint-sep">+</span> 🕛🏛️ <span class="hint-sep">12 dorsales</span></div>
</div>`,
    hintText:
      "24 costillas (12 pares) + Esternón ⭐ + 12 vértebras dorsales · la jaula torácica",
  },
  {
    id: "a18",
    section: "torax",
    title: "¿Cuántas costillas verdaderas y falsas? ¿Por qué son verdaderas? ¿O por qué son falsas?",
    answerHtml: `<p><strong>Verdaderas: 7 pares. Falsas: 3 pares. Flotantes: 2 pares.</strong></p>
<ul><li><strong>7 pares de costillas verdaderas:</strong> cada una se une directamente al esternón mediante su propio cartílago costal.</li><li><strong>3 pares de costillas falsas:</strong> se unen indirectamente al esternón a través del cartílago costal de la 7.ª costilla (cartílago común).</li><li><strong>2 pares de costillas flotantes:</strong> no se unen al esternón (su extremo anterior queda libre).</li></ul>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">✅7 → ⭐ <span class="hint-sep">cartílago propio</span></div>
<div class="hint-row">⚠️3 → 🤝7ª <span class="hint-sep">cartílago común</span></div>
<div class="hint-row">🎈2 <span class="hint-sep">flotantes · sin esternón</span></div>
</div>`,
    hintText:
      "Verdaderas 7: cada una con su cartílago al esternón · Falsas 3: van al cartílago común de la 7.ª · Flotantes 2: extremo anterior libre",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🍖 cabeza·cuello·tuberosidad·cuerpo <span class="hint-sep">·</span> ⛽🪣⬆️⬇️ <span class="hint-sep">·</span> 🪣↔️ asa</div>
<div class="hint-row">⭐ manubrio·cuerpo·xifoides <span class="hint-sep">·</span> 4️⃣ articulaciones 🔗</div>
</div>`,
    hintText:
      "Costillas 🍖: 4 partes · movimientos palanca de bomba y asa de cubo · Esternón ⭐: manubrio, cuerpo, xifoides · articulaciones costotransversa, costovertebral, costocondral, esternocondral",
  },
  {
    id: "a20",
    section: "escapular",
    title: "¿Quién forma la cintura escapular?",
    answerHtml: `<p>Así lo dice el manual: esternón, 2 clavículas y 2 omóplatos (escápulas).</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">⭐ <span class="hint-sep">esternón</span> <span class="hint-sep">+</span> 🌺🌺 <span class="hint-sep">clavículas</span> <span class="hint-sep">+</span> 🏃🏃 <span class="hint-sep">escápulas</span></div>
</div>`,
    hintText:
      "Esternón ⭐ + Clavícula 🌺 (par delante) + Escápula 🏃 (par detrás) · cintura escapular",
  },
  {
    id: "a21",
    section: "escapular",
    title: "¿Qué huesos forman la articulación del hombro?",
    answerHtml: `<p>La articulación escapulohumeral o glenohumeral es el hombro. La glenoide de la escápula articula con la cabeza del húmero.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🧑 <span class="hint-sep">hombro</span> <span class="hint-sep">·</span> 🏃 <span class="hint-sep">+</span> 💧</div>
<div class="hint-row">🔵 glenoide <span class="hint-sep">↔</span> ⚪ cabeza humeral</div>
</div>`,
    hintText: "Hombro 🧑 · 🏃 Escápula + 💧 Húmero (glenohumeral: cavidad glenoide + cabeza del húmero)",
  },
  {
    id: "a22",
    section: "escapular",
    title: "¿Qué huesos forman la articulación del codo?",
    answerHtml: `<p>Así lo dice el manual.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🦾 <span class="hint-sep">codo</span></div>
<div class="hint-row">💧 <span class="hint-sep">+</span> 📻 <span class="hint-sep">+</span> 🧊</div>
</div>`,
    hintText: "Codo 🦾 · 💧 Húmero + 📻 Radio (lado pulgar) + 🧊 Cúbito (lado meñique)",
  },
  {
    id: "a23",
    section: "escapular",
    title: "¿Qué huesos forman la articulación de la cadera?",
    answerHtml: `<p>Así lo dice el manual.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">💃 <span class="hint-sep">cadera</span> <span class="hint-sep">·</span> 🐴 <span class="hint-sep">+</span> 🙏🐱</div>
</div>`,
    hintText: "Cadera 💃 · Ilíaco 🐴 (cotilo) + Fémur 🙏🐱 (cabeza femoral)",
  },
  {
    id: "a24",
    section: "escapular",
    title: "¿Qué huesos forman la articulación de la rodilla?",
    answerHtml: `<p>Así lo dice el manual: el fémur, la tibia y la rótula.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🎡 <span class="hint-sep">rodilla</span></div>
<div class="hint-row">🙏🐱 <span class="hint-sep">+</span> 🍵 <span class="hint-sep">+</span> 🎡 <span class="hint-sep">·</span> 🚫🍐</div>
</div>`,
    hintText: "Rodilla 🎡 · Fémur 🙏🐱 + Tibia 🍵 agua tibia + rótula 🎡 (Peroné 🍐 NO forma la articulación)",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🎪 <span class="hint-sep">8 carpianos · 2 filas × 4</span></div>
<div class="hint-row">1️⃣ escaf·semil·pir·pisi <span class="hint-sep">·</span> 2️⃣ trap·trap·grande·gancho</div>
<div class="hint-row">♾️🎪 <span class="hint-sep">5 metacarp.</span> <span class="hint-sep">·</span> ⚔️ <span class="hint-sep">14 falanges (👍×2)</span></div>
</div>`,
    hintText:
      "Mano ✋ · 🎪 carpianos: 8 en dos filas de 4 · ♾️🎪 5 metacarpianos (palma) · ⚔️ 14 falanges (pulgar 2 + sesamoides)",
  },
  {
    id: "a26",
    section: "mano-pie",
    title: "¿Quién forma los huesos de la mano? ¿Qué forma los carpianos?",
    answerHtml: `<p>Los huesos de la mano son 8 carpianos, 5 metacarpianos y 14 falanges. Los carpianos se reparten en las dos filas de arriba.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">✋ <span class="hint-sep">mano</span></div>
<div class="hint-row">🎪8 <span class="hint-sep">+</span> ♾️🎪5 <span class="hint-sep">+</span> ⚔️14</div>
</div>`,
    hintText:
      "Mano ✋ = 🎪 8 carpianos (dos filas) + ♾️🎪 5 metacarpianos + ⚔️ 14 falanges",
  },
  {
    id: "a27",
    section: "mano-pie",
    title: "Los movimientos de la mano.",
    answerHtml: `<p>Flexión y extensión. Abducción (inclinación radial) y aducción (inclinación cubital).</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">✋ ↕️ <span class="hint-sep">flexión · extensión</span></div>
<div class="hint-row">📻 ↔️ <span class="hint-sep">abd. radial</span> <span class="hint-sep">·</span> 🧊 ↔️ <span class="hint-sep">aducc. cubital</span></div>
<div class="hint-row">🪆 <span class="hint-sep">muñeca</span></div>
</div>`,
    hintText:
      "Muñeca 🪆 · flexión/extensión arriba/abajo · abducción hacia 📻 Radio · aducción hacia 🧊 Cúbito",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🔙 ⬜💀 <span class="hint-sep">·</span> 🍑👄</div>
<div class="hint-row">↔️ 🪣 <span class="hint-sep">·</span> 🧑‍🚀 <span class="hint-sep">·</span> 🍰×3</div>
<div class="hint-row">➡️ ♾️🦶5 <span class="hint-sep">·</span> ⚔️14</div>
</div>`,
    hintText:
      "Pie 🦶 · retropié: ⬜💀 calcáneo `cal+cráneo` · 🍑👄 astrágalo `ass+trágalo` · mediopié: 🪣 cuboides · 🧑‍🚀 escafoides · 🍰 3 cuñas · antepié: ♾️🦶 5 metatarsianos · ⚔️ 14 falanges",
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
    hintIcon: `<div class="hint-rows">
<div class="hint-row">📥 ⬜💀🪣 <span class="hint-sep">4.º-5.º</span> <span class="hint-sep">recepción</span></div>
<div class="hint-row">📤 🍑👄🧑‍🚀🍰 <span class="hint-sep">1.º-3.º</span> <span class="hint-sep">propulsión</span></div>
<div class="hint-row">↕️ dorsal/plantar <span class="hint-sep">·</span> 🔄 sup/pron <span class="hint-sep">·</span> 🛝 inv/evers</div>
</div>`,
    hintText:
      "Tobillo 🛝 / pisada · pie externo (recepción): calcáneo, cuboides, 4.º-5.º · pie interno (propulsión): astrágalo, escafoides, cuñas, 1.º-3.º · inversión = plantar+aducción+supinación · eversión = dorsal+abducción+pronación (compuestos de 3 movimientos)",
  },
];