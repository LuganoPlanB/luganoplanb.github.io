import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const brandingSource = await readFile(
  new URL("../src/branding.js", import.meta.url),
  "utf8",
);
const brandingStyleSource = await readFile(
  new URL("../src/branding.css", import.meta.url),
  "utf8",
);
const brandingHtmlSource = await readFile(
  new URL("../branding/index.html", import.meta.url),
  "utf8",
);
const viteConfigSource = await readFile(
  new URL("../vite.config.js", import.meta.url),
  "utf8",
);
const mainSource = await readFile(new URL("../src/main.js", import.meta.url), "utf8");

test("branding route is a first-class Vite page linked from the website", () => {
  assert.match(viteConfigSource, /branding: resolve\(import\.meta\.dirname, "branding\/index\.html"\)/);
  assert.match(brandingHtmlSource, /src="\/src\/branding\.js"/);
  assert.match(mainSource, /\{ label: "Brand guide", href: "\/branding\/" \}/);
});

test("brand guide documents the canonical visual and verbal system", () => {
  for (const requirement of [
    "The Civic Digital Commons",
    "White commons, one signal",
    "Weight before ornament",
    "Lightly layered. Gently rounded. Quietly tactile.",
    "Photography and generated images",
    "Icons and marks",
    "Voice and content",
    "No bunker language",
  ]) {
    assert.match(brandingSource, new RegExp(requirement.replaceAll(".", "\\.")));
  }

  for (const color of [
    "#082952",
    "#4f97e9",
    "#ffb604",
    "#fffefa",
    "#030b20",
    "#23f5ff",
    "#7468ff",
    "#ff5db1",
  ]) {
    assert.match(brandingSource, new RegExp(color));
  }
});

test("brand guide supplies an accessible reusable maker brief", () => {
  assert.match(brandingSource, /const llmBrief = `Plan B Foundation brand brief/);
  assert.match(brandingSource, /data-copy-brief/);
  assert.match(brandingSource, /navigator\.clipboard\.writeText\(llmBrief\)/);
  assert.match(brandingSource, /Copy failed — select the brief/);
  assert.match(brandingHtmlSource, /Impeccable design contract/);
});

test("brand guide retains responsive and focus contracts", () => {
  assert.match(brandingStyleSource, /@media \(max-width: 560px\)/);
  assert.match(brandingStyleSource, /\.branding-copy:focus-visible/);
  assert.match(brandingStyleSource, /outline: 2px solid var\(--planb-color-focus\)/);
  assert.doesNotMatch(brandingStyleSource, /overflow-x:\s*hidden/);
});
