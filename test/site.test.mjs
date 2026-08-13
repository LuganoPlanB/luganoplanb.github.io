import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const mainSource = await readFile(new URL("../src/main.js", import.meta.url), "utf8");
const indexSource = await readFile(new URL("../index.html", import.meta.url), "utf8");
const themeDomainSource = await readFile(
  new URL("../src/theme/domain.js", import.meta.url),
  "utf8",
);

test("site owns substantive foundation content rather than placeholder copy", () => {
  assert.match(mainSource, /Digital sovereignty, built in the public interest/);
  assert.match(mainSource, /Lugano is the Living Lab/);
  assert.match(mainSource, /Lugano Improvement Proposals/);
  assert.doesNotMatch(mainSource, /coming soon|placeholder|example\.com/i);
  assert.doesNotMatch(indexSource, /placeholder/i);
});

test("site reflects the Phase II purpose, pillars, and implementation safeguards", () => {
  for (const narrative of [
    "Sovereign infrastructure",
    "Research and innovation",
    "A digital real economy",
    "Resilience by design",
    "Institutional infrastructure",
    "Digital trade and commodities",
    "Sovereign digital identity",
    "Local AI and autonomous agents",
    "A resilient digital city",
    "Open and interoperable",
    "Secure and private",
    "Transparent and accountable",
    "Ethical and sustainable",
  ]) {
    assert.match(mainSource, new RegExp(narrative));
  }

  assert.match(mainSource, /Learn, experiment, participate/);
  assert.match(mainSource, /Replicate what works/);
  assert.match(mainSource, /Education and applied research/);
  assert.match(mainSource, /Plan ₿ Forum/);
  assert.match(mainSource, /Digital Survival Kit/);
  assert.match(mainSource, /Platform\s+Literacy Guide/);
  assert.match(mainSource, /Digital Pact/);
  assert.match(indexSource, /digital sovereignty and resilience/i);
});

test("site links the Plan B project portfolio through the foundation domain", () => {
  for (const repository of [
    "LIPs",
    "tech-radar",
    "swissledger-foundry",
    "swissledger-merkle",
    "swissledger-anonset",
    "replicore",
    "vite-theme",
  ]) {
    assert.match(mainSource, new RegExp(`https://plan-b\\.foundation/${repository}`));
  }

  assert.doesNotMatch(mainSource, /https?:\/\/(?:www\.)?github\.com\/LuganoPlanB/i);
  assert.doesNotMatch(themeDomainSource, /https?:\/\/(?:www\.)?github\.com\/LuganoPlanB/i);
  assert.doesNotMatch(mainSource, /https?:\/\/luganoplanb\.github\.io/i);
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
