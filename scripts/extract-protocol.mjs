import fs from "fs";
import path from "path";

const DEFAULT_SRC = "/cursor/stores/bot/protocolo_espalda_unificado.html";
const SRC = process.argv[2] || DEFAULT_SRC;
const OUT = path.join(path.dirname(new URL(import.meta.url).pathname), "../js/protocol-data.js");

const html = fs.readFileSync(SRC, "utf8");
const articles = [...html.matchAll(/<article class="card" id="(f\d+)">([\s\S]*?)<\/article>/g)];

const SCHEME_COLORS = { SP: "#1f5fbf", EC: "#1e7a34", C: "#b5179e" };
const SCHEME_SYMBOLS = { SP: "↑↓", EC: "🔄", C: "🔁" };

function strip(s) {
  return s.replace(/\s+/g, " ").trim();
}

function decodeEntities(s) {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"');
}

/** Visual + phonetic hints: zone, route, posture — never the maneuver title. */
function buildProtocolHints({ title, scheme, sideClass, sideText, bodyHtml }) {
  const t = title.toLowerCase();
  const parts = [];

  if (/glútea|glutea/.test(t)) parts.push("🍑");
  else if (/trapecio|cresta ilíaca/.test(t)) parts.push("⛰️");
  else if (/cuello/.test(t)) parts.push("🦒");
  else if (/extremidades|miembros|movilización|sacudida|rodamiento/.test(t)) parts.push("💪");
  else parts.push("🏔️");

  if (/cruzad/.test(t)) parts.push("✖️");
  if (/plana/.test(t)) parts.push("✋");
  if (/tenar|hipotenar/.test(t)) parts.push("🤲");
  if (/digital|digitopalmar|faláng|pulpo|nudillo/.test(t)) parts.push("🖐️");
  if (/amasamiento/.test(t)) parts.push("🤏");
  if (/percusión|piano/.test(t)) parts.push("👋");
  if (/vaciado|venas/.test(t)) parts.push("🩸➡️");
  if (/roce|fricción/.test(t)) parts.push("🔥");
  if (/vibración|campaneo|circunducción|surcos|peinado/.test(t)) parts.push("〰️");
  if (/rodillo|rodamiento/.test(t)) parts.push("🛞");

  let clueBits = [];

  if (scheme === "SP") {
    parts.push(`<span class="scheme-badge scheme-${scheme}" style="background:${SCHEME_COLORS.SP}">SP</span>`);
    parts.push(`<span class="hint-sym">${SCHEME_SYMBOLS.SP}</span>`);
    clueBits.push("Ruta SP: solo paravertebrales — subo y bajo por el centro.");
  } else if (scheme === "EC") {
    parts.push(`<span class="scheme-badge scheme-${scheme}" style="background:${SCHEME_COLORS.EC}">EC</span>`);
    parts.push(`<span class="hint-sym">${SCHEME_SYMBOLS.EC}</span>`);
    clueBits.push(
      "Ruta EC: centro → un costado → cuello (¿cambias?) → otro costado → vuelves al centro."
    );
  } else if (scheme === "C") {
    parts.push(`<span class="scheme-badge scheme-${scheme}" style="background:${SCHEME_COLORS.C}">C</span>`);
    parts.push(`<span class="hint-sym">${SCHEME_SYMBOLS.C}</span>`);
    clueBits.push("Ruta C: subes por un costado, bajas por el contrario y regresas al revés.");
  } else {
    parts.push("🖐️");
    clueBits.push("Bloque final: articulaciones y miembros (sin esquema SP/EC/C).");
  }

  const hasSideChange =
    sideClass === "yes" || (/cambio de lado/i.test(sideText) && !/sin cambio/i.test(sideText));
  if (hasSideChange) {
    parts.push('<span class="hint-sym">⟲</span>');
    clueBits.push("Hay cambio de lado en esta ficha.");
  } else if (/sin cambio/i.test(sideText)) {
    clueBits.push("Sin cambio de lado.");
  }

  if (/glútea|glutea/.test(t)) clueBits.push("Zona: glúteo.");
  else if (/trapecio|cresta ilíaca/.test(t)) clueBits.push("Zona: trapecios y/o crestas ilíacas.");
  else if (/paravertebral/.test(t)) clueBits.push("Zona: columnas paravertebrales.");
  else if (/lumbares/.test(bodyHtml)) clueBits.push("Incluye trabajo en lumbares.");

  if (/cruzad/.test(t)) clueBits.push("Postura: brazos en X (cruzados).");
  else if (/paralel/.test(bodyHtml) || /paralelos/.test(bodyHtml))
    clueBits.push("También brazos paralelos a la columna.");

  if (/decúbito|prono/.test(bodyHtml)) clueBits.push("Cliente en decúbito prono.");

  return {
    hintIcon: parts.join(" "),
    hintClue: strip(clueBits.join(" ")),
  };
}

const cards = articles.map(([, id, inner], order) => {
  const numM = inner.match(/<span class="num">(\d+)<\/span>/);
  const fichaM = inner.match(/<span class="fi">([^<]+)<\/span>/);
  const titleM = inner.match(/<h2>([^<]+)<\/h2>/);
  const schemeM = inner.match(/<span class="bd"[^>]*>(SP|EC|C)<\/span>/);
  const sideM = inner.match(/<div class="side ([^"]+)">([\s\S]*?)<\/div>/);

  let bodyHtml = "";
  const bodyStart = inner.indexOf('<div class="body">');
  if (bodyStart >= 0) {
    bodyHtml = inner.slice(bodyStart);
    if (!bodyHtml.endsWith("</div>")) {
      const last = bodyHtml.lastIndexOf("</div>");
      bodyHtml = bodyHtml.slice(0, last + 6);
    }
  }

  const sideHtml = sideM ? sideM[2] : "";
  const sideClass = sideM ? sideM[1] : "no";
  const sideText = strip(sideHtml.replace(/<[^>]+>/g, " "));
  const scheme = schemeM ? schemeM[1] : null;
  const title = titleM ? decodeEntities(strip(titleM[1])) : id;

  const { hintIcon, hintClue } = buildProtocolHints({
    title,
    scheme,
    sideClass,
    sideText,
    bodyHtml,
  });

  return {
    id,
    order,
    protocolNum: numM ? parseInt(numM[1], 10) : order + 1,
    ficha: fichaM ? strip(fichaM[1]) : null,
    title,
    scheme,
    schemeColor: scheme ? SCHEME_COLORS[scheme] : null,
    sideClass,
    sideHtml: sideHtml.trim(),
    bodyHtml: bodyHtml.trim(),
    hintIcon,
    hintClue,
  };
});

const outJs = `/* Generado desde ${path.basename(SRC)} — no editar a mano */
export const PROTOCOL_CARDS = ${JSON.stringify(cards, null, 2)};
`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, outJs);
console.log(`Wrote ${cards.length} cards to ${OUT}`);