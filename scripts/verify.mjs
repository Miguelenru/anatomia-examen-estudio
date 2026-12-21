import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const BASE = process.env.BASE_URL || "http://127.0.0.1:8080";

const EXPECTED_ANATOMY_CARDS = 24;
const EXPECTED_ANATOMY_MP3 = 48;
const EXPECTED_PROTOCOL_CARDS = 34;
const MIN_MP3_BYTES = 512;

function assertAudioAssets(results) {
  const audioDir = path.join(ROOT, "assets/audio/anatomy");
  const manifestPath = path.join(audioDir, "manifest.json");
  if (!fs.existsSync(manifestPath)) throw new Error("missing assets/audio/anatomy/manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const ids = Object.keys(manifest).sort();
  if (ids.length !== EXPECTED_ANATOMY_CARDS) {
    throw new Error(`manifest has ${ids.length} cards, expected ${EXPECTED_ANATOMY_CARDS}`);
  }
  const missing = [];
  for (const id of ids) {
    const entry = manifest[id];
    for (const key of ["q", "a"]) {
      const file = entry?.[key];
      if (!file) missing.push(`${id}_${key} (manifest)`);
      else {
        const fp = path.join(audioDir, file);
        if (!fs.existsSync(fp)) missing.push(file);
      }
    }
  }
  if (missing.length) throw new Error(`missing MP3 files: ${missing.join(", ")}`);
  results.push(`audio assets: ${EXPECTED_ANATOMY_MP3} MP3 + manifest.json OK`);
}

function assertProtocolAudioAssets(results) {
  const audioDir = path.join(ROOT, "assets/audio/protocol");
  const manifestPath = path.join(audioDir, "manifest.json");
  if (!fs.existsSync(manifestPath)) throw new Error("missing assets/audio/protocol/manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const ids = Object.keys(manifest).sort();
  if (ids.length !== EXPECTED_PROTOCOL_CARDS) {
    throw new Error(`protocol manifest has ${ids.length} cards, expected ${EXPECTED_PROTOCOL_CARDS}`);
  }
  const missing = [];
  for (const id of ids) {
    const file = manifest[id]?.file ?? `${id}.mp3`;
    const fp = path.join(audioDir, file);
    if (!fs.existsSync(fp)) missing.push(file);
    else if (fs.statSync(fp).size < MIN_MP3_BYTES) missing.push(`${file} (empty)`);
  }
  if (missing.length) throw new Error(`missing or empty protocol MP3: ${missing.join(", ")}`);
  results.push(`protocol audio: ${EXPECTED_PROTOCOL_CARDS} MP3 + manifest.json OK`);
}

async function assertHintCycle(page, card, label) {
  const hintBtn = card.locator("[data-hint]");
  const panel = card.locator("[data-hint-panel]");
  const icons = card.locator(".hint-icons");
  const hintText = card.locator(".hint-text");

  await hintBtn.click();
  if ((await panel.getAttribute("class"))?.includes("visible") !== true) {
    throw new Error(`${label}: hint step 1 panel not visible`);
  }
  if ((await icons.count()) !== 1) throw new Error(`${label}: hint step 1 icons missing`);
  if ((await hintText.count()) !== 0) throw new Error(`${label}: hint step 1 should hide text`);

  const lbl1 = (await hintBtn.innerText()).trim();
  const isAnatomyFlash = (await card.locator(".flashcard-front").count()) === 1;
  if (isAnatomyFlash) {
    if (lbl1 !== "💡") throw new Error(`${label}: anatomy hint button must be icon-only, got "${lbl1}"`);
    if ((await hintBtn.getAttribute("aria-label")) !== "Mostrar mnemotecnia") {
      throw new Error(`${label}: expected mnemotecnia aria after step 1`);
    }
    if ((await hintBtn.getAttribute("class"))?.includes("is-hint-active") !== true) {
      throw new Error(`${label}: hint button should show active state after step 1`);
    }
  } else if (!lbl1.includes("Ver claves")) {
    throw new Error(`${label}: expected Ver claves after step 1, got ${lbl1}`);
  }

  if (await card.evaluate((el) => el.classList.contains("is-flipped"))) {
    throw new Error(`${label}: hint click must not flip card`);
  }

  await hintBtn.click();
  if ((await hintText.count()) !== 1) throw new Error(`${label}: hint step 2 text missing`);
  if (isAnatomyFlash) {
    if ((await hintBtn.innerText()).trim() !== "💡") {
      throw new Error(`${label}: anatomy hint icon changed after step 2`);
    }
    if ((await hintBtn.getAttribute("aria-label")) !== "Ocultar pistas") {
      throw new Error(`${label}: expected Ocultar pistas aria after step 2`);
    }
  } else {
    const lbl2 = (await hintBtn.innerText()).trim();
    if (!lbl2.includes("Ocultar")) throw new Error(`${label}: expected Ocultar after step 2, got ${lbl2}`);
  }

  await hintBtn.click();
  if ((await panel.getAttribute("class"))?.includes("visible")) {
    throw new Error(`${label}: hint step 3 should hide panel`);
  }
  if (isAnatomyFlash) {
    if ((await hintBtn.getAttribute("aria-label")) !== "Mostrar iconos de pista") {
      throw new Error(`${label}: expected reset aria after hint step 3`);
    }
    if ((await hintBtn.getAttribute("class"))?.includes("is-hint-active")) {
      throw new Error(`${label}: hint active state should clear after step 3`);
    }
  } else {
    const lbl0 = (await hintBtn.innerText()).trim();
    if (!lbl0.includes("Ver iconos")) throw new Error(`${label}: expected Ver iconos after reset, got ${lbl0}`);
  }

  if (await card.evaluate((el) => el.classList.contains("is-flipped"))) {
    throw new Error(`${label}: hint cycle must leave card on front`);
  }
}

async function assertAnatomyMasteryFooter(page, card, label) {
  const masteryFooters = await card.locator("[data-mastery-footer]").count();
  if (masteryFooters !== 1) {
    throw new Error(`${label}: expected exactly one static mastery footer, got ${masteryFooters}`);
  }
  const inFlipFaces = await card.locator(".flashcard-inner [data-mastery]").count();
  if (inFlipFaces !== 0) {
    throw new Error(`${label}: mastery buttons must not live inside the flipping face`);
  }

  await card.locator(".flashcard-front [data-flip]").click();
  await page.waitForTimeout(400);
  if (!(await card.evaluate((el) => el.classList.contains("is-flipped")))) {
    throw new Error(`${label}: flip to back failed before mastery test`);
  }

  const footer = card.locator("[data-mastery-footer]");
  const footerBoxOnCard = () =>
    footer.evaluate((el) => {
      const host = el.closest(".flashcard");
      if (!host) return null;
      const er = el.getBoundingClientRect();
      const hr = host.getBoundingClientRect();
      return { relX: er.left - hr.left, relY: er.top - hr.top, w: er.width, h: er.height };
    });
  const boxFlipped = await footerBoxOnCard();
  if (!boxFlipped || boxFlipped.h < 20) {
    throw new Error(`${label}: mastery footer not visible on back`);
  }

  const order = await footer.locator("[data-mastery]").evaluateAll((btns) =>
    btns.map((b) => b.dataset.mastery)
  );
  if (order[0] !== "known" || order[1] !== "review") {
    throw new Error(`${label}: expected Lo sé then Repasar order, got ${order.join(",")}`);
  }

  await footer.locator('[data-mastery="review"]').click();
  await page.waitForTimeout(150);
  if (!(await card.evaluate((el) => el.classList.contains("is-flipped")))) {
    throw new Error(`${label}: Repasar click on back must not unflip card`);
  }
  const reviewActive = await footer.locator('[data-mastery="review"].review').count();
  if (reviewActive !== 1) throw new Error(`${label}: Repasar active state missing while flipped`);
  if ((await card.getAttribute("data-mastery")) !== "review") {
    throw new Error(`${label}: card data-mastery not updated while flipped`);
  }

  const boxAfter = await footerBoxOnCard();
  if (
    !boxAfter ||
    Math.abs(boxAfter.relX - boxFlipped.relX) > 2 ||
    Math.abs(boxAfter.relY - boxFlipped.relY) > 2 ||
    Math.abs(boxAfter.w - boxFlipped.w) > 2
  ) {
    throw new Error(`${label}: mastery footer moved relative to card after Repasar click`);
  }

  await footer.locator('[data-mastery="review"]').click();
  await page.waitForTimeout(100);
  if (!(await card.evaluate((el) => el.classList.contains("is-flipped")))) {
    throw new Error(`${label}: toggling Repasar off must not unflip card`);
  }

  await card.locator(".flashcard-back [data-flip]").click();
  await page.waitForTimeout(400);
  if (await card.evaluate((el) => el.classList.contains("is-flipped"))) {
    throw new Error(`${label}: flip back to front after mastery test failed`);
  }
}

async function assertAnatomyFlip(card, label) {
  const flippedBefore = await card.evaluate((el) => el.classList.contains("is-flipped"));
  if (flippedBefore) throw new Error(`${label}: expected front before flip test`);

  await card.locator(".flashcard-front [data-flip]").click();
  await card.page().waitForTimeout(400);
  if (!(await card.evaluate((el) => el.classList.contains("is-flipped")))) {
    throw new Error(`${label}: flip to back failed`);
  }
  if ((await card.locator(".flashcard-back .answer-content").count()) !== 1) {
    throw new Error(`${label}: back answer missing after flip`);
  }

  await card.locator(".flashcard-back [data-flip]").click();
  await card.page().waitForTimeout(400);
  if (await card.evaluate((el) => el.classList.contains("is-flipped"))) {
    throw new Error(`${label}: flip back to front failed`);
  }
}

async function assertUniformDeckHeights(page, label) {
  const ok = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("#anatomy-card-list .q-card.flashcard:not(.hidden-filter)")];
    if (cards.length < 2) return true;
    const scenes = cards.map((c) => c.querySelector(".flashcard-scene"));
  const byRow = new Map();
    for (let i = 0; i < cards.length; i++) {
      const top = Math.round(cards[i].getBoundingClientRect().top);
      let key = top;
      for (const k of byRow.keys()) {
        if (Math.abs(k - top) <= 4) {
          key = k;
          break;
        }
      }
      if (!byRow.has(key)) byRow.set(key, []);
      byRow.get(key).push(scenes[i].getBoundingClientRect().height);
    }
    for (const heights of byRow.values()) {
      if (heights.length < 2) continue;
      const spread = Math.max(...heights) - Math.min(...heights);
      if (spread > 2) return false;
    }
    return true;
  });
  if (!ok) throw new Error(`${label}: flashcards in the same row differ in height by more than 2px`);
}

