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
    const consoleErrors = [];
    page.on("pageerror", (err) => consoleErrors.push(String(err)));
    await page.goto(`${BASE}/#anatomia`, { waitUntil: "domcontentloaded" });

    const cards = page.locator("#anatomy-card-list .q-card");
    await cards.first().waitFor();
    const countA = await cards.count();
    if (countA !== 29) throw new Error(`${label}: expected 29 anatomy cards, got ${countA}`);
    results.push(`${label} anatomía: ${countA} tarjetas`);

    await page.locator("#btn-show-all-a").click();
    await page.waitForTimeout(300);

    const imgOk = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll("#anatomy-card-list .answer-figure img")];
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

    const hint = cards.first().locator("[data-hint]");
    await hint.click();
    await hint.click();
    const hintText = await cards.first().locator(".hint-text").count();
    if (hintText !== 1) throw new Error(`${label}: hint level 2 failed`);

    await page.locator("#btn-hide-all-a").click();
    await page.locator("#btn-show-all-a").click();

    await page.goto(`${BASE}/#espalda`, { waitUntil: "domcontentloaded" });
    const pcards = page.locator("#protocol-card-list .q-card");
    await pcards.first().waitFor();
    const countP = await pcards.count();
    if (countP !== 34) throw new Error(`${label}: expected 34 protocol fichas, got ${countP}`);
    results.push(`${label} protocolo: ${countP} fichas`);

    await page.locator("#tab-anatomia").click();
    await page.waitForTimeout(100);
    const hidden = await page.locator("#panel-espalda").getAttribute("hidden");
    if (hidden === null) throw new Error(`${label}: tab switch failed`);

    const protocolIcons = await page.evaluate(() => {
      const cards = [...document.querySelectorAll("#protocol-card-list .q-card")];
      return cards.filter((c) => c.querySelector(".card-icon")?.textContent?.trim()).length;
    });
    if (protocolIcons !== 34) throw new Error(`${label}: expected 34 protocol card icons, got ${protocolIcons}`);

    if (consoleErrors.length) throw new Error(`${label}: JS errors: ${consoleErrors.join("; ")}`);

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