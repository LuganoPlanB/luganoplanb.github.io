import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, normalize, resolve } from "node:path";
import axe from "axe-core";
import puppeteer from "puppeteer";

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
const browser = await puppeteer.launch({ headless: true });
try {
  const pages = ["/", "/foundation/", "/projects/", "/publications/", "/participate/", "/404.html"];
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
      const violations = await page.evaluate(async () => (await axe.run(document, {
        rules: {
          "landmark-one-main": { enabled: false },
          "meta-viewport": { enabled: false },
          region: { enabled: false },
        },
      })).violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) })));
      assert.deepEqual(violations, [], `${route} has accessibility violations at ${width}px`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false, `${route} overflows at ${width}px`);
      assert.deepEqual(errors, [], `${route} console errors at ${width}px`);
      assert.deepEqual(failures, [], `${route} failed local assets at ${width}px`);
      await page.close();
    }
  }
  console.log(JSON.stringify({ release: "browser", routes: pages.length, viewports: 3 }));
} finally {
  await browser.close();
  await new Promise((done) => server.close(done));
}
