import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const homepageContract = JSON.parse(
  await readFile(new URL("./fixtures/homepage-content.json", import.meta.url), "utf8"),
);

const mainSource = await readFile(new URL("../src/main.js", import.meta.url), "utf8");
const indexSource = await readFile(new URL("../index.html", import.meta.url), "utf8");
const themeDomainSource = await readFile(
  new URL("../src/theme/domain.js", import.meta.url),
  "utf8",
);
const themeStyleSource = await readFile(
  new URL("../src/theme/theme.css", import.meta.url),
  "utf8",
);

test("site owns substantive foundation content rather than placeholder copy", () => {
  assert.match(mainSource, /Digital sovereignty, built in the public interest/);
  assert.match(mainSource, /A city that can govern its digital future/);
  assert.match(mainSource, /Lugano Improvement Proposals/);
  assert.doesNotMatch(mainSource, /coming soon|placeholder|example\.com/i);
  assert.doesNotMatch(indexSource, /placeholder/i);
});

test("homepage content contract is complete and internally consistent", () => {
  const expectedRegionOrder = [
    "site-header", "hero", "mandate", "pillars", "safeguards", "working-loop",
    "public-work", "software", "contribute", "footer",
  ];
  assert.deepEqual(homepageContract.regions.map(({ id }) => id), expectedRegionOrder);
  assert.equal(new Set(homepageContract.regions.map(({ id }) => id)).size, homepageContract.regions.length);

  for (const region of homepageContract.regions) {
    assert.ok(region.heading.trim(), `${region.id} needs a heading`);
    assert.ok(region.copy.length, `${region.id} needs substantive copy`);
    assert.ok(region.copy.every((copy) => copy.trim()), `${region.id} has empty copy`);
  }

  for (const { label, href } of homepageContract.links) {
    assert.ok(label.trim());
    assert.ok(href === "/" || href.startsWith("#") || /^https:\/\//.test(href), `${href} must be a site root, anchor, or HTTPS`);
    if (href.startsWith("https://")) assert.match(href, /^https:\/\/plan-b\.foundation(?:\/|$)/);
  }

  assert.equal(homepageContract.title, "Digital sovereignty and resilience | Plan B Foundation");
  assert.match(homepageContract.description, /digital sovereignty and resilience/i);
  assert.equal(homepageContract.favicon, "/favicon.svg");
});

test("site-specific styles load after the shared theme", () => {
  assert.ok(
    mainSource.indexOf('import "./theme/theme.css";') <
      mainSource.indexOf('import "./style.css";'),
  );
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
    "Open",
    "Safe",
    "Scale",
  ]) {
    assert.match(mainSource, new RegExp(narrative));
  }

  assert.match(mainSource, /Learn, experiment, participate/);
  assert.match(mainSource, /Replicate what works/);
  assert.match(mainSource, /Lugano Improvement Proposals/);
  assert.match(mainSource, /Technology Radar/);
  assert.match(mainSource, /SwissLedger Foundry/);
  assert.match(mainSource, /Replicore/);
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
  ]) {
    assert.match(mainSource, new RegExp(`https://plan-b\\.foundation/${repository}`));
  }

  assert.doesNotMatch(mainSource, /https?:\/\/(?:www\.)?github\.com\/LuganoPlanB/i);
  assert.doesNotMatch(themeDomainSource, /https?:\/\/(?:www\.)?github\.com\/LuganoPlanB/i);
  assert.doesNotMatch(mainSource, /https?:\/\/luganoplanb\.github\.io/i);
});

test("primary navigation and safeguard labels remain usable", () => {
  assert.match(mainSource, /action: \{ label: "Understand the work", href: "#mandate" \}/);
  assert.match(mainSource, /<section class="planb-panel site-projects" id="software">/);

  for (const label of ["Open", "Safe", "Scale"]) {
    assert.match(mainSource, new RegExp(`<h3 class="planb-logo-mark">${label}</h3>`));
  }

  assert.doesNotMatch(mainSource, /<div class="planb-logo-mark" aria-hidden="true">(?:Open|Safe|Scale)<\/div>/);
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

test("site layout supports a civic image set and a lead project", () => {
  assert.match(mainSource, /const heroImages = \[/);
  assert.match(mainSource, /function createSiteHero\(headerContent, images\)/);
  assert.match(mainSource, /class="planb-software-grid site-project-grid"/);
  assert.match(mainSource, /class="site-purpose-grid"/);
});

test("project stories lead with civic purpose and name their destinations", () => {
  for (const label of ["Public need", "Civic value", "Technical approach"]) {
    assert.match(mainSource, new RegExp(`<dt>${label}</dt>`));
  }

  for (const action of [
    "Explore SwissLedger Foundry",
    "Explore Merkle contracts",
    "Explore AnonSet contracts",
    "Explore Replicore",
  ]) {
    assert.match(mainSource, new RegExp(`>${action}</a>`));
  }

  assert.doesNotMatch(mainSource, />View project</);
  assert.doesNotMatch(mainSource, /City's Operating System/);
});

test("vendored theme preserves accessible interaction and reflow contracts", () => {
  assert.match(themeStyleSource, /--planb-color-focus: var\(--planb-color-neon-violet\)/);
  assert.match(themeStyleSource, /outline: 2px solid var\(--planb-color-focus\)/);
  assert.match(themeStyleSource, /minmax\(min\(18rem, 100%\), 1fr\)/);
  assert.match(themeStyleSource, /\.planb-site-nav a \{[\s\S]*?min-width: 2\.75rem/);
  assert.match(themeStyleSource, /\.planb-button-link \{[\s\S]*?min-height: 2\.75rem/);
  assert.match(themeStyleSource, /\.planb-footer__nav a \{[\s\S]*?min-height: 2\.75rem/);
  assert.match(themeStyleSource, /\.planb-page-shell \{[\s\S]*?overflow-wrap: anywhere/);
  assert.doesNotMatch(themeStyleSource, /outline: 2px solid var\(--planb-color-neon-cyan\)/);
});
