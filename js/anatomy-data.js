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
    hintIcon: "↔️ · ↔️ · ↻",
    hintText: "«Sagitario se flexiona, de Frente se abre, en el Torniquete rota.» Sagital = perfil; frontal = cara; transversal = rodaja horizontal.",
  },
  {
    id: "a02",
    section: "planos",
    title: "¿Qué es el periostio?",
    answerHtml: `<p>Membrana que recubre el hueso a modo de piel.</p>`,
    hintIcon: "🦴🧴",
    hintText: "«2 E + 1 D + periostio» — la piel del hueso.",
  },
  {
    id: "a03",
    section: "planos",
    title: "Definición de qué es una articulación.",
    answerHtml: `<p>La unión de dos o más huesos.</p>`,
    hintIcon: "🔗🦴",
    hintText: "Dos o más huesos unidos.",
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
    hintIcon: "🧩",
    hintText: "«Más encaje, menos baile (y menos lesión)».",
  },
  {
    id: "a05",
    section: "planos",
    title: "Tipos de cartílago, y un ejemplo.",
    answerHtml: `<p>El manual dice: 3 tipos, cartílago fibroso, rodetes o meniscos. No da un ejemplo aparte de esos nombres.</p>`,
    hintIcon: "🛞",
    hintText: "«Fi-Ro-Me» (fibroso, rodetes/meniscos).",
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
    hintIcon: "💧🍽️",
    hintText: "«Lu y Nu» — lubrica y nutre.",
  },
  {
    id: "a07",
    section: "planos",
    title: "Definición y características del ligamento, y diferencia entre un ligamento y un tendón.",
    answerHtml: `<p>El ligamento es una banda fibrosa que une dos huesos vecinos. Características: inelásticos y ricos en receptores nerviosos sensitivos. Su lesión es el esguince.</p>
<p><strong>Diferencia:</strong> el ligamento une dos huesos vecinos entre sí y da estabilidad articular. El tendón une el músculo al hueso y, por la contracción del músculo, da movilidad a la articulación.</p>`,
    hintIcon: "🦴↔️🦴 · 💪→🦴",
    hintText: "«Ligamento: hueso-hueso (estabilidad). Tendón: músculo-hueso (movilidad).»",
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
    hintIcon: "2-2-2-2-1",
    hintText: "Arco posterior «2-2-2-2-1».",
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
    hintIcon: "7 · 12 · 5",
    hintText: "«Desayuno a las 7, comida a las 12, merienda a las 5.» Limitados: cérvix no se ladea, dorso no se estira, lumbar no rota.",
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
    hintIcon: "🗺️ · 🦷",
    hintText: "«El atlas no tiene cuerpo; el axis le clava el diente (odontoides).»",
  },
  {
    id: "a11",
    section: "columna",
    title: "Región dorsal.",
    answerHtml: `<p>Compuesta por 12 vértebras.</p>`,
    hintIcon: "12",
    hintText: "Doce vértebras dorsales.",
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
    hintIcon: "C · D/T · L · S",
    hintText: "C1–C7, D1–D12 (T1–T12), L1–L5, S1.",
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
    hintIcon: "APS · IIA",
    hintText: "Continuos «APS». Discontinuos «IIA».",
  },
  {
    id: "a14",
    section: "pelvis",
    title: "¿Quién forma la cintura pélvica?",
    answerHtml: `<p>2 huesos ilíacos, el coxis y el sacro.</p>
<p>Dos ilíacos, sacro y coxis.</p>
<p>Es la misma respuesta: la cintura pélvica está compuesta por 2 huesos ilíacos, el coxis y el sacro.</p>`,
    hintIcon: "🐴 ⛪",
    hintText: "2 ilíacos + sacro + coxis. «Ilion arriba, isquion al sentarte, pubis al frente.»",
  },
  {
    id: "a15",
    section: "pelvis",
    title: "El hueso ilíaco y las espinas, ¿qué espinas hay, por ejemplo?",
    answerHtml: `<p>Hueso plano, fusión de ilion, isquion y pubis. Partes palpables: crestas ilíacas; EIAS, EIAI, EIPS y EIPI; espina púbica; tuberosidad isquiática; cotilo o acetábulo; agujero obturador.</p>
<p>Las espinas son EIAS (espina ilíaca anterosuperior), EIAI (anteroinferior), EIPS (posterosuperior) y EIPI (posteroinferior), más la espina púbica.</p>`,
    hintIcon: "🐴 EA/EP",
    hintText: "Espinas: «EA de frente, EP detrás; S arriba, I abajo.»",
  },
  {
    id: "a16",
    section: "pelvis",
    title: "El hueso sacro.",
    answerHtml: `<p>Hueso triangular, fusión de 5 vértebras. Partes palpables: agujeros sacros anteriores y posteriores, cresta sacra, platillo sacro, promontorio, alerones, carillas auriculares sacras y hiato sacro.</p>`,
    hintIcon: "⛪",
    hintText: "Fusión de 5 vértebras — sagrado/sacrum.",
  },
  {
    id: "a17",
    section: "torax",
    title: "¿Quién forma la caja torácica?",
    answerHtml: `<p>24 costillas, el esternón y 12 vértebras dorsales.</p>`,
    hintIcon: "🍖 ⭐",
    hintText: "Costillas + esternón + 12 dorsales.",
  },
  {
    id: "a18",
    section: "torax",
    title: "¿Cuántas costillas verdaderas y falsas? ¿Por qué son verdaderas? ¿O por qué son falsas?",
    answerHtml: `<p><strong>Verdaderas: 7 pares. Falsas: 3 pares. Flotantes: 2 pares.</strong></p>`,
    hintIcon: "7-3-2",
    hintText: "«7-3-2»: 7 se unen al esternón, 3 a medias, 2 flotan.",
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
    hintIcon: "🍖 Ma-Cu-Xi",
    hintText: "Esternón «Ma-Cu-Xi». Las 4 articulaciones son solo referencia.",
  },
  {
    id: "a20",
    section: "escapular",
    title: "Cintura escapular: dos escápulas, dos clavículas y esternón.",
    answerHtml: `<p>Así lo dice el manual: esternón, 2 clavículas y 2 omóplatos (escápulas).</p>`,
    hintIcon: "🌺 🏃",
    hintText: "«Uno en el pecho y dos pares: clavículas y omóplatos.»",
  },
  {
    id: "a21",
    section: "escapular",
    title: "Articulación de los hombros: escápula y húmero.",
    answerHtml: `<p>La articulación escapulohumeral o glenohumeral es el hombro. La glenoide de la escápula articula con la cabeza del húmero.</p>`,
    hintIcon: "🧑🏃💧",
    hintText: "Escápula + húmero = hombro glenohumeral.",
  },
  {
    id: "a22",
    section: "escapular",
    title: "Articulación del codo: húmero, cúbito y radio.",
    answerHtml: `<p>Así lo dice el manual.</p>`,
    hintIcon: "💧 📻 🧊",
    hintText: "«El codo invita a los tres.» Radio = pulgar afuera; cúbito = meñique adentro.",
  },
  {
    id: "a23",
    section: "escapular",
    title: "Articulación de la cadera: ilíaco y fémur.",
    answerHtml: `<p>Así lo dice el manual.</p>`,
    hintIcon: "🐴 🙏🐱",
    hintText: "Ilíaco + fémur.",
  },
  {
    id: "a24",
    section: "escapular",
    title: "Articulación de la rodilla: fémur, rótula y tibia.",
    answerHtml: `<p>Así lo dice el manual: el fémur, la tibia y la rótula.</p>`,
    hintIcon: "🙏🐱 🎡 ☀️",
    hintText: "«La rodilla no invita al peroné.» Fémur, tibia, rótula.",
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
    hintIcon: "🎪 ♾️🎪 ⚔️",
    hintText: "«En Soledad Pido Pan; Trapecio y Trapezoide, Grande y Ganchoso.»",
  },
  {
    id: "a26",
    section: "mano-pie",
    title: "¿Quién forma los huesos de la mano? ¿Qué forma los carpianos?",
    answerHtml: `<p>Los huesos de la mano son 8 carpianos, 5 metacarpianos y 14 falanges. Los carpianos se reparten en las dos filas de arriba.</p>`,
    hintIcon: "🪆 8+5+14",
    hintText: "8 carpianos + 5 metacarpianos + 14 falanges.",
  },
  {
    id: "a27",
    section: "mano-pie",
    title: "Los movimientos de la mano.",
    answerHtml: `<p>Flexión y extensión. Abducción (inclinación radial) y aducción (inclinación cubital).</p>`,
    hintIcon: "📻 🧊",
    hintText: "Abd hacia el pulgar (radio); Add hacia el meñique (cúbito).",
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
    hintIcon: "🪣 🔮 · 🎲 🤿 · 🍰",
    hintText: "«Talón, puente, abanico.» «CAsA: CUenta ESo, tres CUñas.»",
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
    hintIcon: "🛝 ↔️",
    hintText: "Invertir = plantar + juntar + supinación. Evertir = dorsal + abrir + pronación. Por fuera recibes; por dentro empujas.",
  },
];