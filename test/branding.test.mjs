import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const guide = await readFile(new URL("../docs/branding/index.md", import.meta.url), "utf8");
const config = await readFile(new URL("../docs/.vitepress/config.mjs", import.meta.url), "utf8");
const home = await readFile(new URL("../docs/.vitepress/theme/components/HomePage.vue", import.meta.url), "utf8");
const release = await readFile(new URL("../scripts/check-production-release.mjs", import.meta.url), "utf8");

test("brand guide is a first-class VitePress route", () => {
  assert.match(config, /text: "Brand guide", link: "\/branding\/"/);
  assert.match(home, /href="\/branding\/">Brand guide/);
  assert.match(release, /"\/branding\/"/);
});

test("brand guide retains the canonical visual and verbal system", () => {
  for (const requirement of [
    "the Civic Digital Commons", "white commons, one signal", "weight before ornament",
    "Photography and generated images", "Icons and marks", "Voice and content",
    "No bunker language", "Reusable maker brief",
  ]) assert.match(guide, new RegExp(requirement, "i"));

  for (const color of ["#082952", "#4f97e9", "#ffb604", "#fffefa", "#030b20", "#23f5ff", "#7468ff", "#ff5db1"]) {
    assert.match(guide, new RegExp(color));
  }
});

test("brand guide uses semantic Markdown and VitePress's copyable maker brief", () => {
  assert.equal((guide.match(/^# /gm) || []).length, 1);
  assert.match(guide, /```text\nPlan B Foundation brand brief/);
  assert.match(guide, /!\[Aerial view of central Lugano/);
  assert.doesNotMatch(guide, /^#### /m);
});
