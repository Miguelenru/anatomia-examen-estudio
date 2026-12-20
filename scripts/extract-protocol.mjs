import fs from "fs";
import path from "path";
import { buildProtocolMnemonic } from "./protocol-mnemonics-data.mjs";

const DEFAULT_SRC = "/cursor/stores/bot/protocolo_espalda_unificado.html";
const SRC = process.argv[2] || DEFAULT_SRC;
const OUT = path.join(path.dirname(new URL(import.meta.url).pathname), "../js/protocol-data.js");

const html = fs.readFileSync(SRC, "utf8");
const articles = [...html.matchAll(/<article class="card" id="(f\d+)">([\s\S]*?)<\/article>/g)];

const SCHEME_COLORS = { SP: "#1f5fbf", EC: "#1e7a34", C: "#b5179e" };
const SCHEME_SYMBOLS = { SP: "↑↓ centro", EC: "🔄 costados", C: "🔁 en U" };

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

/** Step 1: structured icons (posture + route). Step 2: buildProtocolMnemonic */
function buildProtocolHints({ title, scheme, sideClass, sideText, bodyHtml }) {
  const t = title.toLowerCase();
  const posture = [];
  let zone = null;

  if (/glútea|glutea/.test(t)) {
    posture.push("🍑");
    zone = "glutea";
  } else if (/trapecio|cresta ilíaca/.test(t)) {
    posture.push("⛰️");
    zone = "trapecios";
  } else if (/cuello/.test(t)) {
    posture.push("🦒");
  } else if (/extremidades|miembros|movilización|sacudida|rodamiento/.test(t)) {
    posture.push("💪");
  } else {
    posture.push("🏔️");
    zone = "paravertebral";
  }

  if (/cruzad/.test(t)) posture.push("✖️");
  if (/plana/.test(t)) posture.push("✋");
  if (/tenar|hipotenar/.test(t)) posture.push("🤲");
  if (/digital|digitopalmar|faláng|pulpo|nudillo/.test(t)) posture.push("🖐️");
  if (/amasamiento/.test(t)) posture.push("🤏");
  if (/percusión|piano/.test(t)) posture.push("👋");
  if (/vaciado|venas/.test(t)) posture.push("🩸➡️");
  if (/roce|fricción/.test(t)) posture.push("🔥");
  if (/vibración|campaneo|circunducción|surcos|peinado/.test(t)) posture.push("〰️");
  if (/rodillo|rodamiento/.test(t)) posture.push("🛞");

  const route = [];
  if (scheme === "SP") {
    route.push(`<span class="scheme-badge scheme-${scheme}" style="background:${SCHEME_COLORS.SP}">SP</span>`);
    route.push(`<span class="hint-sym">${SCHEME_SYMBOLS.SP}</span>`);
  } else if (scheme === "EC") {
    route.push(`<span class="scheme-badge scheme-${scheme}" style="background:${SCHEME_COLORS.EC}">EC</span>`);
    route.push(`<span class="hint-sym">${SCHEME_SYMBOLS.EC}</span>`);
  } else if (scheme === "C") {
    route.push(`<span class="scheme-badge scheme-${scheme}" style="background:${SCHEME_COLORS.C}">C</span>`);
    route.push(`<span class="hint-sym">${SCHEME_SYMBOLS.C}</span>`);
  } else {
    route.push("🖐️");
  }

  const hasSideChange =
    sideClass === "yes" || (/cambio de lado/i.test(sideText) && !/sin cambio/i.test(sideText));
  if (hasSideChange) {
    route.push('<span class="hint-sym" title="cambio de lado">↔️🔄</span>');
  }

  const hintIcon = `<div class="hint-rows">
<div class="hint-row"><span class="hint-lbl">Manos</span> ${posture.join(" ")}</div>
<div class="hint-row"><span class="hint-lbl">Ruta</span> ${route.join(" ")}</div>
</div>`;

  const hintClue = buildProtocolMnemonic({
    scheme,
    hasSideChange,
    sinCambioExplicito: /sin cambio/i.test(sideText),
    zone,
    includesLumbares: /lumbares/.test(bodyHtml),
    armsCrossed: /cruzad/.test(t),
    armsParallel: /paralel/.test(bodyHtml) || /paralelos/.test(bodyHtml),
    prone: /decúbito|prono/.test(bodyHtml),
    title,
  });

  return { hintIcon, hintClue: strip(hintClue) };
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