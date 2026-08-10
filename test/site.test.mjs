import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const mainSource = await readFile(new URL("../src/main.js", import.meta.url), "utf8");
const indexSource = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("site owns substantive foundation content rather than placeholder copy", () => {
  assert.match(mainSource, /Open infrastructure for civic experiments/);
  assert.match(mainSource, /Civic hacking/);
  assert.match(mainSource, /Smart city tools/);
  assert.match(mainSource, /Lugano Improvement Proposals/);
  assert.doesNotMatch(mainSource, /coming soon|placeholder|example\.com/i);
  assert.doesNotMatch(indexSource, /placeholder/i);
});

test("site gathers the documented Plan B project portfolio", () => {
  for (const repository of [
    "LIPs",
    "tech-radar",
    "swissledger-foundry",
    "swissledger-merkle",
    "swissledger-anonset",
    "replicore",
    "vite-theme",
  ]) {
    assert.match(mainSource, new RegExp(`https://github\\.com/LuganoPlanB/${repository}`));
  }
});

test("site uses complete theme chrome and content patterns", () => {
  for (const helper of [
    "createPlanBSiteHeader",
    "createPlanBHeader",
    "createPlanBFooter",
    "createPlanBPageShell",
  ]) {
    assert.match(mainSource, new RegExp(helper));
  }

  for (const className of [
    "planb-grid",
    "planb-logo-grid",
    "planb-timeline",
    "planb-publication-grid",
    "planb-software-grid",
  ]) {
    assert.match(mainSource, new RegExp(className));
  }
});

test("document metadata prioritizes the CSS hero image", () => {
  assert.match(indexSource, /rel="preload"/);
  assert.match(indexSource, /front_hero_desktop_frame\.jpg/);
  assert.match(indexSource, /fetchpriority="high"/);
});
