import { chromium, devices } from "playwright";

const BASE = process.env.BASE_URL || "http://127.0.0.1:8080";

async function run() {
  const browser = await chromium.launch();
  const results = [];

  for (const [label, contextOptions] of [
    ["desktop", {}],
    ["mobile", devices["iPhone 13"]],
  ]) {
    const context = await browser.newContext(contextOptions);
    const page = await context.newPage();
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

    const hint = cards.first().locator("[data-hint]");
    await hint.click();
    await hint.click();
    const hintText = await cards.first().locator(".hint-text").count();
    if (hintText !== 1) throw new Error(`${label}: hint level 2 failed`);

    await page.locator("#btn-hide-all-a").click();
    await page.locator("#btn-show-all-a").click();

    await page.goto(`${BASE}/#espalda`, { waitUntil: "networkidle" });
    const pcards = page.locator("#protocol-card-list .q-card");
    await pcards.first().waitFor();
    const countP = await pcards.count();
    if (countP !== 34) throw new Error(`${label}: expected 34 protocol fichas, got ${countP}`);
    results.push(`${label} protocolo: ${countP} fichas`);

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
  console.log(results.join("\n"));
  console.log("OK");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});