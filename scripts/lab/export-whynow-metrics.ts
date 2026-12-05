/**
 * Exports one experiment window to the simplified snapshot CSV that
 * `npm run experiment -- snapshot` imports (type,key,count).
 *
 * Usage:
 *   npx tsx scripts/lab/export-whynow-metrics.ts --start 2026-11-22 --end 2026-12-05 \
 *     --out data/experiments/exports/EXP-20260913-whynow-memory-skills-baseline.csv
 *
 * Token and rubric metrics come from data/quality/token-usage.jsonl (same method as the
 * Caveman baseline). The Why-now overlap metric reads committed Skills digest.json files.
 * Run the same command with the treatment dates so both windows use one method.
 * PostHog numbers are not read here; add them by hand only if pulled from PostHog.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { TokenUsageLogEntry } from "../../src/tastemaker/quality/tokens.js";

/** Same count as DIGEST_WHYNOW_MEMORY_BRIEFINGS, so the metric matches what the writer will see. */
export const PRIOR_DIGEST_COUNT = 7;

const STOPWORDS = new Set(
  "the and for with that this from are was were has have had its their into than then them they his her our out new now all any can one two more most over also not but you your how why what when where which who will would about after before just only while been being per via".split(
    " ",
  ),
);

/** digest date -> repo full_name -> Why-now text */
export type WhyNowByDate = Map<string, Map<string, string>>;

export function extractWhyNow(brief: string): string | null {
  const match = brief.match(/\*\*Why now:\*\*\s*([\s\S]*?)(?:\n\s*\n|\*\*Build with it:\*\*|$)/);
  return match ? match[1].trim() : null;
}

export function contentWords(text: string): Set<string> {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return new Set(words.filter((w) => w.length >= 3 && !STOPWORDS.has(w)));
}

export function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 && b.size === 0) return 0;
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / (a.size + b.size - shared);
}

/**
 * For each Why-now line in the window whose repo also appeared in the previous
 * PRIOR_DIGEST_COUNT Skills digests, take its highest word overlap with those earlier lines.
 * Returns the average of those highest overlaps (0 to 1, lower means fresher) and the count.
 */
export function repeatWhyNowOverlap(
  digests: WhyNowByDate,
  start: string,
  end: string,
): { average: number | null; repeatBriefs: number } {
  const dates = [...digests.keys()].sort();
  const overlaps: number[] = [];
  dates.forEach((date, i) => {
    if (date < start || date > end) return;
    const prior = dates.slice(Math.max(0, i - PRIOR_DIGEST_COUNT), i);
    for (const [repo, text] of digests.get(date)!) {
      const earlier = prior.map((d) => digests.get(d)!.get(repo)).filter((t): t is string => !!t);
      if (earlier.length === 0) continue;
      const words = contentWords(text);
      overlaps.push(Math.max(...earlier.map((t) => jaccard(words, contentWords(t)))));
    }
  });
  if (overlaps.length === 0) return { average: null, repeatBriefs: 0 };
  return { average: overlaps.reduce((s, n) => s + n, 0) / overlaps.length, repeatBriefs: overlaps.length };
}

export function datesInWindow(start: string, end: string): string[] {
  const out: string[] = [];
  const day = new Date(`${start}T00:00:00Z`);
  const last = new Date(`${end}T00:00:00Z`);
  for (; day <= last; day.setUTCDate(day.getUTCDate() + 1)) out.push(day.toISOString().slice(0, 10));
  return out;
}

/** Window dates where the OSS or Skills edition has no committed digest.json. */
export function missingDigestDates(
  start: string,
  end: string,
  has: (edition: "oss" | "skills", date: string) => boolean,
): string[] {
  return datesInWindow(start, end).filter((d) => !has("oss", d) || !has("skills", d));
}

const round = (n: number, places: number) => Number(n.toFixed(places));
const mean = (values: number[]) => values.reduce((s, n) => s + n, 0) / values.length;

export function tokenMetrics(log: TokenUsageLogEntry[], start: string, end: string): Record<string, number | null> {
  const runs = log.filter((r) => r.date >= start && r.date <= end && !r.shadow && r.variant === "single");
  const rubrics = runs.flatMap((r) => (r.rubric ? [r.rubric] : []));
  const avg = (pick: (r: TokenUsageLogEntry) => number) => (runs.length ? Math.round(mean(runs.map(pick))) : null);
  return {
    runs: runs.length,
    avg_output_tokens: avg((r) => r.output_tokens),
    avg_output_words: avg((r) => r.output_words),
    avg_input_tokens: avg((r) => r.input_tokens),
    avg_enrich_chars: avg((r) => r.enrich_chars_total),
    rubric_pass: rubrics.filter((x) => x.pass).length,
    rubric_runs: rubrics.length,
    why_now_avg: rubrics.length ? round(mean(rubrics.map((x) => x.why_now)), 2) : null,
    specificity_avg: rubrics.length ? round(mean(rubrics.map((x) => x.specificity)), 2) : null,
    estimated_usd_total: runs.length ? round(runs.reduce((s, r) => s + r.estimated_usd, 0), 6) : null,
  };
}

export function toCsv(metrics: Record<string, number | null>): string {
  const rows = Object.entries(metrics).map(([key, value]) => `metric,${key},${value ?? ""}`);
  return ["type,key,count", ...rows].join("\n") + "\n";
}

function digestPath(root: string, edition: "oss" | "skills", date: string): string {
  const base = edition === "skills" ? path.join(root, "briefings", "skills") : path.join(root, "briefings");
  return path.join(base, date, "digest.json");
}

function loadSkillsWhyNow(root: string): WhyNowByDate {
  const dir = path.join(root, "briefings", "skills");
  const digests: WhyNowByDate = new Map();
  for (const date of fs.readdirSync(dir).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))) {
    const file = digestPath(root, "skills", date);
    if (!fs.existsSync(file)) continue;
    const repos = JSON.parse(fs.readFileSync(file, "utf8")).repos as { full_name: string; brief?: string }[];
    const byRepo = new Map<string, string>();
    for (const repo of repos) {
      const why = repo.brief ? extractWhyNow(repo.brief) : null;
      if (why) byRepo.set(repo.full_name, why);
    }
    digests.set(date, byRepo);
  }
  return digests;
}

function main(): void {
  const args = process.argv.slice(2);
  const flag = (name: string) => args[args.indexOf(name) + 1];
  const [start, end, out] = [flag("--start"), flag("--end"), flag("--out")];
  if (!start || !end || !out) throw new Error("Usage: --start YYYY-MM-DD --end YYYY-MM-DD --out file.csv");
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

  const log = fs
    .readFileSync(path.join(root, "data", "quality", "token-usage.jsonl"), "utf8")
    .split("\n")
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l) as TokenUsageLogEntry);
  const overlap = repeatWhyNowOverlap(loadSkillsWhyNow(root), start, end);
  const metrics = {
    ...tokenMetrics(log, start, end),
    why_now_repeat_overlap_avg: overlap.average === null ? null : round(overlap.average, 3),
    why_now_repeat_briefs: overlap.repeatBriefs,
  };
  fs.writeFileSync(path.resolve(out), toCsv(metrics));
  const missing = missingDigestDates(start, end, (edition, date) => fs.existsSync(digestPath(root, edition, date)));
  console.log(`Wrote ${out}\nmissing_digest_dates: ${JSON.stringify(missing)}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();