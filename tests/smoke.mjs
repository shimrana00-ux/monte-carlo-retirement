import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.equal(await page.title(), "Monte Carlo Retirement Simulator | Eleanor Ridge");
  const first = await page.locator("#result").innerText();
  assert.match(first, /^\d{1,3}\.\d%$/);
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("#result").innerText(), first, "fixed seed should make identical inputs reproducible");

  await page.locator("#a").fill("1000000");
  await page.locator("#b").fill("5");
  await page.locator("#c").fill("0");
  await page.locator("#d").fill("10000");
  await page.locator("#e").fill("5");
  assert.equal(await page.locator("#result").innerText(), "100.0%");

  await page.locator("#a").fill("1000");
  await page.locator("#b").fill("0");
  await page.locator("#d").fill("1000");
  await page.locator("#e").fill("2");
  assert.equal(await page.locator("#result").innerText(), "0.0%");

  await page.locator("#e").fill("0");
  assert.equal(await page.locator("#result").innerText(), "Check inputs");
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#result").isVisible());
  console.log("Monte Carlo smoke test passed: reproducibility, certain-survival and certain-depletion cases, invalid horizon, and mobile visibility.");
} finally {
  await browser.close();
}
