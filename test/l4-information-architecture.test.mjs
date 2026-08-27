import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const readDoc = (path) => readFile(new URL(`../docs/${path}`, import.meta.url), "utf8");

test("Foundation and participation routes retain the homepage mandate, pillars, safeguards, and working loop", async () => {
  const [foundation, participate] = await Promise.all([
    readDoc("foundation/index.md"),
    readDoc("participate/index.md"),
  ]);

  for (const copy of [
    "A city that can govern its digital future",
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
  ]) assert.match(foundation, new RegExp(copy));

  for (const copy of ["Learn", "Test", "Hack", "Scale", "Start with a proposal"]) {
    assert.match(participate, new RegExp(copy));
  }
  assert.match(participate, /https:\/\/plan-b\.foundation\/LIPs/);
});

test("information architecture routes have one H1 and sequential Markdown headings", async () => {
  for (const path of ["foundation/index.md", "participate/index.md", "projects/index.md", "publications/index.md"]) {
    const source = await readDoc(path);
    assert.equal((source.match(/^# /gm) || []).length, 1, `${path} has exactly one H1`);
    assert.doesNotMatch(source, /^#### /m, `${path} does not skip heading levels`);
  }
});

test("projects and knowledge routes use authoritative Foundation destinations", async () => {
  const [projects, publications] = await Promise.all([
    readDoc("projects/index.md"),
    readDoc("publications/index.md"),
  ]);
  for (const project of [
    "Lugano Improvement Proposals",
    "Technology Radar",
    "SwissLedger Foundry",
    "Merkle contracts",
    "AnonSet contracts",
    "Replicore",
  ]) assert.match(projects, new RegExp(project));

  for (const destination of [
    "LIPs",
    "tech-radar",
    "swissledger-foundry",
    "swissledger-merkle",
    "swissledger-anonset",
    "replicore",
  ]) assert.match(projects, new RegExp(`https://plan-b\\.foundation/${destination}`));
  assert.match(publications, /https:\/\/plan-b\.foundation\/LIPs/);
  assert.match(publications, /https:\/\/plan-b\.foundation\/tech-radar/);
  assert.doesNotMatch(`${projects}\n${publications}`, /github\.com\/LuganoPlanB/);
});
