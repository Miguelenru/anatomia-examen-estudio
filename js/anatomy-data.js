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
<div class="hint-row">🏹 <span class="hint-sep">→</span> ⬅️|➡️ <span class="hint-sep">·</span> 🏋️ + 💇‍♀️</div>
<div class="hint-row">🍈🍈 <span class="hint-sep">→</span> ⏪|⚰️ <span class="hint-sep">·</span> 🛸↔️🧲 <span class="hint-sep">·</span> TILDI</div>
<div class="hint-row">👠👁️🧂 <span class="hint-sep">→</span> ⬆️/⬇️ <span class="hint-sep">·</span> 😄 Elena RIE · TC RDI</div>
</div>`,
    hintText: `🏹 Flecha de perfil (⬅️|➡️): 🏋️ deporte en el suelo + 💇‍♀️ pelo largo en peluquería · 🍈🍈 Desnudo de frente (⏪ antes / ⚰️ post mortem): 🛸 aliens ↔️ 🧲 imán · TILDI · 👠👁️🧂 trans + ver + sal (⬆️/⬇️ corte por la cintura): 😄 Elena RIE · TC RDI`,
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
      "«Peri» = alrededor · piensa en la «piel» o funda fina que envuelve al hueso por fuera",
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
      "🤝 Punto de encuentro: hace falta al menos dos piezas del esqueleto para que exista ese nexo",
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
      "Piensa en encajar dos piezas de puzle: a más encaje/contacto, menos se mueve y más segura; a menos encaje, más libre pero más fácil hacerse daño",
  },
  {
    id: "a05",
    section: "planos",
    title: "Tipos de cartílago, y un ejemplo.",
    answerHtml: `<p>3 tipos: <strong>cartílago fibroso</strong>, <strong>rodetes</strong> y <strong>meniscos</strong>.</p>
<p>Ejemplos fáciles de recordar:</p>
<ul>
<li><strong>Meniscos:</strong> rodilla (el más fácil de recordar).</li>
<li><strong>Cartílago fibroso:</strong> discos intervertebrales (o sínfisis púbica).</li>
<li><strong>Rodetes:</strong> hombro o cadera.</li>
</ul>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">3️⃣ <span class="hint-sep">·</span> 🧵 <span class="hint-sep">·</span> 🤠🍵 <span class="hint-sep">·</span> 🌙</div>
</div>`,
    hintText:
      "3 tipos: 🧵 tejido duro de «fibra» (entre vértebras) · 🤠🍵 rodeo + té (hombro/cadera) · 🌙 MEdia luna (rodilla)",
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
      "Piensa en el aceite del motor + la comida dentro de la cavidad: 2 funciones (una mecánica para deslizar y otra para alimentar al cartílago)",
  },
  {
    id: "a07",
    section: "planos",
    title: "Definición y características del ligamento, y diferencia entre un ligamento y un tendón.",
    answerHtml: `<p>El ligamento es una banda fibrosa que une dos huesos vecinos. Características: inelásticos y ricos en receptores nerviosos sensitivos. Su lesión es el esguince.</p>
