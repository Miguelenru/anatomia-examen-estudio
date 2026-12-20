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
}

async function run() {
  const browser = await chromium.launch();
  const results = [];
  const jsErrors = [];

  for (const [label, contextOptions] of [
    ["desktop", {}],
    ["mobile", devices["iPhone 13"]],
  ]) {
    const context = await browser.newContext(contextOptions);
    const page = await context.newPage();
    page.on("pageerror", (err) => jsErrors.push(`${label}: ${err.message}`));

    await page.goto(`${BASE}/#anatomia`, { waitUntil: "networkidle" });

    const cards = page.locator("#anatomy-card-list .q-card");
    await cards.first().waitFor();
    const countA = await cards.count();
    if (countA !== 29) throw new Error(`${label}: expected 29 anatomy cards, got ${countA}`);
    results.push(`${label} anatomía: ${countA} tarjetas`);

    const firstReveal = cards.first().locator("[data-reveal]");
    await firstReveal.click();
    await page.waitForTimeout(200);
    const collapsed = await cards.first().locator(".answer-box.collapsed").count();
    if (collapsed !== 0) throw new Error(`${label}: reveal failed anatomy`);

    await assertHintCycle(page, cards.first(), `${label} anatomía`);

    const planosCard = page.locator('.q-card[data-id="a01"]');
    await planosCard.locator("[data-hint]").click();
    const planosHtml = await planosCard.locator(".hint-icons").innerHTML();
    if (planosHtml.includes("🌀") || planosHtml.includes("🪞")) {
      throw new Error(`${label}: planos card still has old confusing icons`);
    }
    if (!planosHtml.includes("✂️")) throw new Error(`${label}: planos missing transversal scissors icon`);

    await page.locator("#btn-hide-all-a").click();
    await page.locator("#btn-show-all-a").click();

    await page.goto(`${BASE}/#espalda`, { waitUntil: "networkidle" });
    const pcards = page.locator("#protocol-card-list .q-card");
    await pcards.first().waitFor();
    const countP = await pcards.count();
    if (countP !== 34) throw new Error(`${label}: expected 34 protocol fichas, got ${countP}`);
    results.push(`${label} protocolo: ${countP} fichas`);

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

    await page.screenshot({
      path: `/opt/cursor/artifacts/verify-${label}.png`,
      fullPage: false,
    });
    await context.close();
  }

  await browser.close();
  if (jsErrors.length) throw new Error(`JS errors:\n${jsErrors.join("\n")}`);
  console.log(results.join("\n"));
  console.log("OK");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});