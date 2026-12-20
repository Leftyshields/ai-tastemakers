import { describe, expect, it } from "vitest";
import { lintOutcomeFirstBrief, lintOutcomeFirstBriefPasses } from "./outcome-first-lint.js";

const SCULTA = [
  "3D Modeling · Rust CLI / MCP / WASM",
  "**What it does:** Generates and exports 3D CAD models (GLB, STEP, STL) for AI agents without running Blender. Packs boolean geometry into a 1.7 MB headless binary.",
  "**Why now:** Trending this week.",
  "**Build with it:** Install the CLI and export a sample GLB.",
].join("\n");

describe("lintOutcomeFirstBrief", () => {
  it("passes the sculta reference brief", () => {
    expect(lintOutcomeFirstBriefPasses(SCULTA)).toBe(true);
    expect(lintOutcomeFirstBrief(SCULTA)).toEqual([]);
  });

  it("flags wrapper openers and missing metadata", () => {
    const bad = [
      "**What it does:** acme/demo is an open-source CLI for batch exports.",
      "**Why now:** Hot.",
      "**Build with it:** Fork it.",
    ].join("\n\n");
    const errors = lintOutcomeFirstBrief(bad);
    expect(errors.some((e) => e.includes("metadata"))).toBe(true);
    expect(errors.some((e) => e.includes("wrapper"))).toBe(true);
  });

  it("flags hype words and banned tails", () => {
    const bad = [
      "Tools · Rust CLI",
      "**What it does:** Delivers a seamless exporter, using FFmpeg under the hood.",
      "**Why now:** Hot.",
      "**Build with it:** Ship.",
    ].join("\n");
    const errors = lintOutcomeFirstBrief(bad);
    expect(errors.some((e) => e.includes("hype"))).toBe(true);
    expect(errors.some((e) => e.includes("using"))).toBe(true);
  });
});