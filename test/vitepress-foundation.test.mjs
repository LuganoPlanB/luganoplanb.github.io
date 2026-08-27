import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const config = await readFile(new URL("../docs/.vitepress/config.mjs", import.meta.url), "utf8");
const theme = await readFile(new URL("../docs/.vitepress/theme/index.js", import.meta.url), "utf8");
const layout = await readFile(new URL("../docs/.vitepress/theme/Layout.vue", import.meta.url), "utf8");
const home = await readFile(new URL("../docs/.vitepress/theme/components/HomePage.vue", import.meta.url), "utf8");
const workflow = await readFile(new URL("../.github/workflows/deploy.yml", import.meta.url), "utf8");
const packageJson = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));

test("VitePress uses the root domain, current metadata, local search, and favicon", async () => {
  assert.match(config, /base:\s*"\/"/);
  assert.match(config, /cleanUrls:\s*true/);
  assert.match(config, /lang:\s*"en-US"/);
  assert.match(config, /title:\s*"Plan B Foundation"/);
  assert.match(config, /name:\s*"color-scheme", content:\s*"light dark"/);
  assert.match(config, /href:\s*"\/favicon\.svg"/);
  assert.match(config, /provider:\s*"local"/);
  assert.match(config, /outline:/);
  assert.match(config, /footer:/);
  for (const route of ["foundation", "projects", "publications", "participate"]) {
    assert.match(config, new RegExp(`text: "${route[0].toUpperCase()}${route.slice(1)}"`));
    assert.match(config, new RegExp(`link: "/${route}/"`));
  }
  assert.match(config, /text: "Brand guide", link: "\/branding\/"/);
  await access(new URL("../docs/public/favicon.svg", import.meta.url));
});

test("shared presentation loads before site-owned VitePress CSS", () => {
  const shared = theme.indexOf('import "lugano-planb-vite-theme/theme.css";');
  assert.ok(shared >= 0);
  assert.ok(shared < theme.indexOf('import "./custom.css";'));
  assert.ok(shared < theme.indexOf('import "./home.css";'));
});

test("the layout delegates documents to DefaultTheme and leaves VitePress as appearance authority", () => {
  assert.match(theme, /extends:\s*DefaultTheme/);
  assert.match(layout, /useData\(\)/);
  assert.match(layout, /isDark/);
  assert.match(layout, /document\.documentElement\.dataset\.theme/);
  assert.doesNotMatch(layout, /initializePlanBThemeToggle|localStorage/);
  assert.match(layout, /<DefaultTheme\.Layout v-else/);
  assert.match(layout, /<main class="planb-not-found"/);
  assert.match(layout, /frontmatter\['planb-home'\]/);
});

test("custom home routing is isolated and renders the preserved homepage", () => {
  assert.match(layout, /<HomePage v-if=/);
  assert.match(home, /homepage-content\.json/);
  assert.match(home, /useData\(\)/);
  assert.match(home, /data-planb-theme-toggle/);
  assert.match(home, /Learn more about the Foundation/);
  assert.match(home, /href="\/foundation\/"/);
});

test("custom home preserves the legacy semantic compositions", () => {
  for (const className of [
    "site-intro", "site-intro__note", "site-purpose-grid", "site-purpose-item",
    "planb-card", "planb-logo-grid", "planb-logo-card", "planb-timeline",
    "planb-timeline__item", "planb-publication-grid", "planb-publication-card",
    "site-project-grid", "planb-software-card", "planb-meta-list", "site-callout",
  ]) assert.match(home, new RegExp(`class="[^"]*${className}`), `${className} remains wired`);

  assert.match(home, /<ol class="planb-timeline"/);
  assert.match(home, /<article v-for=/);
  assert.match(home, /<dl class="planb-meta-list"/);
  assert.match(home, /width="1280" height="800"/);
});

test("document styling maps Plan B tokens without styling the custom homepage", async () => {
  const css = await readFile(new URL("../docs/.vitepress/theme/custom.css", import.meta.url), "utf8");
  assert.match(css, /--vp-font-family-base: var\(--planb-font-family/);
  assert.match(css, /--vp-c-bg: var\(--planb-color-canvas/);
  assert.match(css, /\.VPDoc \.content-container/);
  assert.match(css, /:focus-visible/);
  assert.doesNotMatch(css, /\.planb-home/);
});

test("Pages deployment enforces rendered semantic and browser release checks", () => {
  assert.match(workflow, /npx puppeteer browsers install chrome/);
  assert.match(workflow, /run: npm run test:release/);
  assert.match(packageJson.scripts["test:release"], /test:homepage-contract/);
  assert.match(packageJson.scripts["test:release"], /check-production-release/);
  assert.equal(packageJson.devDependencies.puppeteer, "25.9.0");
});
