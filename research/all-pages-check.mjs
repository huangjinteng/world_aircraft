import fs from "node:fs";
import { chromium } from "@playwright/test";

const base = process.env.ATLAS_URL ?? "http://127.0.0.1:4173";
const entries = JSON.parse(fs.readFileSync("src/generated/aircraft-index.json", "utf8"));
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
const errors = [];
page.on("pageerror", (error) => errors.push(`PAGEERROR ${error.message}`));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`CONSOLE ${message.text()}`);
});

const brokenByPage = [];
let checkedImages = 0;

for (const entry of entries) {
  await page.goto(`${base}/aircraft/${entry.id}`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("h1");
  await page.evaluate(() => {
    for (const image of document.querySelectorAll("img")) image.loading = "eager";
  });
  try {
    await page.waitForFunction(
      () => [...document.images].every((image) => image.complete),
      { timeout: 20_000 },
    );
  } catch {
    // The evaluation below records exactly which images did not load.
  }
  const result = await page.evaluate(() => {
    const images = [...document.querySelectorAll("img")];
    const broken = images
      .filter((image) => !image.complete || image.naturalWidth === 0)
      .map((image) => image.getAttribute("src"));
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
    const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
    return { count: images.length, broken, duplicateIds: [...new Set(duplicateIds)] };
  });
  checkedImages += result.count;
  if (result.broken.length > 0 || result.duplicateIds.length > 0) {
    brokenByPage.push({ id: entry.id, ...result });
  }
  process.stdout.write(".");
}

console.log(`\nchecked ${entries.length} detail pages, ${checkedImages} images, ${errors.length} browser errors`);
if (brokenByPage.length > 0) console.log(JSON.stringify(brokenByPage, null, 2));
if (errors.length > 0) console.log(errors.slice(0, 10).join("\n"));
await browser.close();
process.exitCode = brokenByPage.length > 0 || errors.length > 0 ? 1 : 0;
