import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { evaluateFileBudget, FILE_BUDGETS, main } from "./check-doc-budgets.mjs";

// Every test below works on synthetic sizes or a throwaway temp directory
// outside the repository — never on the real README.md, docs/START.md, or
// AGENTS.md.

describe("evaluateFileBudget", () => {
  const budget = () => ({ path: "example.md", limitBytes: 100, reason: "it is a test budget." });

  it("passes a file under its budget", () => {
    expect(evaluateFileBudget({ ...budget(), sizeBytes: 99 })).toEqual([]);
  });

  it("passes a file exactly at its budget", () => {
    expect(evaluateFileBudget({ ...budget(), sizeBytes: 100 })).toEqual([]);
  });

  it("goes red for a file over its budget, naming the file, size, limit, reason, and remedy", () => {
    const failures = evaluateFileBudget({ ...budget(), sizeBytes: 101 });
    expect(failures).toHaveLength(1);
    expect(failures[0]).toContain("example.md");
    expect(failures[0]).toContain("101 bytes");
    expect(failures[0]).toContain("100-byte budget");
    expect(failures[0]).toContain("it is a test budget.");
    expect(failures[0]).toMatch(/do not raise the limit/i);
  });

  it.each(FILE_BUDGETS)("goes red for the real $path budget when one byte over", (real) => {
    const failures = evaluateFileBudget({ ...real, sizeBytes: real.limitBytes + 1 });
    expect(failures).toHaveLength(1);
    expect(failures[0]).toContain(real.path);
    expect(failures[0]).toContain(String(real.limitBytes));
  });
});

describe("main, against temp copies (never the real docs)", () => {
  let tempRoot;

  afterEach(() => {
    if (tempRoot) rmSync(tempRoot, { recursive: true, force: true });
    tempRoot = undefined;
  });

  function writeFixture({ readmeBytes, startBytes, agentsBytes }) {
    tempRoot = mkdtempSync(join(tmpdir(), "lego-doc-budgets-test-"));
    mkdirSync(join(tempRoot, "docs"), { recursive: true });
    writeFileSync(join(tempRoot, "README.md"), "x".repeat(readmeBytes));
    writeFileSync(join(tempRoot, "docs", "START.md"), "x".repeat(startBytes));
    writeFileSync(join(tempRoot, "AGENTS.md"), "x".repeat(agentsBytes));
    return tempRoot;
  }

  it("goes red end-to-end when every real budget is exceeded via a temp copy", () => {
    const repoRoot = writeFixture({
      readmeBytes: FILE_BUDGETS[0].limitBytes + 1,
      startBytes: FILE_BUDGETS[1].limitBytes + 1,
      agentsBytes: FILE_BUDGETS[2].limitBytes + 1,
    });
    const result = main({ repoRoot });
    expect(result.exitCode).toBe(1);
    expect(result.failures).toHaveLength(3);
    expect(result.failures.some((f) => f.includes("README.md"))).toBe(true);
    expect(result.failures.some((f) => f.includes("START.md"))).toBe(true);
    expect(result.failures.some((f) => f.includes("AGENTS.md"))).toBe(true);
  });

  it("passes end-to-end via a temp copy when every real budget is met", () => {
    const repoRoot = writeFixture({
      readmeBytes: FILE_BUDGETS[0].limitBytes,
      startBytes: FILE_BUDGETS[1].limitBytes,
      agentsBytes: FILE_BUDGETS[2].limitBytes,
    });
    const result = main({ repoRoot });
    expect(result.exitCode).toBe(0);
    expect(result.failures).toEqual([]);
  });

  it("reports a missing budgeted file by name instead of throwing", () => {
    tempRoot = mkdtempSync(join(tmpdir(), "lego-doc-budgets-test-"));
    mkdirSync(join(tempRoot, "docs"), { recursive: true });
    // README.md, docs/START.md, and AGENTS.md are all left absent on purpose.
    const result = main({ repoRoot: tempRoot });
    expect(result.exitCode).toBe(1);
    expect(result.failures.some((f) => f.includes("README.md") && f.includes("missing"))).toBe(
      true,
    );
  });
});

describe("main, against the real repository", () => {
  it("currently passes its own gate", () => {
    // This is the one assertion here that touches real files, and it is
    // read-only: it proves the docs this task just edited actually fit the
    // budgets it just introduced, the same way `npm run docs:budget` would.
    const result = main();
    expect(result.failures).toEqual([]);
    expect(result.exitCode).toBe(0);
  });
});
