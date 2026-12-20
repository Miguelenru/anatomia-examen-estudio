/**
 * Nemotécnicas en español para el protocolo de espalda (paso 2 de pistas).
 * Los iconos visuales se arman en extract-protocol.mjs.
 */

export function buildProtocolMnemonic({
  scheme,
  hasSideChange,
  sinCambioExplicito,
  zone,
  includesLumbares,
  armsCrossed,
  armsParallel,
  prone,
  title,
}) {
  const lines = [];
  const t = (title || "").toLowerCase();

  if (scheme === "SP") {
    lines.push(
      "Esquema SP (solo paravertebrales): manos sobre las columnas paravertebrales — subo y bajo por el centro de la espalda, sin rodear costados ni cuello."
    );
  } else if (scheme === "EC") {
    lines.push(
      "Esquema EC (completo): centro (paravertebrales) → un costado → paso por el cuello (o no) → el otro costado → vuelvo al centro."
    );
  } else if (scheme === "C") {
    lines.push(
      "Esquema C (circular): subo por un costado de la espalda, bajo por el contrario y repito al revés, como una vuelta en U."
    );
  } else {
    lines.push(
      "Bloque final (miembros y articulaciones): sin letras SP/EC/C; sigue la zona del cuerpo que nombra la ficha."
    );
  }

  if (hasSideChange) {
    lines.push("En esta ficha SÍ hay cambio de lado (cuello o brazos), según el recuadro de la ficha.");
  } else if (sinCambioExplicito) {
    lines.push("Sin cambio de lado: te mantienes al mismo lado del cliente.");
  }

  if (/glútea|glutea/.test(t) || zone === "glutea") {
    lines.push("Zona: glúteo (nalgas) — no confundir con la columna central.");
  } else if (zone === "trapecios") {
    lines.push("Zona: trapecios y/o crestas ilíacas (hombros y cintura de la cadera).");
  } else if (zone === "paravertebral") {
    lines.push("Zona: columnas paravertebrales a ambos lados de las apófisis espinosas.");
  } else if (/cuello/.test(t)) {
    lines.push("Zona: cuello (parte alta, con cuidado en el cambio de lado si aplica).");
  } else if (/extremidades|miembros|movilización|sacudida|rodamiento/.test(t)) {
    lines.push("Zona: extremidades / articulaciones (bloque de cierre del protocolo).");
  }

  if (includesLumbares) {
    lines.push("Incluye trabajo explícito en zona lumbar (parte baja de la espalda).");
  }

  if (armsCrossed) {
    lines.push("Postura de manos: brazos del cliente cruzados en X sobre la espalda.");
  } else if (armsParallel) {
    lines.push("Postura de manos: brazos del cliente paralelos a la columna (a lo largo del torso).");
  }

  if (/tenar|hipotenar/.test(t)) {
    lines.push("Contacto: eminencia tenar o hipotenar (montículos de la palma).");
  }
  if (/digital|digitopalmar|faláng|pulpo|nudillo/.test(t)) {
    lines.push("Contacto: dedos, nudillos o «pulpo» (varios dedos a la vez).");
  }
  if (/amasamiento/.test(t)) {
    lines.push("Maniobra: amasamiento (pellizco y desplazamiento del tejido).");
  }
  if (/percusión|piano/.test(t)) {
    lines.push("Maniobra: percusión tipo piano (golpeteo rítmico).");
  }
  if (/roce|fricción/.test(t)) {
    lines.push("Maniobra: roce o fricción (calor por frotamiento).");
  }
  if (/vibración|campaneo|circunducción|surcos|peinado/.test(t)) {
    lines.push("Maniobra: vibración, campaneo, circunducción o surcos/peinado (movimiento ondulante).");
  }
  if (/vaciado|venas/.test(t)) {
    lines.push("Maniobra: vaciado venoso (empuje del retorno venoso hacia el corazón).");
  }
  if (/rodillo|rodamiento/.test(t)) {
    lines.push("Maniobra: rodillo o rodamiento sobre el músculo.");
  }

  if (prone) {
    lines.push("Cliente en decúbito prono (boca abajo), como en todo el protocolo de espalda.");
  }

  return lines.join(" ");
}