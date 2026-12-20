import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "assets/_extract");
const OUT = path.join(ROOT, "assets/anatomy");

/** Flashcard / diagram assets used by anatomy-data.js */
const FILES = [
  "planos_todos.png",
  "hueso_largo.png",
  "vertebra.png",
  "columna.png",
  "columna_cerv.png",
  "columna_dors.png",
  "columna_lumb.png",
  "columna_sacro.png",
  "hip.png",
  "girdle.png",
  "thorax.png",
  "shoulder.png",
  "elbow.png",
  "rodilla.png",
  "carpianos.png",
  "mano.png",
  "pie.png",
  "humerus.png",
  "femur.png",
  "forearm.png",
];

fs.mkdirSync(OUT, { recursive: true });

for (const name of FILES) {
  const srcPath = path.join(SRC, name);
  if (!fs.existsSync(srcPath)) {
    console.warn("Missing:", name);
    continue;
  }
  const base = name.replace(/\.png$/, "");
  const webpOut = path.join(OUT, `${base}.webp`);
  execSync(`cwebp -q 82 -m 6 "${srcPath}" -o "${webpOut}"`, { stdio: "pipe" });
  const st = fs.statSync(webpOut);
  console.log(`${base}.webp`, Math.round(st.size / 1024), "KB");
}

console.log("Done →", OUT);