const ANATOMY_SECTION_IDS = ["planos", "columna", "pelvis", "torax", "escapular", "mano-pie"];

function parseRgb(color) {
  const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function relativeLuminance([r, g, b]) {
  const lin = (c) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(fg, bg) {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

async function assertSectionColorCoding(page, label) {
  const report = await page.evaluate((sectionIds) => {
    const parseRgb = (color) => {
      const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!m) return null;
      return [Number(m[1]), Number(m[2]), Number(m[3])];
    };
    const cards = sectionIds.map((sid) => {
      const card = document.querySelector(`#anatomy-card-list .flashcard[data-section="${sid}"]`);
      if (!card) return { sid, missing: true };
      const header = card.querySelector(".fc-header-band");
      const tag = card.querySelector(".section-tag");
      const scene = card.querySelector(".flashcard-scene");
      const hBg = header ? getComputedStyle(header).backgroundColor : "";
      const tagColor = tag ? getComputedStyle(tag).color : "";
      const topBorder = scene ? getComputedStyle(scene).borderTopColor : "";
      return {
        sid,
        hBg,
        tagColor,
        topBorder,
        tagOnBg: header && tag ? { fg: getComputedStyle(tag).color, bg: hBg } : null,
      };
    });
    const pills = sectionIds.map((sid) => {
      const pill = document.querySelector(`#anatomy-section-pills .pill[data-section="${sid}"]`);
      if (!pill) return { sid, missing: true };
      const dot = getComputedStyle(pill, "::before").backgroundColor;
      return { sid, dot };
    });
    return { cards, pills };
  }, ANATOMY_SECTION_IDS);

  for (const c of report.cards) {
    if (c.missing) throw new Error(`${label}: no flashcard with data-section="${c.sid}"`);
  }
  for (const p of report.pills) {
    if (p.missing) throw new Error(`${label}: section pill missing for "${p.sid}"`);
    if (!parseRgb(p.dot)) throw new Error(`${label}: pill dot color missing for "${p.sid}"`);
  }

  const headerBgs = new Set(report.cards.map((c) => c.hBg));
  const accents = new Set(report.cards.map((c) => c.tagColor));
  if (headerBgs.size !== ANATOMY_SECTION_IDS.length) {
    throw new Error(`${label}: expected ${ANATOMY_SECTION_IDS.length} distinct header tints, got ${headerBgs.size}`);
  }
  if (accents.size !== ANATOMY_SECTION_IDS.length) {
    throw new Error(`${label}: expected ${ANATOMY_SECTION_IDS.length} distinct section accents, got ${accents.size}`);
  }

  for (const c of report.cards) {
    const fg = parseRgb(c.tagColor);
    const bg = parseRgb(c.hBg);
    if (!fg || !bg) throw new Error(`${label}: could not parse colors for section ${c.sid}`);
    const ratio = contrastRatio(fg, bg);
    if (ratio + 1e-3 < 4.5) {
      throw new Error(`${label}: WCAG contrast ${ratio.toFixed(2)} for section-tag on ${c.sid} (need ≥4.5)`);
    }
  }
}

async function assertHeaderButtonsInBounds(page, label) {
  const overflow = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("#anatomy-card-list .flashcard")];
    let issues = 0;
    for (const card of cards) {
      const scene = card.querySelector(".flashcard-scene");
      if (!scene) continue;
      const right = scene.getBoundingClientRect().right;
      for (const btn of card.querySelectorAll(".fc-header-actions .fc-icon-btn")) {
        if (btn.getBoundingClientRect().right > right + 1) issues++;
      }
    }
    return issues;
  });
  if (overflow > 0) {
    throw new Error(`${label}: ${overflow} header icon button(s) overflow the card's right edge`);
  }
}

