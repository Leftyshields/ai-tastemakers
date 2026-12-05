# Experiment Lifecycle Playbook

Step-by-step operator guide when you get a **Lab reminder** email.  
Reminders fire on window boundary dates in `data/experiments/EXP-*.json` (Pacific time).

**Quick links**

| Resource | URL |
|----------|-----|
| Lab dashboard | https://leftyshields.github.io/ai-tastemakers/lab/experiments.html |
| PostHog home | https://us.posthog.com/project/489599/home |
| PostHog web analytics | https://us.posthog.com/project/489599/web |
| PostHog new trend | https://us.posthog.com/project/489599/insights/new |
| This repo | https://github.com/Leftyshields/ai-tastemakers |

---

## What the email means (30-second version)

Each experiment has two measurement windows:

1. **Baseline** — control behavior (flags **off** in production).
2. **Treatment** — changed behavior (flags **on**).

You get an email on **four dates per experiment**:

| Milestone | What it means |
|-----------|----------------|
| Baseline **starts** | Measurement began; keep control config; watch PostHog. |
| Baseline **ends** | Export metrics → import **baseline snapshot** into experiment JSON. |
| Treatment **starts** | Turn on treatment flags in GitHub Actions → redeploy if needed. |
| Treatment **ends** | Export metrics → import **treatment snapshot** → write **verdict** → turn flags off if not keeping. |

Nothing is automatic except the reminder email. You edit JSON, workflows, and commit to `main`.

---

## Pipeline changes (not experiment variables)

| Date (PT) | Change | Editions | Notes |
|-----------|--------|----------|-------|
| 2026-10-03 | Skills supplemental GitHub discovery (`DIGEST_SKILLS_EXTRA_DISCOVERY`, default on for Skills) | Skills only | Adds extra topic and text/readme repository searches before the existing min-stars, blocklist, and ranking steps. Widens the **candidate pool** only; not part of EXP-20260913-humanizer-polish-skills (baseline 2026-09-27 to 2026-10-10). Account for possible shifts in which repos enter snapshots when comparing Lab metrics across this date. |

---

## Registered experiments (as of 2026-09-13)

### Active Lab queue

Formal experiment windows **resumed 2026-08-02**. Ponytail narration closed 2026-08-29 (keep). Soft-dedup closed 2026-09-26 (keep). Humanizer polish closed 2026-10-24 (keep).

| # | Experiment | Surface | Status |
|---|------------|---------|--------|
| 1 | EXP-20260715-soft-dedup-diversity-skills | Skills digest | **complete** (keep; closed 2026-09-26) |
| 2 | EXP-20260913-humanizer-polish-skills | Both digests | **complete** (keep; closed 2026-10-24) |
| 3 | EXP-20260913-caveman-compress-skills | Both digests | **baseline** (running 2026-10-25 to 2026-11-07) |
| 4 | EXP-20260913-whynow-memory-skills | Both digests | **baseline** (closed 2026-12-05; treatment not started) |
| 5 | EXP-20260913-rank-bootstrap-skills | Both digests | **draft** (queued; baseline 2026-12-20) |
| — | EXP-20260802-ponytail-narration-skills | Skills digest | **complete** (keep) |
| — | EXP-20260628-web-enrich-skills | Skills digest | **complete** (keep) |

### Shipped outside formal windows (archived)

Moved to `data/experiments/archive/`. The Lab dashboard lists them under **On the site today** / **What we tried** as shipped history:

| Experiment | Shipped | Production config |
|------------|---------|-------------------|
| EXP-20260701-landing-layout | 2026-08-01 | `SITE_LANDING_LAYOUT_V2=1` in `pages.yml` |
| EXP-20260716-firecrawl-enrich-skills | 2026-08-01 | `DIGEST_ENRICH_WEB_PROVIDER=firecrawl` + `FIRECRAWL_API_KEY` in `digest.yml` |

---

### EXP-20260628-web-enrich-skills (Skills digest enrichment)

| Window | Dates (PT) |
|--------|------------|
| Baseline | 2026-06-28 → **2026-07-11** |
| Treatment | **2026-07-12** → **2026-07-18** (closed; keep enrich on) |

**Hypothesis:** Post-rank web/HN enrichment improves outbound repo clicks on Skills briefs.

**Treatment flags (digest pipeline):**

- `DIGEST_ENRICH_WEB=1` — fetch Jina/HN context before Claude narration
- `DIGEST_ENRICH_SHADOW=0` in production (use `=1` only for local side-by-side review runs)

