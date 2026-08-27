import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, normalize, resolve } from "node:path";
import axe from "axe-core";
import puppeteer from "puppeteer";
import { puppeteerLaunchOptions } from "./puppeteer-launch-options.mjs";

const output = resolve(process.argv[2] || "docs/.vitepress/dist");
const mime = { ".css": "text/css", ".html": "text/html", ".js": "text/javascript", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };
const fileFor = async (pathname) => {
  const candidate = resolve(output, `.${normalize(pathname === "/" ? "/index.html" : pathname)}`);
  if (!candidate.startsWith(`${output}/`)) return null;
  for (const name of [candidate, `${candidate}.html`, `${candidate}/index.html`]) {
    try { if ((await stat(name)).isFile()) return name; } catch {}
  }
  return null;
};
const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  const file = await fileFor(pathname);
  if (!file) return response.writeHead(404).end();
  response.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" }).end(await readFile(file));
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch(puppeteerLaunchOptions());
try {
  const pages = ["/", "/foundation/", "/projects/", "/publications/", "/participate/", "/branding/", "/404.html"];
  const checkedInternalUrls = new Set();
  for (const width of [1440, 768, 390]) {
    for (const route of pages) {
      const page = await browser.newPage();
      const errors = [];
      const failures = [];
      page.on("console", (message) => {
        if (message.type() === "error" && message.location().url !== "chrome-error://chromewebdata/") errors.push(message.text());
      });
      page.on("response", (response) => response.url().startsWith(origin) && response.status() >= 400 && failures.push(response.url()));
      await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
      await page.goto(`${origin}${route}`, { waitUntil: "networkidle0" });
      await page.evaluate(axe.source);
      const violations = await page.evaluate(async () => (await axe.run(document)).violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) })));
      assert.deepEqual(violations, [], `${route} has accessibility violations at ${width}px`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false, `${route} overflows at ${width}px`);
      assert.deepEqual(errors, [], `${route} console errors at ${width}px`);
      assert.deepEqual(failures, [], `${route} failed local assets at ${width}px`);
      if (width === 1440) {
        const internalTargets = await page.evaluate((siteOrigin) => [...document.querySelectorAll("a[href]")]
          .map((link) => new URL(link.href, location.href))
          .filter((url) => url.origin === siteOrigin)
          .map((url) => `${url.pathname}${url.hash}`), origin);
        for (const target of internalTargets) checkedInternalUrls.add(target);
      }
      await page.close();
    }
  }

  const crawl = await browser.newPage();
  const targetsByPath = new Map();
  for (const target of checkedInternalUrls) {
    const url = new URL(target, origin);
    const anchors = targetsByPath.get(url.pathname) || new Set();
    if (url.hash) anchors.add(decodeURIComponent(url.hash.slice(1)));
    targetsByPath.set(url.pathname, anchors);
  }
  for (const [pathname, anchors] of targetsByPath) {
    const response = await crawl.goto(`${origin}${pathname}`, { waitUntil: "networkidle0" });
    assert.ok(response?.ok(), `${pathname} must resolve successfully`);
    for (const id of anchors) assert.equal(await crawl.evaluate((anchorId) => Boolean(document.getElementById(anchorId)), id), true, `${pathname}#${id} must resolve its anchor`);
  }
  await crawl.close();

  const interaction = await browser.newPage();
  await interaction.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }, { name: "prefers-reduced-motion", value: "reduce" }]);
  await interaction.setViewport({ width: 1440, height: 900 });
  await interaction.goto(origin, { waitUntil: "networkidle0" });
  await interaction.evaluate(() => localStorage.removeItem("vitepress-theme-appearance"));
  await interaction.reload({ waitUntil: "networkidle0" });
  await interaction.keyboard.press("Tab");
  assert.equal(await interaction.evaluate(() => document.activeElement?.matches("a, button")), true, "keyboard focus enters an interactive control");
  await interaction.click("[data-planb-theme-toggle]");
  await interaction.goto(`${origin}/foundation/`, { waitUntil: "networkidle0" });
  assert.deepEqual(await interaction.evaluate(() => ({ stored: localStorage.getItem("vitepress-theme-appearance"), dark: document.documentElement.classList.contains("dark"), theme: document.documentElement.dataset.theme })), { stored: "dark", dark: true, theme: "dark" }, "appearance persists from home to document routes");
  await interaction.reload({ waitUntil: "networkidle0" });
  assert.equal(await interaction.evaluate(() => document.documentElement.classList.contains("dark") && document.documentElement.dataset.theme === "dark"), true, "appearance survives reload");
  await interaction.click(".DocSearch-Button");
  await interaction.waitForSelector("#localsearch-input");
  await interaction.type("#localsearch-input", "SwissLedger");
  await interaction.waitForSelector(".VPLocalSearchBox .result");
  assert.ok(await interaction.$(".VPLocalSearchBox .result"), "local search returns indexed content");
  await interaction.close();

  const mobile = await browser.newPage();
  await mobile.setViewport({ width: 390, height: 844 });
  await mobile.goto(`${origin}/foundation/`, { waitUntil: "networkidle0" });
  const menuButton = await mobile.$(".VPNavBarHamburger");
  assert.ok(menuButton, "mobile navigation button is available");
  await menuButton.click();
  await mobile.waitForSelector("#VPNavScreen");
  assert.equal(await mobile.evaluate(() => document.querySelector(".VPNavBarHamburger")?.getAttribute("aria-expanded")), "true", "mobile navigation opens");
  await mobile.addStyleTag({ content: "html { font-size: 200% !important; }" });
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false, "representative long page has no horizontal overflow at 200% text");
  await mobile.close();

  console.log(JSON.stringify({ release: "browser", routes: pages.length, viewports: 3, internalLinks: checkedInternalUrls.size, appearance: "persisted", search: "indexed", mobileNavigation: "opened", textScale: "200%" }));
} finally {
  await browser.close();
  await new Promise((done) => server.close(done));
}