/** Count how many deck cards share the same row (by top coordinate). */
async function assertHideKnownMastery(page, label) {
  await page.evaluate(() => {
    localStorage.removeItem("anatomia-examen-mastery");
    localStorage.removeItem("anatomia-examen-hide-known");
    localStorage.removeItem("anatomia-protocolo-hide-known");
  });
  await page.goto(`${BASE}/#anatomia`, { waitUntil: "domcontentloaded" });
  await page.locator("#anatomy-card-list .q-card.flashcard").first().waitFor();

  const hideBtn = page.locator("#btn-hide-known-a");
  if ((await hideBtn.getAttribute("aria-pressed")) !== "false") {
    throw new Error(`${label}: hide-known toggle should default to aria-pressed=false`);
  }
  const offLabel = (await hideBtn.innerText()).trim();
  if (!offLabel.includes("Ocultar")) throw new Error(`${label}: default hide label expected Ocultar, got "${offLabel}"`);

  await hideBtn.click();
  await page.waitForTimeout(150);
  if ((await hideBtn.getAttribute("aria-pressed")) !== "true") {
    throw new Error(`${label}: hide-known toggle should be active after click`);
  }
  const onLabel = (await hideBtn.innerText()).trim();
  if (!onLabel.includes("Mostrar") || !onLabel.includes("oculta")) {
    throw new Error(`${label}: active hide label should mention Mostrar and ocultas, got "${onLabel}"`);
  }

  let visible = await page.locator("#anatomy-card-list .q-card.flashcard").count();
  if (visible !== EXPECTED_ANATOMY_CARDS) {
    throw new Error(`${label}: with hide on but no mastery, expected ${EXPECTED_ANATOMY_CARDS} cards, got ${visible}`);
  }

  const progressBefore = (await page.locator("#anatomy-progress-label").innerText()).trim();
  const masteryKnown = (cardSel) => page.locator(`${cardSel} [data-mastery="known"]`).first();

  await masteryKnown('.q-card[data-id="a01"]').click();
  await page.waitForTimeout(200);
  visible = await page.locator("#anatomy-card-list .q-card.flashcard").count();
  if (visible !== EXPECTED_ANATOMY_CARDS - 1) {
    throw new Error(`${label}: marking Lo sé while hide active should remove card, got ${visible} visible`);
  }
  const progressAfter = (await page.locator("#anatomy-progress-label").innerText()).trim();
  if (progressAfter !== `1 / ${EXPECTED_ANATOMY_CARDS} dominadas`) {
    throw new Error(`${label}: progress should stay total known count, got "${progressAfter}"`);
  }
  if (progressBefore === progressAfter && progressBefore !== `0 / ${EXPECTED_ANATOMY_CARDS} dominadas`) {
    throw new Error(`${label}: unexpected progress before mark: "${progressBefore}"`);
  }

  const activeLabel = (await hideBtn.innerText()).trim();
  if (!activeLabel.includes("1 oculta")) {
    throw new Error(`${label}: toggle should show 1 oculta, got "${activeLabel}"`);
  }

  await page.locator('#anatomy-section-pills .pill[data-section="pelvis"]').click();
  await page.waitForTimeout(150);
  await masteryKnown('.q-card[data-id="a14"]').click();
  await page.waitForTimeout(120);
  await masteryKnown('.q-card[data-id="a15"]').click();
  await page.waitForTimeout(200);

  const emptyCard = page.locator("#anatomy-card-list .empty-state-card");
  if ((await emptyCard.count()) !== 1) throw new Error(`${label}: pelvis view all mastered should show empty-state card`);
  const emptyText = await emptyCard.innerText();
  if (!emptyText.includes("dominas todas")) throw new Error(`${label}: empty-state missing celebration copy`);

  await emptyCard.locator("[data-show-known='anatomy']").click();
  await page.waitForTimeout(200);
  if ((await hideBtn.getAttribute("aria-pressed")) !== "false") {
    throw new Error(`${label}: empty-state restore should turn hide-known off`);
  }
  const pelvisCards = await page.locator("#anatomy-card-list .q-card.flashcard").count();
  if (pelvisCards !== 2) throw new Error(`${label}: pelvis should show 2 cards after restore, got ${pelvisCards}`);

  await hideBtn.click();
  await page.waitForTimeout(100);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator("#anatomy-card-list .q-card.flashcard").first().waitFor({ timeout: 5000 }).catch(() => null);
  if ((await hideBtn.getAttribute("aria-pressed")) !== "true") {
    throw new Error(`${label}: hide-known preference should persist in localStorage after reload`);
  }

  await page.locator('#anatomy-section-pills .pill[data-section="all"]').click();
  await page.waitForTimeout(100);
  await hideBtn.click();
  await page.evaluate(() => {
    localStorage.removeItem("anatomia-examen-mastery");
    localStorage.removeItem("anatomia-examen-hide-known");
  });

  await page.goto(`${BASE}/#espalda`, { waitUntil: "domcontentloaded" });
  await page.locator("#protocol-card-list .q-card").first().waitFor();
  const hideP = page.locator("#btn-hide-known-p");
  if ((await hideP.count()) !== 1) throw new Error(`${label}: protocol hide-known toggle missing`);
  await hideP.click();
  if ((await hideP.getAttribute("aria-pressed")) !== "true") {
    throw new Error(`${label}: protocol hide-known toggle failed`);
  }
  const firstProtocol = page.locator("#protocol-card-list .q-card").first();
  const protocolId = await firstProtocol.getAttribute("data-id");
  await firstProtocol.locator('[data-mastery="known"]').click();
  await page.waitForTimeout(150);
  const afterHide = await page.locator(`#protocol-card-list .q-card[data-id="${protocolId}"]`).count();
  if (afterHide !== 0) throw new Error(`${label}: protocol Lo sé + hide should remove card`);
  await hideP.click();
  await page.evaluate(() => localStorage.removeItem("anatomia-protocolo-hide-known"));

  await page.goto(`${BASE}/#anatomia`, { waitUntil: "domcontentloaded" });
  await page.locator("#anatomy-card-list .q-card.flashcard").first().waitFor();
}

