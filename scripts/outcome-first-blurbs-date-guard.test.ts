import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Same condition as .github/workflows/digest.yml "Run digest" step (outcome-first blurbs date guard).
 * ISO dates (YYYY-MM-DD) compare lexicographically in bash [[ < ]].
 */
function outcomeFirstBlurbsEnabledForPacificDate(date: string): boolean {
  const out = execFileSync(
    "bash",
    [
      "-c",
      `d="$1"; if [[ ! "$d" < "2027-01-03" && "$d" < "2027-01-17" ]]; then echo on; else echo off; fi`,
      "outcome-first-blurbs-date-guard",
      date,
    ],
    { encoding: "utf8" },
  ).trim();
  return out === "on";
}

describe("digest.yml outcome-first blurbs date guard (bash)", () => {
  it("keeps DIGEST_OUTCOME_FIRST_BLURBS off on 2027-01-02 (day before treatment)", () => {
    expect(outcomeFirstBlurbsEnabledForPacificDate("2027-01-02")).toBe(false);
  });

  it("turns DIGEST_OUTCOME_FIRST_BLURBS on from 2027-01-03", () => {
    expect(outcomeFirstBlurbsEnabledForPacificDate("2027-01-03")).toBe(true);
  });

  it("keeps the flag on through 2027-01-16 (treatment last day)", () => {
    expect(outcomeFirstBlurbsEnabledForPacificDate("2027-01-16")).toBe(true);
  });

  it("turns the flag off from 2027-01-17 (after treatment)", () => {
    expect(outcomeFirstBlurbsEnabledForPacificDate("2027-01-17")).toBe(false);
  });

  it("documents the guard before both OSS and Skills digest commands", () => {
    const yml = fs.readFileSync(path.join(process.cwd(), ".github/workflows/digest.yml"), "utf8");
    const runDigest = yml.split("- name: Run digest (OSS + Skills)")[1]?.split("- name:")[0] ?? "";
    expect(runDigest).toContain('steps.gate.outputs.date }}" < "2027-01-03"');
    expect(runDigest).toContain('steps.gate.outputs.date }}" < "2027-01-17"');
    expect(runDigest).toContain("export DIGEST_OUTCOME_FIRST_BLURBS=1");
    const ossIdx = runDigest.indexOf("npm run digest -- --edition oss");
    const skillsIdx = runDigest.indexOf("npm run digest -- --edition skills");
    const guardIdx = runDigest.indexOf("export DIGEST_OUTCOME_FIRST_BLURBS=1");
    expect(guardIdx).toBeGreaterThan(-1);
    expect(guardIdx).toBeLessThan(ossIdx);
    expect(guardIdx).toBeLessThan(skillsIdx);
    expect(runDigest).not.toMatch(/^          export DIGEST_OUTCOME_FIRST_BLURBS=1\s*$/m);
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

  it("leaves the Why-now DIGEST_WHYNOW_MEMORY date guard unchanged", () => {
    const yml = fs.readFileSync(path.join(process.cwd(), ".github/workflows/digest.yml"), "utf8");
    const runDigest = yml.split("- name: Run digest (OSS + Skills)")[1]?.split("- name:")[0] ?? "";
    expect(runDigest).toContain('steps.gate.outputs.date }}" < "2026-12-06"');
    expect(runDigest).toContain('steps.gate.outputs.date }}" < "2026-12-20"');
    expect(runDigest).toContain("export DIGEST_WHYNOW_MEMORY=1");
    expect(runDigest).not.toMatch(/^          export DIGEST_WHYNOW_MEMORY=1\s*$/m);
  });
});