<p><strong>Diferencia:</strong> el ligamento une dos huesos vecinos entre sí y da estabilidad articular. El tendón une el músculo al hueso y, por la contracción del músculo, da movilidad a la articulación.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🦴🔗🦴 <span class="hint-sep">·</span> 🧱🚫 <span class="hint-sep">·</span> ⚡️👂 <span class="hint-sep">·</span> 🩹</div>
<div class="hint-row">💪🔗🦴 <span class="hint-sep">·</span> 🏋️↔️</div>
</div>`,
    hintText:
      "«Ligar» = atar hueso con hueso (cinta rígida que no estira, llena de sensores; si se tuerce → lesión típica de tobillo) · el otro une motor (músculo) con palanca (hueso) para dar movimiento",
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
<div class="hint-row">2️⃣ <span class="hint-sep">→</span> 🧍 <span class="hint-sep">+</span> 🏹🍑</div>
<div class="hint-row">2×💨🍑 <span class="hint-sep">·</span> 2×🎨 <span class="hint-sep">·</span> 2×👠👁️🧂 <span class="hint-sep">·</span> 2×👅💣 <span class="hint-sep">·</span> 1×🌵</div>
<div class="hint-row">🗣️👧 <span class="hint-sep">·</span> ⚓ <span class="hint-sep">·</span> ⬆️≠⬇️</div>
</div>`,
    hintText:
      "2 bloques: 🧍 figura delantera + 🏹🍑 flecha atrás · 5 piezas (2·2·2·2·1): 2× 💨🍑 pedo + culo · 2× 🎨 arte · 2× 👠👁️🧂 trans + ver + sal · 2× 👅💣 lame + mina · 1× 🌵 pincho · Tipo especial: 🗣️👧 charla + Nela (⚓ ancla entre zonas, ⬆️≠⬇️)",
  },
  {
    id: "a09",
    section: "columna",
    title: "Columna vertebral: regiones, vértebras y movimientos.",
    answerHtml: `<p>5 regiones y 26 articulaciones.</p>
<table>
<thead><tr><th>Región</th><th>Vértebras</th><th>Movimiento</th></tr></thead>
<tbody>
<tr><td>Cervical</td><td>7</td><td>Lateralización</td></tr>
<tr><td>Dorsal</td><td>12</td><td>Extensión</td></tr>
<tr><td>Lumbar</td><td>5</td><td>Rotación</td></tr>
<tr><td>Sacro</td><td>1 pieza, fusión de 5</td><td>—</td></tr>
<tr><td>Coxis</td><td>1 pieza, fusión de 3 a 5</td><td>—</td></tr>
</tbody>
</table>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🥣 <span class="hint-sep">7</span> <span class="hint-sep">·</span> 👕 <span class="hint-sep">12</span> <span class="hint-sep">·</span> 🛏️ <span class="hint-sep">5</span> <span class="hint-sep">·</span> +2 fusionadas <span class="hint-sep">·</span> 👩 <span class="hint-sep">LERA</span></div>
</div>`,
    hintText:
      "5 tramos (horas de comer: 7 · 12 · 5 + 2 piezas fusionadas al final) · 26 uniones · Tramos móviles: 🥣 servir caldo (7) · 👕 número de camiseta (12) · 🛏️ tumbar (5) · Movimientos en orden: 👩 LERA",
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
<div class="hint-row">6️⃣ <span class="hint-sep">=</span> 3️⃣ <span class="hint-sep">+</span> 3️⃣</div>
<div class="hint-row">🚆⬇️ <span class="hint-sep">·</span> 🚆⬆️ <span class="hint-sep">·</span> 🚆🔝</div>
<div class="hint-row">🔗 <span class="hint-sep">·</span> 🔗 <span class="hint-sep">·</span> 💛</div>
</div>`,
    hintText:
      "6 en total = 2 equipos de 3: 3 largos «de cabeza a cola» (por delante, por detrás y por las crestas) + 3 cortos «de escalón en escalón» (entre crestas, entre alas y el del color del sol 💛)",
  },
  {
    id: "a14",
    section: "pelvis",
    title: "¿Quién forma la cintura pélvica?",
    answerHtml: `<p>2 huesos ilíacos, sacro y coxis.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🐴🐴 <span class="hint-sep">+</span> ⛪ <span class="hint-sep">+</span> 🐾</div>
</div>`,
    hintText: "La cuenca que une tronco y piernas: dos alas laterales + el bloque fijo detrás + la punta de cola ósea",
  },
  {
    id: "a15",
    section: "pelvis",
    title: "El hueso ilíaco y las espinas, ¿qué espinas hay, por ejemplo?",
    answerHtml: `<p>Hueso plano, fusión de ilion, isquion y pubis. Partes palpables: crestas ilíacas; EIAS, EIAI, EIPS y EIPI; espina púbica; tuberosidad isquiática; cotilo o acetábulo; agujero obturador.</p>
<p>Las espinas son EIAS (espina ilíaca anterosuperior), EIAI (anteroinferior), EIPS (posterosuperior) y EIPI (posteroinferior), más la espina púbica.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🐴 <span class="hint-sep">3→1</span></div>
<div class="hint-row">🌵↗️ <span class="hint-sep">·</span> 🌵↘️ <span class="hint-sep">·</span> 🌵↖️ <span class="hint-sep">·</span> 🌵↙️</div>
<div class="hint-row">🍆 <span class="hint-sep">·</span> 🪑 <span class="hint-sep">·</span> 🫙</div>
</div>`,
    hintText:
      "Hueso plano = tres piezas fundidas · 4 picos en el borde del ala (2 delante arriba/abajo, 2 detrás arriba/abajo) + proyección anterior + donde te sientas + la copa de la cadera",
  },
  {
    id: "a17",
    section: "torax",
    title: "¿Quién forma la caja torácica?",
    answerHtml: `<p>24 costillas, el esternón y 12 vértebras dorsales.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🍖×24 <span class="hint-sep">+</span> ⭐ <span class="hint-sep">+</span> 🕛🏛️</div>
</div>`,
    hintText:
      "Jaula del tórax: 12 pares de arcos laterales + la espina central del pecho + 12 piezas de la zona media de la espalda",
  },
  {
    id: "a18",
    section: "torax",
    title: "¿Cuántas costillas verdaderas y falsas? ¿Por qué son verdaderas? ¿O por qué son falsas?",
    answerHtml: `<p><strong>Verdaderas: 7 pares. Falsas: 3 pares. Flotantes: 2 pares.</strong></p>
<ul><li><strong>7 pares de costillas verdaderas:</strong> cada una se une directamente al esternón mediante su propio cartílago costal.</li><li><strong>3 pares de costillas falsas:</strong> se unen indirectamente al esternón a través del cartílago costal de la 7.ª costilla (cartílago común).</li><li><strong>2 pares de costillas flotantes:</strong> no se unen al esternón (su extremo anterior queda libre).</li></ul>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">✅7 <span class="hint-sep">→</span> ⭐</div>
<div class="hint-row">⚠️3 <span class="hint-sep">→</span> 🤝7ª</div>
<div class="hint-row">🎈2</div>
</div>`,
    hintText:
      "7 van solas al centro cada una con su propio puente blando · 3 cuelgan del séptimo en común · 2 quedan sueltas por delante sin anclar al centro",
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
<p>Las 4 articulaciones:</p>
<ul>
<li>Costotransversa: costilla + apófisis transversa.</li>
<li>Costovertebral: costilla + cuerpo vertebral.</li>
<li>Costocondral: costilla + cartílago.</li>
<li>Esternocondral: esternón + cartílago.</li>
</ul>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🍖 🔝·📏·⛰️·📐 <span class="hint-sep">·</span> ⛽🪣 <span class="hint-sep">·</span> 🪣↔️</div>
<div class="hint-row">⭐ 3️⃣ <span class="hint-sep">·</span> 4️⃣🔗</div>
</div>`,
    hintText:
      "Arcos laterales: punta, cuello, bulto y tronco · respiran como bomba y como asa de cubo · espina central del pecho en 3 trozos · 4 enlaces (con la transversa, el cuerpo vertebral, el cartílago blando y el pecho)",
  },
  {
    id: "a20",
    section: "escapular",
    title: "¿Quién forma la cintura escapular?",
    answerHtml: `<p>Esternón, 2 clavículas y 2 omóplatos (escápulas).</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">⭐ <span class="hint-sep">+</span> 🌺🌺 <span class="hint-sep">+</span> 🏃🏃</div>
</div>`,
    hintText:
      "Cintura del hombro: centro del pecho + dos barras horizontales delante + dos alas planas detrás",
  },
  {
    id: "a21",
    section: "escapular",
    title: "¿Qué huesos forman la articulación del hombro?",
    answerHtml: `<p>La articulación escapulohumeral o glenohumeral es el hombro. La glenoide de la escápula articula con la cabeza del húmero.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🧑 <span class="hint-sep">·</span> 🏃 <span class="hint-sep">+</span> 💧</div>
<div class="hint-row">🔵 <span class="hint-sep">↔</span> ⚪</div>
</div>`,
    hintText: "La cavidad poco honda de la espalda encaja con la bola redonda del hueso del brazo",
  },
  {
    id: "a22",
    section: "escapular",
    title: "¿Qué huesos forman la articulación del codo?",
    answerHtml: `<p>Húmero, cúbito y radio.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🦾</div>
<div class="hint-row">💧 <span class="hint-sep">+</span> 📻 <span class="hint-sep">+</span> 🧊</div>
</div>`,
    hintText: "Tres piezas en la bisagra: el largo del brazo arriba · el del lado del pulgar 📻 · el del meñique 🧊",
  },
  {
    id: "a23",
    section: "escapular",
    title: "¿Qué huesos forman la articulación de la cadera?",
    answerHtml: `<p>Ilíaco y fémur.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">💃 <span class="hint-sep">·</span> 🐴 <span class="hint-sep">+</span> 🙏🐱</div>
</div>`,
    hintText: "La copa de la pelvis 🐴 + el muslo largo con cabeza esférica 🙏🐱",
  },
  {
    id: "a24",
    section: "escapular",
    title: "¿Qué huesos forman la articulación de la rodilla?",
    answerHtml: `<p>Fémur, tibia y rótula.</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">🎡</div>
<div class="hint-row">🙏🐱 <span class="hint-sep">+</span> 🍵 <span class="hint-sep">+</span> 🎡 <span class="hint-sep">·</span> 🚫🍐</div>
</div>`,
    hintText: "Tres piezas: muslo + caña interna (agua té) + chapita delantera · el del borde externo 🍐 no entra en la cuenta",
  },
  {
    id: "a25",
    section: "mano-pie",
    title: "Los huesos de la mano. Menciona la fila del carpo.",
    answerHtml: `<p>Los huesos de la mano son <strong>8 carpianos</strong>, <strong>5 metacarpianos</strong> y <strong>14 falanges</strong>. Los carpianos se organizan en dos filas del carpo:</p>
<ul>
<li>8 huesos carpianos.</li>
<li>1.ª fila antebraquial: escafoides, semilunar, piramidal y pisiforme.</li>
<li>2.ª fila metacarpiana: trapecio, trapezoide, hueso grande y hueso ganchoso.</li>
<li>5 metacarpianos, que forman la palma.</li>
<li>14 falanges. Todos los dedos tienen 3, salvo el pulgar, que tiene 2 y tiene 2 huesos sesamoideos.</li>
</ul>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">8+5+14</div>
<div class="hint-row">1️⃣ 🧑‍🚀🌙🔺🟢 <span class="hint-sep">·</span> 2️⃣ 🎪🗿🪝</div>
<div class="hint-row">♾️🎪5 <span class="hint-sep">·</span> ⚔️14</div>
</div>`,
    hintText:
      "3 bloques (8 + 5 + 14) · Muñeca en 2 filas de 4: 1.ª fila (🧑‍🚀 escafandra, 🌙 media luna, 🔺 pirámide, 🟢 guisante) · 2.ª fila (🎪 trapecio doble, 🗿 gigante, 🪝 garfio) · palma (5) · dedos (3 por dedo salvo el pulgar: 2 + 2 huesecillos sésamo)",
  },
  {
    id: "a27",
    section: "mano-pie",
    title: "Los movimientos de la mano.",
    answerHtml: `<p>Flexión y extensión. Abducción (inclinación radial) y aducción (inclinación cubital).</p>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">✋ ↕️</div>
<div class="hint-row">📻 ↔️ <span class="hint-sep">·</span> 🧊 ↔️</div>
<div class="hint-row">🪆</div>
</div>`,
    hintText:
      "Muñeca 🪆: doblar/estirar arriba-abajo · alejarte hacia el pulgar 📻 vs hacia el meñique 🧊",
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
      "3 zonas · Atrás (2): ⬜💀 cal + cráneo · 🍑👄 ass + trágalo · Medio (5): 🪣 cubo · 🧑‍🚀 escafandra · 🍰 3 trozos de tarta · Delante: ♾️🦶 5 del puente · ⚔️ 14 de los dedos",
  },
  {
    id: "a29",
    section: "mano-pie",
    title: "La pisada y los movimientos del pie: ¿quién hace la inversión y la eversión?",
    answerHtml: `<p><strong>Pisada:</strong></p>
<ul>
<li>Pie externo o de recepción: calcáneo, cuboides, 4.º y 5.º dedo.</li>
<li>Pie interno o de propulsión: astrágalo, escafoides, 3 cuñas y 1.º, 2.º y 3.º dedo.</li>
</ul>
<p><strong>Movimientos:</strong> flexión dorsal y flexión plantar; supinación y pronación; abducción y aducción.</p>
<p><strong>Movimientos compuestos:</strong></p>
<ul>
<li>Inversión: flexión plantar, aducción y supinación.</li>
<li>Eversión: flexión dorsal, abducción y pronación.</li>
</ul>`,
    hintIcon: `<div class="hint-rows">
<div class="hint-row">📥 ⬜💀🪣 <span class="hint-sep">·</span> 4–5</div>
<div class="hint-row">📤 🍑👄🧑‍🚀🍰 <span class="hint-sep">·</span> 1–3</div>
<div class="hint-row">↕️ <span class="hint-sep">·</span> 🔄 <span class="hint-sep">·</span> 🛝</div>
</div>`,
    hintText:
      "Al pisar: lado externo recibe el impacto (talón+cubo+dedos 4-5) · lado interno empuja (tobillo del pie+navicular+cuñas+1-3) · torcer medial = hundir planta+acercar+palma abajo · torcer lateral = levantar empeine+abrir+palma arriba (3 movimientos cada compuesto)",
  },
];