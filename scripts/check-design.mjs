import { spawnSync } from "node:child_process";

const impeccableExecutable = process.platform === "win32"
  ? "node_modules/.bin/impeccable.cmd"
  : "node_modules/.bin/impeccable";
const targets = ["index.html", "branding/index.html", "src"];

/** Runs the pinned detector and returns every configured finding. */
function detectDesignIssues() {
  const result = spawnSync(impeccableExecutable, ["detect", "--json", ...targets], {
    encoding: "utf8",
  });

  if (result.error) {
    throw result.error;
  }

  if (result.stderr) {
    process.stderr.write(result.stderr);
  }

  if (result.stderr.includes("DEGRADED")) {
    throw new Error("Impeccable entered degraded parser mode.");
  }

  let findings;

  try {
    findings = JSON.parse(result.stdout);
  } catch (error) {
    throw new Error(`Impeccable returned invalid JSON: ${error.message}`);
  }

  if (result.status !== 0 && findings.length === 0) {
    throw new Error(`Impeccable exited with status ${result.status}.`);
  }

  return findings;
}

const findings = detectDesignIssues();

if (findings.length > 0) {
  console.error(JSON.stringify(findings, null, 2));
  console.error(`Impeccable found ${findings.length} design issue(s).`);
  process.exitCode = 1;
} else {
  console.log("Impeccable design test passed with full parser support.");
}
