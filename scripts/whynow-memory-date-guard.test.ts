import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Same condition as .github/workflows/digest.yml "Run digest" step (Why-now memory date guard).
 * ISO dates (YYYY-MM-DD) compare lexicographically in bash [[ < ]].
 */
function whynowMemoryEnabledForPacificDate(date: string): { memory: boolean; briefings: string | null } {
  const out = execFileSync(
    "bash",
    [
      "-c",
      `d="$1"; if [[ ! "$d" < "2026-12-06" && "$d" < "2026-12-20" ]]; then echo on; else echo off; fi`,
      "whynow-memory-date-guard",
      date,
    ],
    { encoding: "utf8" },
  ).trim();
  if (out !== "on") {
    return { memory: false, briefings: null };
  }
  return { memory: true, briefings: "7" };
}

describe("digest.yml whynow memory date guard (bash)", () => {
  it("keeps Why-now memory flags off on 2026-12-05 (baseline last day)", () => {
    expect(whynowMemoryEnabledForPacificDate("2026-12-05")).toEqual({
      memory: false,
      briefings: null,
    });
  });

  it("turns Why-now memory on from 2026-12-06 with briefings=7", () => {
    expect(whynowMemoryEnabledForPacificDate("2026-12-06")).toEqual({
      memory: true,
      briefings: "7",
    });
  });

  it("keeps Why-now memory on through 2026-12-19 (treatment last day)", () => {
    expect(whynowMemoryEnabledForPacificDate("2026-12-19")).toEqual({
      memory: true,
      briefings: "7",
    });
  });

  it("turns Why-now memory off from 2026-12-20 (after treatment)", () => {
    expect(whynowMemoryEnabledForPacificDate("2026-12-20")).toEqual({
      memory: false,
      briefings: null,
    });
  });

  it("documents the guard before both OSS and Skills digest commands", () => {
    const yml = fs.readFileSync(path.join(process.cwd(), ".github/workflows/digest.yml"), "utf8");
    const runDigest = yml.split("- name: Run digest (OSS + Skills)")[1]?.split("- name:")[0] ?? "";
    expect(runDigest).toContain('steps.gate.outputs.date }}" < "2026-12-06"');
    expect(runDigest).toContain('steps.gate.outputs.date }}" < "2026-12-20"');
    expect(runDigest).toContain("export DIGEST_WHYNOW_MEMORY=1");
    expect(runDigest).toContain("export DIGEST_WHYNOW_MEMORY_BRIEFINGS=7");
    const ossIdx = runDigest.indexOf("npm run digest -- --edition oss");
    const skillsIdx = runDigest.indexOf("npm run digest -- --edition skills");
    const guardIdx = runDigest.indexOf("export DIGEST_WHYNOW_MEMORY=1");
    expect(guardIdx).toBeGreaterThan(-1);
    expect(guardIdx).toBeLessThan(ossIdx);
    expect(guardIdx).toBeLessThan(skillsIdx);
    expect(runDigest).not.toMatch(/^          export DIGEST_WHYNOW_MEMORY=1\s*$/m);
  });

  it("leaves the Caveman DIGEST_ENRICH_COMPRESS date guard unchanged", () => {
    const yml = fs.readFileSync(path.join(process.cwd(), ".github/workflows/digest.yml"), "utf8");
    const runDigest = yml.split("- name: Run digest (OSS + Skills)")[1]?.split("- name:")[0] ?? "";
    expect(runDigest).toMatch(
      /\[\[\s*!\s*"\$\{\{\s*steps\.gate\.outputs\.date\s*\}\}"\s*<\s*"2026-11-08"\s*\]\]/,
    );
    expect(runDigest).toContain("export DIGEST_ENRICH_COMPRESS=1");
    expect(runDigest).not.toMatch(/^          export DIGEST_ENRICH_COMPRESS=1\s*$/m);
  });
});