**Primary metric:** PostHog event `repo_click` where `section = skills` (Skills briefing and /go repo links).

**Lab writeup:** [briefings/lab/posts/EXP-20260628-web-enrich-skills.md](../briefings/lab/posts/EXP-20260628-web-enrich-skills.md)

---

### EXP-20260701-landing-layout (Homepage layout v2) — **shipped 2026-08-01**

Archived: [data/experiments/archive/EXP-20260701-landing-layout.json](../data/experiments/archive/EXP-20260701-landing-layout.json). Production: `SITE_LANDING_LAYOUT_V2=1` in Pages build.

---

### EXP-20260716-firecrawl-enrich-skills (Firecrawl web enrich) — **shipped 2026-08-01**

Archived: [data/experiments/archive/EXP-20260716-firecrawl-enrich-skills.json](../data/experiments/archive/EXP-20260716-firecrawl-enrich-skills.json). Production: `DIGEST_ENRICH_WEB_PROVIDER=firecrawl` on Skills digest; requires `FIRECRAWL_API_KEY`.

---

### EXP-20260715-soft-dedup-diversity-skills (Skills soft-dedup diversity) — **complete (keep)**

Ponytail closed 2026-08-29 (keep). Baseline snapshot imported 2026-09-13; treatment closed 2026-09-26 with digest.json diversity (37.5% mean overlap vs 70% baseline). Soft-dedup flags **kept** on Skills digest command and extended to the OSS (main repo) digest on 2026-09-26 per the both lists rule.

| Window | Dates (PT) |
|--------|------------|
| Baseline | **2026-08-30** → **2026-09-12** |
| Treatment | **2026-09-13** → **2026-09-26** |

**Hypothesis:** Stronger soft-dedup (longer memory of recent picks + harsher score penalty) opens more list slots for less-repeated repos without abandoning 7-day momentum ranking.

**Treatment flags (Skills digest step in `digest.yml` only):**

- `DIGEST_SOFT_DEDUP_BRIEFINGS=14` (default `5`)
- `DIGEST_SOFT_DEDUP_PENALTY=0.15` (default `0.5`; lower = harsher on repeats)

Leave OSS digest soft-dedup at defaults during this canary.

**Primary metrics (decide keep/revert on these):**

1. Structural diversity from `digest.json`: consecutive-day overlap, unique repos / week, share of `is_new` in top 10
2. Suggested success bar: consecutive-day overlap down ≥15pp vs baseline

**Secondary metrics (collect, do not gate):**

- PostHog `repo_click` where `section = skills`, plus Skills briefing pageviews
- Site traffic is still low — expect sparse click counts; record trends for later growth, but do not fail the experiment solely on CTR

**Backlog:** [RANK-2](./PRODUCT_BACKLOG.md)

---

### EXP-20260802-ponytail-narration-skills (Ponytail narration) — **complete (keep)**