async function assertPomodoroBar(page, label) {
  const bar = page.locator("#pomodoro-bar");
  if ((await bar.count()) !== 1) throw new Error(`${label}: pomodoro bar missing`);
  const play = page.locator("#pomodoro-play");
  if ((await play.innerText()).trim() !== "Iniciar") {
    throw new Error(`${label}: pomodoro play button should say Iniciar by default`);
  }
  await play.click();
  await page.waitForTimeout(150);
  if ((await play.innerText()).trim() !== "Pausar") {
    throw new Error(`${label}: pomodoro should switch to Pausar when running`);
  }
  await play.click();
  await page.waitForTimeout(100);

  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    const body = document.body;
    const maxW = Math.max(doc.scrollWidth, body.scrollWidth);
    return maxW - window.innerWidth > 2;
  });
  if (overflow) throw new Error(`${label}: horizontal document overflow detected`);
}

async function assertAudioPlaybackScope(page, label) {
  const pills = page.locator("#audio-scope-pills [data-audio-scope]");
  if ((await pills.count()) !== 3) {
    throw new Error(`${label}: expected 3 audio scope pills (Todo / Repasar / Lo sé)`);
  }

  const readCounts = () =>
    page.evaluate(() => {
      const out = {};
      document.querySelectorAll("[data-audio-scope-count]").forEach((el) => {
        const m = el.textContent.match(/\((\d+)\)/);
        out[el.dataset.audioScopeCount] = m ? parseInt(m[1], 10) : -1;
      });
      return out;
    });

  let counts = await readCounts();
  if (counts.all !== EXPECTED_ANATOMY_CARDS) {
    throw new Error(`${label}: Todo scope count expected (${EXPECTED_ANATOMY_CARDS}), got (${counts.all})`);
  }
  if (counts.known !== 0 || counts.review !== EXPECTED_ANATOMY_CARDS) {
    throw new Error(`${label}: fresh deck scope counts wrong: ${JSON.stringify(counts)}`);
  }

  await page.locator('[data-audio-scope="known"]').click();
  await page.waitForTimeout(120);
  if (!(await page.locator("#audio-play-pause").isDisabled())) {
    throw new Error(`${label}: play must be disabled when Lo sé scope is empty`);
  }
  if ((await page.locator("#audio-scope-empty:not([hidden])").count()) !== 1) {
    throw new Error(`${label}: empty-scope message should show for Lo sé with 0 cards`);
  }

  const first = page.locator("#anatomy-card-list .q-card.flashcard").first();
  await first.locator('[data-mastery="known"]').click();
  await page.waitForTimeout(180);
  counts = await readCounts();
  if (counts.known !== 1 || counts.all !== EXPECTED_ANATOMY_CARDS || counts.review !== EXPECTED_ANATOMY_CARDS - 1) {
    throw new Error(`${label}: scope counts after marking Lo sé: ${JSON.stringify(counts)}`);
  }
  if (await page.locator("#audio-play-pause").isDisabled()) {
    throw new Error(`${label}: play should enable when Lo sé has cards`);
  }

  await page.locator("#btn-hide-known-a").click();
  await page.waitForTimeout(280);
  const visibleCards = await page.locator("#anatomy-card-list .q-card.flashcard").count();
  if (visibleCards !== EXPECTED_ANATOMY_CARDS - 1) {
    throw new Error(`${label}: hide «Lo sé» should hide 1 card, visible=${visibleCards}`);
  }
  counts = await readCounts();
  if (counts.all !== EXPECTED_ANATOMY_CARDS) {
    throw new Error(`${label}: Todo audio scope must ignore Ocultar «Lo sé» (expected ${EXPECTED_ANATOMY_CARDS})`);
  }

  const barOverflow = await page.evaluate(() => {
    const bar = document.getElementById("anatomy-audio-bar");
    if (!bar) return true;
    return bar.scrollWidth - bar.clientWidth > 2;
  });
  if (barOverflow) throw new Error(`${label}: anatomy audio bar horizontal overflow`);

  await page.locator('[data-audio-scope="all"]').click();
  await page.waitForTimeout(80);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator("#anatomy-card-list .q-card.flashcard").first().waitFor();
  await page.waitForTimeout(200);
  if ((await page.locator('[data-audio-scope="all"][aria-pressed="true"]').count()) !== 1) {
    throw new Error(`${label}: audio scope choice should persist in localStorage`);
  }

  await page.evaluate(() => {
    localStorage.removeItem("anatomia-examen-mastery");
    localStorage.removeItem("anatomia-examen-audio-scope");
    localStorage.removeItem("anatomia-examen-hide-known");
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator("#anatomy-card-list .q-card.flashcard").first().waitFor();
}

async function countDeckColumns(page) {
  return page.evaluate(() => {
    const cards = [...document.querySelectorAll("#anatomy-card-list .q-card.flashcard:not(.hidden-filter)")];
    if (cards.length < 2) return 1;
    const tops = cards.slice(0, 8).map((el) => Math.round(el.getBoundingClientRect().top));
    const firstTop = tops[0];
    const sameRow = tops.filter((t) => Math.abs(t - firstTop) <= 4).length;
    return sameRow;
  });
}

async function runViewport(browser, { label, viewport, expectColsMin, expectColsMax, diagramMaxH, results, consoleErrors }) {
  const context = await browser.newContext(viewport ? { viewport } : {});
  const page = await context.newPage();
  page.on("pageerror", (err) => consoleErrors.push(`${label}: ${err.message}`));

  await page.goto(`${BASE}/#anatomia`, { waitUntil: "domcontentloaded" });

  await assertPomodoroBar(page, label);

  const cards = page.locator("#anatomy-card-list .q-card.flashcard");
  await cards.first().waitFor();
  const countA = await cards.count();
  if (countA !== EXPECTED_ANATOMY_CARDS) {
    throw new Error(`${label}: expected ${EXPECTED_ANATOMY_CARDS} anatomy flashcards, got ${countA}`);
  }
  results.push(`${label} pomodoro bar + no horizontal overflow OK`);
  results.push(`${label} anatomía: ${countA} flashcards`);

  const cols = await countDeckColumns(page);
  if (cols < expectColsMin || cols > expectColsMax) {
    throw new Error(`${label}: expected ${expectColsMin}-${expectColsMax} columns in deck, got ${cols}`);
  }
  results.push(`${label} deck grid: ${cols} column(s) visible in first row`);

  await assertUniformDeckHeights(page, label);
  results.push(`${label} uniform flashcard heights OK`);

  await assertHeaderButtonsInBounds(page, label);
  results.push(`${label} header icon buttons in bounds OK`);

  await assertSectionColorCoding(page, label);
  results.push(`${label} section color palettes OK (6 distinct, WCAG)`);

  const mainWidth = await page.evaluate(() => document.querySelector("#panel-anatomia main")?.getBoundingClientRect().width);
  if (label.startsWith("desktop") && mainWidth < 900) {
    throw new Error(`${label}: anatomy main too narrow (${mainWidth}px)`);
  }

  await assertHintCycle(page, cards.first(), `${label} anatomía`);
  await assertAnatomyFlip(cards.first(), `${label} anatomía flip`);
  await assertAnatomyMasteryFooter(page, cards.first(), `${label} anatomía mastery`);
  results.push(`${label} anatomía: static mastery footer OK`);

  const audioBtnCount = await page.locator("#anatomy-card-list [data-audio]").count();
  if (audioBtnCount !== EXPECTED_ANATOMY_MP3) {
    throw new Error(
      `${label}: expected ${EXPECTED_ANATOMY_MP3} per-card audio buttons (${EXPECTED_ANATOMY_CARDS}×2), got ${audioBtnCount}`
    );
  }
  results.push(`${label} anatomía: ${audioBtnCount} audio buttons`);

  const audioBar = page.locator("#anatomy-audio-bar");
  if ((await audioBar.count()) !== 1) throw new Error(`${label}: anatomy progressive audio bar missing`);
  const barBox = await audioBar.boundingBox();
  if (!barBox || barBox.height < 20) throw new Error(`${label}: audio bar not visible`);
  results.push(`${label} audio player bar OK`);

  const firstCard = cards.first();
  await firstCard.locator("[data-audio='q']").click();
  await page.waitForTimeout(200);
  if (await firstCard.evaluate((el) => el.classList.contains("is-flipped"))) {
    throw new Error(`${label}: audio pregunta click must not flip card`);
  }
  const qPlaying = await firstCard.locator("[data-audio='q'].is-playing").count();
  if (qPlaying !== 1) throw new Error(`${label}: pregunta audio button should show playing state`);
  await firstCard.locator("[data-audio='q']").click();
  await page.waitForTimeout(150);
  if ((await firstCard.locator("[data-audio='q'].is-playing").count()) !== 0) {
    throw new Error(`${label}: second audio click should pause`);
  }
  if (await firstCard.evaluate((el) => el.classList.contains("is-flipped"))) {
    throw new Error(`${label}: audio toggle must not flip card`);
  }
  results.push(`${label} card audio no-flip OK`);

  if (label === "desktop-1280" || label === "mobile-390") {
    await assertAudioPlaybackScope(page, label);
    results.push(`${label} audio scope Todo/Repasar/Lo sé + bar overflow OK`);
  }

  const planosCard = page.locator('.q-card[data-id="a01"]');
  await planosCard.locator("[data-hint]").click();
  const planosHtml = await planosCard.locator(".hint-icons").innerHTML();
  if (planosHtml.includes("🌀") || planosHtml.includes("🪞")) {
    throw new Error(`${label}: planos card still has old confusing icons`);
  }
  if (!planosHtml.includes("👠👁️🧂")) throw new Error(`${label}: planos missing trans+ver+sal mnemonic icons`);

  await page.locator("#btn-show-all-a").click();
  await page.waitForTimeout(500);
  await page.evaluate(async () => {
    const deck = [...document.querySelectorAll("#anatomy-card-list .flashcard")];
    for (const c of deck) {
      c.scrollIntoView({ block: "center" });
      await new Promise((r) => setTimeout(r, 40));
    }
  });

  const imgOk = await page.evaluate(async () => {
    const imgs = [...document.querySelectorAll("#anatomy-card-list .study-diagram")];
    if (imgs.length < 20) return false;
    const waitImg = (img, ms) =>
      new Promise((resolve, reject) => {
        const t = setTimeout(() => reject(new Error("timeout")), ms);
        if (img.complete && img.naturalWidth > 0) {
          clearTimeout(t);
          resolve();
          return;
        }
        img.onload = () => {
          clearTimeout(t);
          img.naturalWidth > 0 ? resolve() : reject(new Error("zero width"));
        };
        img.onerror = () => {
          clearTimeout(t);
          reject(new Error("load fail " + img.src));
        };
      });
    await Promise.all(imgs.map((img) => waitImg(img, 8000)));
    return true;
  });
  if (!imgOk) throw new Error(`${label}: anatomy answer images failed to load`);

  const diagramSizing = await page.evaluate((limit) => {
    const imgs = [...document.querySelectorAll("#anatomy-card-list .study-diagram")];
    const oversize = imgs.filter((img) => img.getBoundingClientRect().height > limit + 2);
    return oversize.length;
  }, diagramMaxH);
  if (diagramSizing > 0) {
    throw new Error(`${label}: ${diagramSizing} anatomy diagrams exceed compact max-height (${diagramMaxH}px)`);
  }

  const flipOverlapOk = await page.evaluate(() => {
    const flipped = [...document.querySelectorAll("#anatomy-card-list .flashcard.is-flipped")];
    if (!flipped.length) return true;
    const rects = flipped.map((el) => el.getBoundingClientRect());
    const others = [...document.querySelectorAll("#anatomy-card-list .flashcard")]
      .filter((el) => !el.classList.contains("is-flipped"))
      .map((el) => el.getBoundingClientRect());
    for (const f of rects) {
      for (const o of others) {
        const overlap =
          f.left < o.right && f.right > o.left && f.top < o.bottom && f.bottom > o.top && o.top > f.top + 8;
        if (overlap) return false;
      }
    }
    return true;
  });
  if (!flipOverlapOk) throw new Error(`${label}: flipped cards overlap neighbors below`);

  const cardWithImg = page.locator("#anatomy-card-list .flashcard:has(.study-diagram)").first();
  if ((await cardWithImg.count()) > 0) {
    const onBack = await cardWithImg.evaluate((el) => el.classList.contains("is-flipped"));
    if (!onBack) {
      await cardWithImg.locator(".flashcard-front [data-flip]").click();
      await page.waitForTimeout(400);
    }
    const diagram = cardWithImg.locator(".study-diagram").first();
    await diagram.scrollIntoViewIfNeeded();
    await diagram.click();
    const expanded = await cardWithImg.locator(".answer-figure.is-expanded").count();
    if (expanded !== 1) throw new Error(`${label}: tap-to-zoom did not expand figure`);
    const stillFlipped = await cardWithImg.evaluate((el) => el.classList.contains("is-flipped"));
    if (!stillFlipped) throw new Error(`${label}: zoom click must not unflip card`);
    await diagram.click();
    if ((await cardWithImg.locator(".answer-figure.is-expanded").count()) !== 0) {
      throw new Error(`${label}: second zoom click should collapse figure`);
    }
    results.push(`${label} lightbox zoom OK`);
  }

  await page.locator("#btn-hide-all-a").click();
  await page.waitForTimeout(200);

  if (label === "desktop-1280" || label === "mobile-390") {
    await assertHideKnownMastery(page, label);
    results.push(`${label} hide/show «Lo sé» + empty-state OK`);
  }

  if (label === "desktop-1280") {
    await page.evaluate(() => {
      localStorage.setItem(
        "anatomia-examen-mastery",
        JSON.stringify({ a01: "known", a10: "known", a11: "review", a16: "known", a26: "review", a13: "review" })
      );
    });
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.locator("#anatomy-card-list .q-card.flashcard").first().waitFor();
    await page.waitForTimeout(300);
    const progressLabel = (await page.locator("#anatomy-progress-label").innerText()).trim();
    const expectedProgress = `1 / ${EXPECTED_ANATOMY_CARDS} dominadas`;
    if (progressLabel !== expectedProgress) {
      throw new Error(`${label}: anatomy progress should ignore stale mastery ids, got "${progressLabel}"`);
    }
    const storedMastery = await page.evaluate(() => JSON.parse(localStorage.getItem("anatomia-examen-mastery") || "{}"));
    for (const stale of ["a10", "a11", "a12", "a16", "a26"]) {
      if (stale in storedMastery) throw new Error(`${label}: stale mastery id ${stale} not pruned`);
    }
    if (storedMastery.a01 !== "known" || storedMastery.a13 !== "review") {
      throw new Error(`${label}: valid mastery ids were lost during sanitize`);
    }
    results.push(`${label} anatomy progress counter (${EXPECTED_ANATOMY_CARDS} cards, stale IDs pruned) OK`);
    await page.evaluate(() => localStorage.removeItem("anatomia-examen-mastery"));
  }

  await page.goto(`${BASE}/#espalda`, { waitUntil: "domcontentloaded" });
  const pcards = page.locator("#protocol-card-list .q-card");
  await pcards.first().waitFor();
  const countP = await pcards.count();
  if (countP !== 34) throw new Error(`${label}: expected 34 protocol fichas, got ${countP}`);
  results.push(`${label} protocolo: ${countP} fichas`);

  const protocolFlash = await page.locator("#protocol-card-list .flashcard").count();
  if (protocolFlash !== 0) throw new Error(`${label}: protocol must not use flip cards, got ${protocolFlash}`);

  const protocolListDisplay = await page.evaluate(() => getComputedStyle(document.getElementById("protocol-card-list")).display);
  if (protocolListDisplay === "grid") {
    throw new Error(`${label}: protocol card-list must stay single-column flex, not deck grid`);
  }

  await assertHintCycle(page, pcards.first(), `${label} protocolo`);

  const protocolAudioBtnCount = await page.locator("#protocol-card-list [data-protocol-audio]").count();
  if (protocolAudioBtnCount !== EXPECTED_PROTOCOL_CARDS) {
    throw new Error(
      `${label}: expected ${EXPECTED_PROTOCOL_CARDS} protocol audio buttons, got ${protocolAudioBtnCount}`
    );
  }
  results.push(`${label} protocolo: ${protocolAudioBtnCount} audio buttons`);

  const protocolBar = page.locator("#protocol-audio-bar");
  if ((await protocolBar.count()) !== 1) throw new Error(`${label}: protocol progressive audio bar missing`);

  const firstProtocol = pcards.first();
  await firstProtocol.locator("[data-protocol-audio]").click();
  await page.waitForTimeout(200);
  if ((await firstProtocol.locator("[data-protocol-audio].is-playing").count()) !== 1) {
    throw new Error(`${label}: protocol audio button should show playing state`);
  }
  const stopLabel = await firstProtocol.locator("[data-protocol-audio]").getAttribute("aria-label");
  if (!stopLabel || !stopLabel.toLowerCase().includes("detener")) {
    throw new Error(`${label}: playing protocol audio should use Detener aria-label`);
  }
  await firstProtocol.locator("[data-protocol-audio]").click();
  await page.waitForTimeout(150);
  if ((await firstProtocol.locator("[data-protocol-audio].is-playing").count()) !== 0) {
    throw new Error(`${label}: second protocol audio click should stop`);
  }

  if (label === "desktop-1280" || label === "mobile-390") {
    const barOverflow = await page.evaluate(() => {
      const bar = document.getElementById("protocol-audio-bar");
      const main = document.querySelector("#panel-espalda main");
      if (!bar || !main) return true;
      return bar.scrollWidth > bar.clientWidth + 2 || main.scrollWidth > main.clientWidth + 2;
    });
    if (barOverflow) throw new Error(`${label}: protocol audio bar or main horizontal overflow`);
    results.push(`${label} protocol audio bar overflow OK`);

    await page.locator("#tab-anatomia").click();
    await page.waitForTimeout(150);
    const anatomyCard = page.locator("#anatomy-card-list .q-card.flashcard").first();
    await anatomyCard.locator("[data-audio='q']").click();
    await page.waitForTimeout(200);
    await page.locator("#tab-espalda").click();
    await page.waitForTimeout(150);
    await page.locator("#protocol-card-list .q-card").first().waitFor();
    const anatomyStillPlaying = await page.evaluate(
      () => !document.querySelector("#anatomy-card-list [data-audio].is-playing")
    );
    if (!anatomyStillPlaying) {
      throw new Error(`${label}: protocol tab should not leave anatomía audio playing after mutual exclusion`);
    }
    await page.locator("#protocol-card-list .q-card").first().locator("[data-protocol-audio]").click();
    await page.waitForTimeout(200);
    await page.locator("#tab-anatomia").click();
    await page.waitForTimeout(150);
    const protocolStillPlaying = await page.evaluate(() => {
      const btn = document.querySelector("#protocol-card-list [data-protocol-audio].is-playing");
      return !btn;
    });
    if (!protocolStillPlaying) {
      throw new Error(`${label}: anatomía tab should stop protocol audio (mutual exclusion)`);
    }
    results.push(`${label} protocol ↔ anatomía audio exclusion OK`);
    await page.locator("#tab-espalda").click();
    await page.waitForTimeout(100);
    await page.locator("#protocol-card-list .q-card").first().waitFor();
  }

  const brokenImages = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll("img")];
    return imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src);
  });
  if (brokenImages.length) throw new Error(`${label}: broken images ${brokenImages.join(", ")}`);

  await page.locator("#tab-anatomia").click();
  await page.waitForTimeout(100);
  const hidden = await page.locator("#panel-espalda").getAttribute("hidden");
  if (hidden === null) throw new Error(`${label}: tab switch failed`);

  if (consoleErrors.length) throw new Error(`JS errors:\n${consoleErrors.join("\n")}`);

  await page.screenshot({
    path: `/opt/cursor/artifacts/verify-${label}.png`,
    fullPage: false,
  });
  await context.close();
}

async function run() {
  const results = [];
  assertAudioAssets(results);
  assertProtocolAudioAssets(results);
  const browser = await chromium.launch();
  const consoleErrors = [];

  await runViewport(browser, {
    label: "desktop-1280",
    viewport: { width: 1280, height: 800 },
    expectColsMin: 3,
    expectColsMax: 4,
    diagramMaxH: 145,
    results,
    consoleErrors,
  });

  await runViewport(browser, {
    label: "desktop-1440",
    viewport: { width: 1440, height: 900 },
    expectColsMin: 4,
    expectColsMax: 4,
    diagramMaxH: 145,
    results,
    consoleErrors,
  });

  await runViewport(browser, {
    label: "mobile-390",
    viewport: { width: 390, height: 844 },
    expectColsMin: 1,
    expectColsMax: 1,
    diagramMaxH: 145,
    results,
    consoleErrors,
  });

  await browser.close();
  console.log(results.join("\n"));
  console.log("OK");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});