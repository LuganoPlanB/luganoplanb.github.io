import test from "node:test";
import assert from "node:assert/strict";
import { puppeteerLaunchOptions } from "../scripts/puppeteer-launch-options.mjs";

test("Puppeteer keeps normal sandboxed defaults outside CI", () => {
  assert.deepEqual(puppeteerLaunchOptions({}), { headless: true });
});

test("Puppeteer disables the sandbox only when CI is explicitly set", () => {
  assert.deepEqual(puppeteerLaunchOptions({ CI: "true" }), {
    headless: true,
    args: ["--no-sandbox"],
  });
});
