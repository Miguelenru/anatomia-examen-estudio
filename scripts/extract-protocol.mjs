import fs from "fs";
import path from "path";
import { PROTOCOL_MNEMONICS_BY_ID } from "./protocol-mnemonics-data.mjs";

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

function schemeRouteHtml(scheme) {
  if (scheme === "SP") {
    return `<span class="scheme-badge scheme-SP" style="background:${SCHEME_COLORS.SP}">SP</span> <span class="hint-sym">${SCHEME_SYMBOLS.SP}</span>`;
  }
  if (scheme === "EC") {
    return `<span class="scheme-badge scheme-EC" style="background:${SCHEME_COLORS.EC}">EC</span> <span class="hint-sym">${SCHEME_SYMBOLS.EC}</span>`;
  }
  if (scheme === "C") {
    return `<span class="scheme-badge scheme-C" style="background:${SCHEME_COLORS.C}">C</span> <span class="hint-sym">${SCHEME_SYMBOLS.C}</span>`;
  }
  return `<span class="hint-sym">🖐️ miembros</span>`;
}

/** Step 1: structured Manos + Ruta rows. Step 2: hintMnemonic from protocol-mnemonics-data. */
function buildProtocolHints({ id, scheme, sideClass, sideText }) {
  const base = PROTOCOL_MNEMONICS_BY_ID[id];
  const fallback = {
    cardIcon: "🖐️",
    hintIcon: "🖐️",
    hintMnemonic: "Repasa la ruta y la postura de manos del diagrama.",
  };
  const { cardIcon, hintIcon: handIcons, hintMnemonic } = base || fallback;

  const hasSideChange =
    sideClass === "yes" || (/cambio de lado/i.test(sideText) && !/sin cambio/i.test(sideText));
  const sideSym = hasSideChange ? '<span class="hint-sym" title="cambio de lado">↔️ lado</span>' : "";

  const hintIcon = `<div class="hint-rows">
<div class="hint-row"><span class="hint-lbl">Manos</span> ${handIcons}</div>
<div class="hint-row"><span class="hint-lbl">Ruta</span> ${schemeRouteHtml(scheme)}${sideSym ? ` ${sideSym}` : ""}</div>
</div>`;

  return { cardIcon, hintIcon, hintMnemonic };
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

  const { cardIcon, hintIcon, hintMnemonic } = buildProtocolHints({
    id,
    scheme,
    sideClass,
    sideText,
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
    cardIcon,
    hintIcon,
    hintMnemonic,
  };
});

const outJs = `/* Generado desde ${path.basename(SRC)} — no editar a mano */
export const PROTOCOL_CARDS = ${JSON.stringify(cards, null, 2)};
`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, outJs);
console.log(`Wrote ${cards.length} cards to ${OUT}`);