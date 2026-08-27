/**
 * Keeps Chromium sandboxing enabled by default. GitHub-hosted CI runners do
 * not expose a usable Chrome sandbox, so only that explicit environment gets
 * the narrowly scoped launch escape hatch required by the release gates.
 */
export function puppeteerLaunchOptions(environment = process.env) {
  return {
    headless: true,
    ...(environment.CI ? { args: ["--no-sandbox"] } : {}),
  };
}
