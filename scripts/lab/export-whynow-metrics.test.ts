import { describe, expect, it } from "vitest";
import { parseSnapshotCsv } from "../../src/tastemaker/experiments/snapshot.js";
import type { TokenUsageLogEntry } from "../../src/tastemaker/quality/tokens.js";
import {
  PRIOR_DIGEST_COUNT,
  extractWhyNow,
  jaccard,
  contentWords,
  missingDigestDates,
  repeatWhyNowOverlap,
  tokenMetrics,
  toCsv,
  type WhyNowByDate,
} from "./export-whynow-metrics.js";

const digests = (entries: Record<string, Record<string, string>>): WhyNowByDate =>
  new Map(Object.entries(entries).map(([date, repos]) => [date, new Map(Object.entries(repos))]));

describe("extractWhyNow", () => {
  it("reads only the Why now section of a brief", () => {
    const brief =
      "**What it does:** Does a thing.\n\n**Why now:** Hit Hacker News this week.\n\n**Build with it:** Install it.";
    expect(extractWhyNow(brief)).toBe("Hit Hacker News this week.");
  });

  it("returns null when the brief has no Why now section", () => {
    expect(extractWhyNow("**What it does:** Does a thing.")).toBeNull();
  });
});

describe("word overlap", () => {
  it("ignores case, punctuation, short words and stopwords", () => {
    expect([...contentWords("The Repo, is on HN!")].sort()).toEqual(["repo"]);
  });

  it("scores identical lines 1 and unrelated lines 0", () => {
    const a = contentWords("Surfaced on Hacker News with a star spike");
    expect(jaccard(a, a)).toBe(1);
    expect(jaccard(a, contentWords("Fresh release adds plugin marketplace"))).toBe(0);
  });
});

describe("repeatWhyNowOverlap", () => {
  const same = "Surfaced on Hacker News with a big star spike";
  const data = digests({
    "2026-11-20": { "a/one": same, "a/two": "Unique launch story about robots" },
    "2026-11-21": { "a/one": "Completely different release notes about plugins" },
    "2026-11-22": { "a/one": same, "a/three": "Brand new repo never seen before" },
  });

  it("only scores repos that appeared in earlier digests, using their closest earlier line", () => {
    const result = repeatWhyNowOverlap(data, "2026-11-22", "2026-11-22");
    expect(result.repeatBriefs).toBe(1);
    expect(result.average).toBe(1);
  });

  it("ignores lines dated outside the window", () => {
    const result = repeatWhyNowOverlap(data, "2026-11-21", "2026-11-21");
    expect(result.repeatBriefs).toBe(1);
    expect(result.average).toBeLessThan(0.2);
  });

  it("returns null, not zero, when no repeats exist", () => {
    expect(repeatWhyNowOverlap(data, "2026-11-20", "2026-11-20")).toEqual({ average: null, repeatBriefs: 0 });
  });

  it("only looks back PRIOR_DIGEST_COUNT digests", () => {
    const days: Record<string, Record<string, string>> = { "2026-10-01": { "a/one": same } };
    for (let i = 0; i < PRIOR_DIGEST_COUNT; i++) {
      days[`2026-10-${String(2 + i).padStart(2, "0")}`] = { "a/other": "Something else entirely" };
    }
    days["2026-10-20"] = { "a/one": same };
    expect(repeatWhyNowOverlap(digests(days), "2026-10-20", "2026-10-20").repeatBriefs).toBe(0);
  });
});

describe("missingDigestDates", () => {
  it("lists dates where either edition has no committed digest", () => {
    const have = new Set(["oss:2026-12-03", "skills:2026-12-03", "oss:2026-12-04"]);
    const missing = missingDigestDates("2026-12-03", "2026-12-05", (e, d) => have.has(`${e}:${d}`));
    expect(missing).toEqual(["2026-12-04", "2026-12-05"]);
  });
});

describe("tokenMetrics and CSV", () => {
  const run = (over: Partial<TokenUsageLogEntry>): TokenUsageLogEntry =>
    ({
      date: "2026-11-23",
      shadow: false,
      variant: "single",
      input_tokens: 100,
      output_tokens: 10,
      output_words: 5,
      enrich_chars_total: 0,
      estimated_usd: 0.5,
      ...over,
    }) as TokenUsageLogEntry;
  const rubric = (pass: boolean, why_now: number) => ({ pass, why_now, specificity: 4 }) as TokenUsageLogEntry["rubric"];

  it("averages in-window production runs and counts rubric only where it exists", () => {
    const log = [
      run({ rubric: rubric(true, 5) }),
      run({ input_tokens: 300, rubric: rubric(false, 4) }),
      run({}),
      run({ date: "2026-12-06", input_tokens: 9999 }),
      run({ shadow: true, input_tokens: 9999 }),
    ];
    const m = tokenMetrics(log, "2026-11-22", "2026-12-05");
    expect(m).toMatchObject({ runs: 3, avg_input_tokens: 167, rubric_pass: 1, rubric_runs: 2, why_now_avg: 4.5 });
    expect(m.estimated_usd_total).toBe(1.5);
  });

  it("leaves gaps empty when there is nothing to average, and the importer still reads the file", () => {
    const csv = toCsv({ ...tokenMetrics([], "2026-11-22", "2026-12-05"), why_now_repeat_briefs: 0 });
    expect(csv).toContain("metric,why_now_avg,\n");
    const snapshot = parseSnapshotCsv(csv, { period: { start: "2026-11-22", end: "2026-12-05" } });
    expect(snapshot.metrics.outbound_clicks).toMatchObject({ _runs: 0, _why_now_repeat_briefs: 0 });
    expect(snapshot.metrics.outbound_clicks).not.toHaveProperty("_why_now_avg");
  });
});