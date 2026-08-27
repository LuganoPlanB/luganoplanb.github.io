import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, normalize, resolve } from "node:path";
import puppeteer from "puppeteer";
import { puppeteerLaunchOptions } from "./puppeteer-launch-options.mjs";

const buildDirectory = resolve(process.argv[2] || "dist");
const contract = JSON.parse(
  await readFile(new URL("../test/fixtures/homepage-content.json", import.meta.url), "utf8"),
);
const contentTypes = { ".css": "text/css", ".html": "text/html", ".jpg": "image/jpeg", ".js": "text/javascript", ".svg": "image/svg+xml" };

const server = createServer(async (request, response) => {
  const requestPath = new URL(request.url, "http://localhost").pathname;
  const filePath = resolve(buildDirectory, `.${normalize(requestPath === "/" ? "/index.html" : requestPath)}`);
  if (!filePath.startsWith(`${buildDirectory}/`)) return response.writeHead(403).end();
  try {
    const file = await stat(filePath).then(() => readFile(filePath));
    response.writeHead(200, { "content-type": contentTypes[extname(filePath)] || "application/octet-stream" }).end(file);
  } catch {
    response.writeHead(404).end();
  }
});

await new Promise((resolveServer) => server.listen(0, "127.0.0.1", resolveServer));
const port = server.address().port;
const url = `http://127.0.0.1:${port}/`;
const browser = await puppeteer.launch(puppeteerLaunchOptions());

try {
  const page = await browser.newPage();
  const consoleErrors = [];
  const failedRequests = [];
  const failedLocalResponses = [];
  page.on("console", (message) => message.type() === "error" && consoleErrors.push(message.text()));
  page.on("requestfailed", (request) => failedRequests.push(request.url()));
  page.on("response", (response) => {
    const resourceType = response.request().resourceType();
    if (
      response.url().startsWith(url) &&
      ["document", "stylesheet", "script", "image"].includes(resourceType) &&
      response.status() >= 400
    ) failedLocalResponses.push({ status: response.status(), type: resourceType, url: response.url() });
  });
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(url, { waitUntil: "networkidle0" });
  await page.evaluate(() => localStorage.removeItem("vitepress-theme-appearance"));
  await page.reload({ waitUntil: "networkidle0" });

  const rendered = await page.evaluate(() => ({
    text: document.body.textContent,
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content,
    colorScheme: document.querySelector('meta[name="color-scheme"]')?.content,
    favicon: document.querySelector('link[rel="icon"]')?.getAttribute("href"),
    sections: [...document.querySelectorAll("main section")].map((section) => section.id || section.getAttribute("aria-labelledby")),
    image: document.querySelector(".site-hero__image img") && { src: document.querySelector(".site-hero__image img").src, alt: document.querySelector(".site-hero__image img").alt },
    preload: document.querySelector('link[rel="preload"][as="image"]')?.href,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    toggle: document.querySelector("[data-planb-theme-toggle]") && { label: document.querySelector("[data-planb-theme-toggle]").getAttribute("aria-label"), target: document.querySelector("[data-planb-theme-toggle]").dataset.themeTarget, checked: document.querySelector("[data-planb-theme-toggle]").getAttribute("aria-checked") },
    links: [...document.querySelectorAll("a")].map((link) => ({ label: link.textContent.trim(), href: link.getAttribute("href") })),
    composition: {
      purposes: document.querySelectorAll(".site-purpose-item").length,
      pillars: document.querySelectorAll(".planb-card").length,
      safeguards: document.querySelectorAll(".planb-logo-card").length,
      timeline: document.querySelectorAll(".planb-timeline__item").length,
      publications: document.querySelectorAll(".planb-publication-card").length,
      software: document.querySelectorAll(".planb-software-card").length,
      callout: document.querySelectorAll(".site-callout").length,
    },
  }));

  assert.equal(rendered.title, contract.title);
  assert.equal(rendered.description, contract.description);
  assert.equal(rendered.colorScheme, contract.colorScheme);
  assert.equal(rendered.favicon, contract.favicon);
  assert.deepEqual(rendered.sections, ["mandate", "pillars", "safeguards-title", "working-loop-title", "public-work", "software", "contribute-title"]);
  const heroAssetStem = contract.regions[1].image.source.replace(/\.[^.]+$/, "");
  assert.ok(rendered.image.src.includes(heroAssetStem));
  assert.equal(rendered.image.alt, contract.regions[1].image.alt);
  assert.ok(rendered.preload.includes(heroAssetStem));
  assert.equal(rendered.overflow, false);
  assert.equal(rendered.toggle.target, "dark");
  assert.equal(rendered.toggle.label, "Switch to dark mode");
  assert.equal(rendered.toggle.checked, "false");
  assert.deepEqual(rendered.composition, { purposes: 4, pillars: 5, safeguards: 3, timeline: 4, publications: 2, software: 4, callout: 1 });
  assert.doesNotMatch(rendered.text, /placeholder|coming soon/i);

  const normalizedText = rendered.text.replace(/\s+/g, " ").trim();
  for (const region of contract.regions) {
    for (const copy of region.copy) {
      assert.ok(normalizedText.includes(copy.replace(/\s+/g, " ").trim()), `missing ${region.id} copy: ${copy}`);
    }
  }
  const renderedLinks = rendered.links.filter((link) => link.label);
  let contractLinkIndex = 0;
  for (const link of renderedLinks) {
    const expected = contract.links[contractLinkIndex];
    if (expected && link.label === expected.label && link.href === expected.href) contractLinkIndex += 1;
  }
  assert.equal(contractLinkIndex, contract.links.length, "rendered anchors must retain every ordered contract link");

  await page.keyboard.press("Tab");
  assert.ok(await page.evaluate(() => document.activeElement?.matches("a, button")), "first focus target must be interactive");
  await page.click("[data-planb-theme-toggle]");
  await page.reload({ waitUntil: "networkidle0" });
  const restoredTheme = await page.evaluate(() => ({
    rootTheme: document.documentElement.dataset.theme,
    stored: localStorage.getItem("vitepress-theme-appearance"),
    target: document.querySelector("[data-planb-theme-toggle]").dataset.themeTarget,
    label: document.querySelector("[data-planb-theme-toggle]").getAttribute("aria-label"),
    checked: document.querySelector("[data-planb-theme-toggle]").getAttribute("aria-checked"),
  }));
  assert.deepEqual(restoredTheme, { rootTheme: "dark", stored: "dark", target: "light", label: "Switch to light mode", checked: "true" });
  assert.deepEqual(consoleErrors, []);
  assert.deepEqual(failedRequests.filter((requestUrl) => requestUrl.startsWith(url)), []);
  assert.deepEqual(failedLocalResponses, [], `failed local responses: ${JSON.stringify(failedLocalResponses)}`);
  console.log(JSON.stringify({ contract: "rendered", url, regions: contract.regions.length, links: contract.links.length }));
} finally {
  await browser.close();
  await new Promise((resolveServer) => server.close(resolveServer));
}
