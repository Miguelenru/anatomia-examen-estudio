import fs from "fs";
import path from "path";

const SRC = process.argv[2] || "/home/ubuntu/.cursor/projects/workspace/uploads/protocolo_espalda_bea8.html";
const OUT = path.join(path.dirname(new URL(import.meta.url).pathname), "../js/protocol-data.js");

const html = fs.readFileSync(SRC, "utf8");
const articles = [...html.matchAll(/<article class="card" id="(f\d+)">([\s\S]*?)<\/article>/g)];

const SCHEME_COLORS = { SP: "#1f5fbf", EC: "#1e7a34", C: "#b5179e" };
const SCHEME_SYMBOLS = {
  SP: "↑↓",
  EC: "🔄",
  C: "🔁",
};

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

const cards = articles.map(([, id, inner], order) => {
  const numM = inner.match(/<span class="num">(\d+)<\/span>/);
  const fichaM = inner.match(/<span class="fi">([^<]+)<\/span>/);
  const titleM = inner.match(/<h2>([^<]+)<\/h2>/);
  const schemeM = inner.match(/<span class="bd"[^>]*>(SP|EC|C)<\/span>/);
  const sideM = inner.match(/<div class="side ([^"]+)">([\s\S]*?)<\/div>/);
  const bodyM = inner.match(/<div class="body">([\s\S]*)<\/article>/);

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

  let hintIcon = "";
  let hintClue = "";
  if (scheme) {
    hintIcon = `<span class="scheme-badge scheme-${scheme}" style="background:${SCHEME_COLORS[scheme]}">${scheme}</span> <span class="hint-sym">${SCHEME_SYMBOLS[scheme]}</span>`;
    if (scheme === "SP") hintClue = "Esquema SP: trabajo solo en paravertebrales — subo y bajo por el centro.";
    if (scheme === "EC")
      hintClue =
        "Esquema EC: paravertebrales → costado contrario → cuello (¿cambio de lado?) → otro costado → centro.";
    if (scheme === "C")
      hintClue = "Esquema C: subo por un costado, bajo por el contrario y vuelvo a la inversa.";
  } else {
    hintIcon = "🖐️";
    hintClue = "Manipulación final del protocolo (movilización / sacudida / rodamiento).";
  }

  if (sideClass === "yes") {
    hintIcon += ' <span class="hint-sym">⟲</span>';
    if (!hintClue.includes("cuello"))
      hintClue += " Hay cambio de lado indicado en la ficha.";
    else hintClue += " Cambio de lado en el recorrido (mira la ficha del cuello o brazos).";
  } else if (sideText.toLowerCase().includes("sin cambio")) {
    hintClue += " Sin cambio de lado en esta maniobra.";
  }

  return {
    id,
    order,
    protocolNum: numM ? parseInt(numM[1], 10) : order + 1,
    ficha: fichaM ? strip(fichaM[1]) : null,
    title: titleM ? decodeEntities(strip(titleM[1])) : id,
    scheme,
    schemeColor: scheme ? SCHEME_COLORS[scheme] : null,
    sideClass,
    sideHtml: sideHtml.trim(),
    bodyHtml: bodyHtml.trim(),
    hintIcon,
    hintClue: strip(hintClue),
  };
});

const outJs = `/* Generado desde protocolo_espalda.html — no editar a mano */
export const PROTOCOL_CARDS = ${JSON.stringify(cards, null, 2)};
`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, outJs);
console.log(`Wrote ${cards.length} cards to ${OUT}`);