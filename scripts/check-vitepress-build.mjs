import { access, readFile } from "node:fs/promises";

const output = new URL("../docs/.vitepress/dist/index.html", import.meta.url);
const favicon = new URL("../docs/.vitepress/dist/favicon.svg", import.meta.url);

await access(favicon);

const html = await readFile(output, "utf8");

for (const expected of [
  "Digital sovereignty and resilience | Plan B Foundation",
  "Plan B Foundation advances Lugano",
  'href="/favicon.svg"',
  "color-scheme",
]) {
  if (!html.includes(expected)) throw new Error(`VitePress output is missing ${expected}`);
}

if (/href="(?:\.\.\/)+/.test(html)) {
  throw new Error("VitePress output has an unexpected relative asset URL");
}

console.log("VitePress output metadata and favicon verified.");