Inspired by [W31 Builder Takeaway](../briefings/weekly/2026-W31/weekly_review.md#builder-takeaway): ordered facts (README first, news last) plus “keep it small” writing rules on Skills narration. Graphify / Ponytail / YAGNI are the source ideas — explained on the Lab write-up.

| Window | Dates (PT) |
|--------|------------|
| Baseline | **2026-08-02** → **2026-08-16** (includes 2026-08-16 digest, published before flags flipped) |
| Treatment | **2026-08-17** → **2026-08-29** (closed; keep both flags) |

**Treatment config (digest.yml):** Firecrawl enrich + quality rubric + token logging ON. Ponytail flags on the **Skills command only** (not the shared OSS `env:` block):

```yaml
EXPERIMENT_ID=EXP-20260802-ponytail-narration-skills \
DIGEST_NARRATE_STRUCTURED_CONTEXT=1 \
DIGEST_NARRATE_PONYTAIL=1 \
npm run digest -- --edition skills
```

**Outcome (token log):** Baseline 14 runs — ~2005 output tokens / ~1239 words per run; rubric 14/14 pass. Treatment 13 runs — ~1649 tokens (−17.8%) / ~1026 words (−17.2%); rubric 13/13 pass; why_now avg 4.1 vs baseline 3.4. **Kept** both flags on Skills digest.

**Primary metrics:** `/lab/token-usage.html` — output tokens and words per repo vs baseline; rank-1 rubric pass rate; editorial check that **Why now** still cites timely hooks.

**Lab writeup:** [briefings/lab/posts/EXP-20260802-ponytail-narration-skills.md](../briefings/lab/posts/EXP-20260802-ponytail-narration-skills.md)

**Backlog:** [NARR-1](./PRODUCT_BACKLOG.md)

---

### EXP-20260913-humanizer-polish-skills (Humanizer polish) — **complete (keep)**

Baseline snapshot imported 2026-10-10; treatment closed 2026-10-24. **Kept** `DIGEST_HUMANIZER_POLISH=1` on **both** OSS and Skills digest commands (one batch post-narration polish per run).

| Window | Dates (PT) |
|--------|------------|
| Baseline | **2026-09-27** → **2026-10-10** |
| Treatment | **2026-10-11** → **2026-10-24** |

**Hypothesis:** A post-narration Humanizer-style polish reduces AI-writing tells on digest blurbs without hurting factual accuracy or Why-now hooks.

**Treatment flags (both OSS and Skills digest commands):**

- `DIGEST_HUMANIZER_POLISH=1` (date-guarded in `digest.yml` from 2026-10-11 PT)

**Primary metrics:** Editorial rubric (specificity, why-now, accuracy) plus human-sounding spot-check. Token log secondary. Do not gate on PostHog CTR.

**Lab writeup:** [briefings/lab/posts/EXP-20260913-humanizer-polish-skills.md](../briefings/lab/posts/EXP-20260913-humanizer-polish-skills.md)

**Backlog:** [NARR-2](./PRODUCT_BACKLOG.md)

---

### EXP-20260913-caveman-compress-skills (Caveman enrichment compression) — **baseline (running 2026-10-25 to 2026-11-07)**

| Window | Dates (PT) |
|--------|------------|
| Baseline | **2026-10-25** → **2026-11-07** |
| Treatment | **2026-11-08** → **2026-11-21** |

**Hypothesis:** Compressing enrichment context before narration cuts input/output tokens without lowering rubric pass rate or Why-now quality.

**Treatment flags (both OSS and Skills digest commands):**

- `DIGEST_ENRICH_COMPRESS=1`

Requires Firecrawl enrich still on. Distinct from Ponytail (output rules) and Humanizer (post-polish).

**Primary metrics:** Enrichment/input token cost and output tokens vs baseline; rank-1 rubric pass rate; Why-now quality. PostHog secondary.

**Lab writeup:** [briefings/lab/posts/EXP-20260913-caveman-compress-skills.md](../briefings/lab/posts/EXP-20260913-caveman-compress-skills.md)

**Backlog:** [ENRICH-3](./PRODUCT_BACKLOG.md)

---

### EXP-20260913-whynow-memory-skills (Why-now cross-digest memory) — **baseline closed 2026-12-05 / queued #4**

| Window | Dates (PT) |
|--------|------------|
| Baseline | **2026-11-22** → **2026-12-05** |
| Treatment | **2026-12-06** → **2026-12-19** |

**Hypothesis:** Feeding prior Skills brief Why-now lines for repeat repos reduces repeated hooks and raises Why-now uniqueness without hurting accuracy.

**Treatment flags (both OSS and Skills digest commands):**

- `DIGEST_WHYNOW_MEMORY=1`
- `DIGEST_WHYNOW_MEMORY_BRIEFINGS=7`

Complements soft-dedup (ranking) with narration memory. Inspired by Hermes/ECC agent memory habits.

**Primary metrics:** Why-now uniqueness for repeat repos (lexical overlap with prior briefs); why-now rubric score.

**Export (baseline and treatment, same method):** `npx tsx scripts/lab/export-whynow-metrics.ts --start YYYY-MM-DD --end YYYY-MM-DD --out data/experiments/exports/EXP-20260913-whynow-memory-skills-<window>.csv`, then `npm run experiment -- snapshot …` as in the import steps above. Repeat-repo overlap is the average of each repeat Why-now line's highest word overlap (Jaccard) with the same repo's lines in the previous 7 Skills digests. PostHog rows are optional and added by hand only when pulled from PostHog.

**Lab writeup:** [briefings/lab/posts/EXP-20260913-whynow-memory-skills.md](../briefings/lab/posts/EXP-20260913-whynow-memory-skills.md)

**Backlog:** [NARR-3](./PRODUCT_BACKLOG.md)

---

### EXP-20260913-rank-bootstrap-skills (RANK-1 ranking/bootstrap tune) — **draft / queued #5**

| Window | Dates (PT) |
|--------|------------|
| Baseline | **2026-12-20** → **2027-01-02** |
| Treatment | **2027-01-03** → **2027-01-16** |

**Hypothesis:** Tightening bootstrap / max-stars guards improves list quality and day-over-day stability without hiding real momentum picks.

**Treatment flags (both digests; confirm values after baseline review):**

- `DIGEST_SKILLS_MAX_STARS_BOOTSTRAP` (Skills) — placeholder `20000` in experiment JSON (default today 25000)
- `DIGEST_MAX_STARS_BOOTSTRAP` (OSS) — value TBD from the OSS baseline

**Primary metrics:** Ranking stability (day-over-day top-10 overlap during bootstrap-like periods); fewer junk/mega-repo swings from `digest.json`. PostHog secondary.

**Lab writeup:** [briefings/lab/posts/EXP-20260913-rank-bootstrap-skills.md](../briefings/lab/posts/EXP-20260913-rank-bootstrap-skills.md)

**Backlog:** [RANK-1](./PRODUCT_BACKLOG.md)

---

## Lab calendar `sourceRepo` (dogfooded projects)

When you add or update a row in **`lab/experiments.json`**, any experiment that dogfoods a real GitHub project must set **`sourceRepo`** to that project’s exact **`owner/repo` in all lowercase**, matching `full_name` in the briefing **`digest.json`** for the linked **`sourceUrl`** day (for example `blader/humanizer` from `briefings/skills/2026-08-05/digest.json`). This key powers **Lab tested** badges on daily Top 10 cards. Leave **`sourceRepo`** unset when there is no single inspiration repo. Bare product nicknames such as `Humanizer` or `Firecrawl` are invalid.

---

## Lab post hoc sync (`lab/experiment-status.json`)

The Lab control panel post hoc card reads **`lab/experiment-status.json`**, not `lab/experiments.json` directly. That file is generated by `scripts/lab/sync-posthog-experiment-status.ts`, which HogQL queries each row's `success.metric.posthog` from the registry.

After you change metric refs in **`lab/experiments.json`** (for example repointing Skills clicks to `event:repo_click?section=skills`), refresh status before expecting the dashboard to move:

1. **Local (operator):** `npm run lab:sync-posthog-status` with `POSTHOG_PERSONAL_API_KEY`, `POSTHOG_HOST=https://us.posthog.com`, and `POSTHOG_PROJECT_ID=489599`. Commit and push `lab/experiment-status.json` when it changes.
2. **CI (default):** GitHub Actions workflow **Lab experiment PostHog status** (`.github/workflows/lab-experiment-status.yml`) runs every 30 minutes and on `workflow_dispatch`. It uses the repo secret `POSTHOG_PERSONAL_API_KEY`, commits `lab/experiment-status.json` when needed, then dispatches **Deploy GitHub Pages** so the post hoc card updates.

Do not hand edit `metric_daily` or invent counts. If you lack the PostHog personal API key, wait for the scheduled workflow (or ask an operator to run `workflow_dispatch` on **Lab experiment PostHog status**).

**Empty Skills click series is valid:** live `repo_click` may only have `section=oss` until Skills traffic arrives; `event:repo_click?section=skills` can legitimately return empty `metric_daily` even after a successful sync.

---

## PostHog export (detailed)

You need numbers from PostHog for each **completed window** (baseline end and treatment end). Save exports under something like `data/experiments/exports/` (gitignored is fine) or your Desktop.

### A. What to collect

For **web-enrich-skills** (Skills edition):

1. **Pageviews** — Skills briefing pages (`/briefings/skills/YYYY-MM-DD.html`) during the window.
2. **Repo clicks** — event `repo_click` where `section = skills` during the window.

For **landing-layout** (both editions):

1. **Pageviews** — `/index.html`, `/skills/index.html`.
2. **Homepage clicks** — event `homepage_index_click` during the window.

### B. PostHog UI steps (manual export)

1. Open [PostHog home](https://us.posthog.com/project/489599/home) (Default project — sidebar on the left).
2. Set **date range** to the experiment window (e.g. baseline: 2026-06-28 through 2026-07-11 inclusive) using the date picker at the top of each view.
3. **Pageviews**
   - Sidebar: **Analytics → Web analytics** ([direct link](https://us.posthog.com/project/489599/web))
   - Filter paths relevant to the experiment (Skills briefs or index pages).
   - Export CSV if available, or copy counts into the simplified format below.
4. **Custom events**
   - Sidebar: **Analytics → Product analytics → Trends** ([new insight](https://us.posthog.com/project/489599/insights/new))
   - Event: `repo_click` or `homepage_index_click`
   - Add filters (e.g. `section = skills` on `repo_click` for Skills narration experiments)
   - Note total events; for per-repo breakdown use breakdown by a repo property if you configured one, or use aggregate count.
5. Save the file, e.g. `data/experiments/exports/EXP-20260628-baseline-2026-07-11.csv`

**Ad-blockers** under-count traffic — note that in your verdict if numbers look low.

### C. CSV format the importer accepts

The CLI accepts either PostHog’s **pages export** (columns like `page` + `pageviews`) **or** this **simplified format** (easiest if PostHog export is awkward):

```csv
type,key,count
pageview,/briefings/skills/2026-06-28.html,42
pageview,/briefings/skills/2026-06-29.html,38
outbound_click,owner/repo-name,5
outbound_click,_aggregate,120
```

- `type`: `pageview` or `outbound_click`
- `key`: path (pageviews) or `owner/repo` (clicks); `_aggregate` for a single total
- `count`: integer

You can hand-build this from PostHog screenshots — precision beats perfect automation.

### D. Import snapshot into experiment JSON

From repo root, with dates matching the window you exported:

**Baseline window (web-enrich example):**

```bash
# Preview parsed metrics (does not write JSON)
npm run experiment -- snapshot EXP-20260628-web-enrich-skills \
  --csv data/experiments/exports/EXP-20260628-baseline.csv \
  --period-start 2026-06-28 \
  --period-end 2026-07-11 \
  --dry-run

# Write to data/experiments/EXP-20260628-web-enrich-skills.json
npm run experiment -- snapshot EXP-20260628-web-enrich-skills \
  --csv data/experiments/exports/EXP-20260628-baseline.csv \
  --period-start 2026-06-28 \
  --period-end 2026-07-11
```

**Treatment window (same experiment, later):**

```bash
npm run experiment -- snapshot EXP-20260628-web-enrich-skills \
  --csv data/experiments/exports/EXP-20260628-treatment.csv \
  --period-start 2026-07-12 \
  --period-end 2026-07-26
```

If you omit `--period-start` / `--period-end`, the CLI defaults to **baseline_window** dates only — always pass explicit dates for treatment imports.

**Publish updated dashboard:**

```bash
npm run build:pages
git add data/experiments/EXP-*.json
git commit -m "chore: import experiment snapshot for EXP-… baseline|treatment"
git push origin main
```

Pushing experiment JSON triggers **Deploy GitHub Pages** (see `pages.yml` paths). Confirm at [/lab/experiments.html](https://leftyshields.github.io/ai-tastemakers/lab/experiments.html).

---

## Milestone playbooks

### 1. Baseline window **starts**

**Goal:** Confirm you’re measuring control behavior only.

1. Open [lab experiments dashboard](https://leftyshields.github.io/ai-tastemakers/lab/experiments.html) — note window dates.
2. In `data/experiments/EXP-….json`, set `"status": "baseline"` if still `draft`.
3. **Do not** enable treatment flags in GitHub yet.
4. Spot-check PostHog live: open a briefing page, confirm `$pageview` in PostHog **Live events** (optional).
5. Commit status change if you edited JSON.

---

### 2. Baseline window **ends** ← you are here for web-enrich on 2026-07-11

**Goal:** Freeze baseline metrics in the experiment record.

1. **Export PostHog** for baseline dates (see [PostHog export](#posthog-export-detailed)).
2. **Import snapshot** with `--period-start` / `--period-end` = baseline window ([Import snapshot](#d-import-snapshot-into-experiment-json)).
3. `npm run build:pages` → commit → push.
4. **Shadow rubric (web-enrich only, before treatment):** optional but recommended:
   ```bash
   EXPERIMENT_ID=EXP-20260628-web-enrich-skills \
   DIGEST_ENRICH_WEB=1 \
   DIGEST_ENRICH_SHADOW=1 \
   npm run digest -- --edition skills
   ```
   Review `data/experiments/runs/{run_id}/shadow.json` against [shadow rubric](https://leftyshields.github.io/ai-tastemakers/lab/shadow-rubric.html).
5. Prepare for treatment start **next day** (2026-07-12 for web-enrich).

---

### 3. Treatment window **starts**

**Goal:** Production runs with the change enabled.

#### EXP-20260628-web-enrich-skills

1. Edit `.github/workflows/digest.yml` — add to the **Run digest** step `env:`:
   ```yaml
   DIGEST_ENRICH_WEB: "1"
   DIGEST_ENRICH_SHADOW: "0"
   ```
2. In `data/experiments/EXP-20260628-web-enrich-skills.json`, set `"status": "active"`.
3. Commit and push to `main`.
4. Next scheduled digest runs with enrichment on Skills pipeline (canary: Skills edition only in current design).
5. Monitor first treatment digest in PostHog / briefing quality.

#### EXP-20260701-landing-layout

1. GitHub repo → **Settings → Secrets and variables → Actions → Variables**
2. Set **`SITE_LANDING_LAYOUT_V2`** = `1` (repo variable; already wired in `pages.yml`).
3. Run **Deploy GitHub Pages** workflow (or push any `pages.yml` trigger path).
4. Set experiment `"status": "active"` in JSON; commit.
5. Verify live site homepage layout at OSS and Skills index URLs.

---

### 4. Treatment window **ends**

**Goal:** Measure treatment, decide keep or revert.

1. **Export PostHog** for **treatment** dates (not baseline dates).
2. **Import snapshot** with treatment `--period-start` / `--period-end`.
3. Compare baseline vs treatment snapshots on lab dashboard (outbound CTR or homepage clicks).
4. Edit `data/experiments/EXP-….json`:
   ```json
   "verdict": "One paragraph: what changed, numbers, decision.",
   "keep_change": true,
   "status": "complete"
   ```
   Use `"keep_change": false` if reverting.
_Experiments from 2026-09-26 on run on both the OSS and Skills digests by default (`"edition": "both"`), with `EXPERIMENT_ID` and treatment flags on both commands._

5. **If keeping:** apply the kept change to **both** the Skills and the non Skills (OSS / main repo) digest in `digest.yml`, even when the experiment only ran on one edition. Standing rule from Brian (2026-09-26); note any real reason a flag cannot apply to one side in the verdict.
6. **If not keeping:** remove treatment flags (`digest.yml` env vars or `SITE_LANDING_LAYOUT_V2` variable), commit, redeploy.
7. `npm run build:pages` → commit experiment JSON → push.

---

## Cheat sheet (copy-paste)

```bash
# List experiments
npm run experiment -- list

# Dry-run reminder email for a date
npm run experiment:reminders -- --dry-run --date 2026-07-11

# Import baseline snapshot (web-enrich)
npm run experiment -- snapshot EXP-20260628-web-enrich-skills \
  --csv path/to/export.csv \
  --period-start 2026-06-28 --period-end 2026-07-11

# Import treatment snapshot (web-enrich)
npm run experiment -- snapshot EXP-20260628-web-enrich-skills \
  --csv path/to/export.csv \
  --period-start 2026-07-12 --period-end 2026-07-26

# Rebuild lab UI after JSON changes
npm run build:pages
```

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Reminder email but no time to act | Dates are in JSON + [lab dashboard](https://leftyshields.github.io/ai-tastemakers/lab/experiments.html); export can happen a day late if you note actual window in `--period-*` |
| `CSV is empty` | Check file path; run from repo root |
| Snapshot imported wrong window | Re-import with correct `--period-start` / `--period-end`; snapshots append (edit JSON manually to remove bad entry if needed) |
| Lab page stale after import | Push JSON to `main` or run **Deploy GitHub Pages** |
| GHA digest unchanged after flag edit | Confirm change is on `main` in `digest.yml`, not just local `.env` |
| Landing layout not visible | Confirm `SITE_LANDING_LAYOUT_V2` **variable** (not secret) = `1` and Pages deploy ran |

---

## Related docs

- [DEV_RUNBOOK.md — Experiment lifecycle reminders](./DEV_RUNBOOK.md#experiment-lifecycle-reminders)
- [DATA_FORMAT_REFERENCE.md — Experiment record schema](./DATA_FORMAT_REFERENCE.md)
- [CLOSURE EPH-20260628-SRCH](./CLOSURE_EPH-20260628-SRCH.md)
- [CLOSURE EPH-20260701-LAND](./CLOSURE_EPH-20260701-LAND.md)
