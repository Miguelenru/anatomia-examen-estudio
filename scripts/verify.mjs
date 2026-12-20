import { chromium, devices } from "playwright";

const BASE = process.env.BASE_URL || "http://127.0.0.1:8080";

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
  if (!lbl1.includes("Ver claves")) throw new Error(`${label}: expected Ver claves after step 1, got ${lbl1}`);

  if (await card.evaluate((el) => el.classList.contains("is-flipped"))) {
    throw new Error(`${label}: hint click must not flip card`);
  }

  await hintBtn.click();
  if ((await hintText.count()) !== 1) throw new Error(`${label}: hint step 2 text missing`);
  const lbl2 = (await hintBtn.innerText()).trim();
  if (!lbl2.includes("Ocultar")) throw new Error(`${label}: expected Ocultar after step 2, got ${lbl2}`);

  await hintBtn.click();
  if ((await panel.getAttribute("class"))?.includes("visible")) {
    throw new Error(`${label}: hint step 3 should hide panel`);
  }
  const lbl0 = (await hintBtn.innerText()).trim();
  if (!lbl0.includes("Ver iconos")) throw new Error(`${label}: expected Ver iconos after reset, got ${lbl0}`);

  if (await card.evaluate((el) => el.classList.contains("is-flipped"))) {
    throw new Error(`${label}: hint cycle must leave card on front`);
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

async function run() {
  const browser = await chromium.launch();
  const results = [];

  for (const [label, contextOptions] of [
    ["desktop", {}],
    ["mobile", devices["iPhone 13"]],
  ]) {
    const context = await browser.newContext(contextOptions);
    const page = await context.newPage();
    const consoleErrors = [];
    page.on("pageerror", (err) => consoleErrors.push(`${label}: ${err.message}`));

    await page.goto(`${BASE}/#anatomia`, { waitUntil: "domcontentloaded" });

    const cards = page.locator("#anatomy-card-list .q-card.flashcard");
    await cards.first().waitFor();
    const countA = await cards.count();
    if (countA !== 29) throw new Error(`${label}: expected 29 anatomy flashcards, got ${countA}`);
    results.push(`${label} anatomía: ${countA} flashcards`);

    await assertHintCycle(page, cards.first(), `${label} anatomía`);
    await assertAnatomyFlip(cards.first(), `${label} anatomía flip`);

    const planosCard = page.locator('.q-card[data-id="a01"]');
    await planosCard.locator("[data-hint]").click();
    const planosHtml = await planosCard.locator(".hint-icons").innerHTML();
    if (planosHtml.includes("🌀") || planosHtml.includes("🪞")) {
      throw new Error(`${label}: planos card still has old confusing icons`);
    }
    if (!planosHtml.includes("✂️")) throw new Error(`${label}: planos missing transversal scissors icon`);

    await page.locator("#btn-show-all-a").click();
    await page.waitForTimeout(500);
    await page.evaluate(async () => {
      const cards = [...document.querySelectorAll("#anatomy-card-list .flashcard")];
      for (const c of cards) {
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

    const maxDiagramH = label === "mobile" ? 221 : 261;
    const diagramSizing = await page.evaluate((limit) => {
      const imgs = [...document.querySelectorAll("#anatomy-card-list .study-diagram")];
      const oversize = imgs.filter((img) => img.getBoundingClientRect().height > limit + 2);
      return oversize.length;
    }, maxDiagramH);
    if (diagramSizing > 0) {
      throw new Error(`${label}: ${diagramSizing} anatomy diagrams exceed compact max-height`);
    }

    await page.locator("#btn-hide-all-a").click();
    await page.waitForTimeout(200);

    await page.goto(`${BASE}/#espalda`, { waitUntil: "domcontentloaded" });
    const pcards = page.locator("#protocol-card-list .q-card");
    await pcards.first().waitFor();
    const countP = await pcards.count();
    if (countP !== 34) throw new Error(`${label}: expected 34 protocol fichas, got ${countP}`);
    results.push(`${label} protocolo: ${countP} fichas`);

    const protocolFlash = await page.locator("#protocol-card-list .flashcard").count();
    if (protocolFlash !== 0) throw new Error(`${label}: protocol must not use flip cards, got ${protocolFlash}`);

    await assertHintCycle(page, pcards.first(), `${label} protocolo`);

    const brokenImages = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll("img")];
      return imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src);
    });
    if (brokenImages.length) throw new Error(`${label}: broken images ${brokenImages.join(", ")}`);

    await page.locator("#tab-anatomia").click();
    await page.waitForTimeout(100);
    const hidden = await page.locator("#panel-espalda").getAttribute("hidden");
    if (hidden === null) throw new Error(`${label}: tab switch failed`);

    const protocolIcons = await page.evaluate(() => {
      const protocolCards = [...document.querySelectorAll("#protocol-card-list .q-card")];
      return protocolCards.filter((c) => c.querySelector(".card-icon")?.textContent?.trim()).length;
    });
    if (protocolIcons !== 34) throw new Error(`${label}: expected 34 protocol card icons, got ${protocolIcons}`);

    if (consoleErrors.length) throw new Error(`JS errors:\n${consoleErrors.join("\n")}`);

    await page.screenshot({
      path: `/opt/cursor/artifacts/verify-${label}.png`,
      fullPage: false,
    });
    await context.close();
  }

  await browser.close();
  console.log(results.join("\n"));
  console.log("OK");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});