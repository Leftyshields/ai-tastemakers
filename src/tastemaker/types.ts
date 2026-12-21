import type { EditionId } from "./editions.js";

export type RankingMode =
  | "delta_7d"
  | "bootstrap_since_first_seen"
  | "bootstrap_total_stars";

export interface CandidateRepo {
  full_name: string;
  html_url: string;
  stars: number;
  topics: string[];
  description: string | null;
  pushed_at: string;
  language: string | null;
  is_fork: boolean;
  is_archived: boolean;
  readme_excerpt?: string;
}

export interface SnapshotRecord {
  full_name: string;
  stars: number;
  observed_at: string;
}

export interface ScoredRepo extends CandidateRepo {
  stars_gained_7d: number;
  score: number;
  /** Post-rank web/HN snippets merged for narration when DIGEST_ENRICH_WEB is set. */
  external_context?: string;
}

export interface DigestRepo {
  rank: number;
  full_name: string;
  html_url: string;
  stars: number;
  stars_gained_7d: number;
  topics: string[];
  language: string | null;
  brief: string | null;
  pushed_at: string;
  /** True when this repo has never appeared in a prior daily digest for this edition. */
  is_new?: boolean;
}

export interface Digest {
  schema_version: 1;
  run_id: string;
  generated_at: string;
  ranking_mode: RankingMode;
  topic_queries: string[];
  repos: DigestRepo[];
}

export interface WeeklyRepeatRepo {
  full_name: string;
  days_appeared: number;
}

export interface WeeklyStandout {
  full_name: string;
  total_stars_gained: number;
  days_appeared: number;
  excerpt: string;
}

export interface WeeklyEditionStats {
  unique_repos: number;
  total_stars_gained: number;
  top_topics: string[];
  repeat_repos: WeeklyRepeatRepo[];
  standouts: WeeklyStandout[];
}

export interface WeeklyStats {
  unique_repos: { oss: number; skills: number };
  total_stars_gained: { oss: number; skills: number };
  top_topics: { oss: string[]; skills: string[] };
  repeat_repos: { oss: WeeklyRepeatRepo[]; skills: WeeklyRepeatRepo[] };
  cross_edition_overlap: string[];
  ranking_modes: RankingMode[];
  standouts: { oss: WeeklyStandout[]; skills: WeeklyStandout[] };
}

export interface WeeklyNarrative {
  /** Strategic: what a non-technical leader should remember. */
  executive: string;
  /** Tactical-but-plain: what changed in the builder stack. */
  generalist: string;
  /** Optional prose above the computed stats block. */
  statistician: string;
}

/** Sunday email: one story, one take. Not the layered site page. */
export interface WeeklyEmailCopy {
  /** Spoken hook that opens the email body. Inbox subject is a standing wrap-up line. */
  verdict: string;
  body: string;
}

export interface WeeklyReview {
  schema_version: 1;
  week_id: string;
  week_start: string;
  week_end: string;
  days_covered: { oss: number; skills: number };
  stats: WeeklyStats;
  narrative: WeeklyNarrative;
  email?: WeeklyEmailCopy;
  generated_at: string;
}

export interface LoadedDigestEntry {
  date: string;
  edition: "oss" | "skills";
  digest: Digest;
}

export interface WeeklyAggregate {
  week_id: string;
  week_start: string;
  week_end: string;
  dates: string[];
  entries: LoadedDigestEntry[];
  stats: WeeklyStats;
}

export interface WeeklyConfig {
  rootDir: string;
  timezone: string;
  anthropicApiKey: string;
  anthropicModel: string;
}

/** Same section keys as weekly editorial synthesis. */
export type MonthlyNarrative = WeeklyNarrative;

export interface MonthEditionStats {
  total_stars_gained: number;
  top_topics: string[];
}

export interface MonthStats {
  total_stars_gained: { oss: number; skills: number };
  top_topics: { oss: string[]; skills: string[] };
  source_week_ids: string[];
}

export interface MonthlySourceWeek {
  week_id: string;
  week_start: string;
  week_end: string;
  review: WeeklyReview;
}

export interface MonthlyAggregate {
  month_id: string;
  month_start: string;
  month_end: string;
  sources: MonthlySourceWeek[];
  stats: MonthStats;
}

export interface MonthlyReview {
  schema_version: 1;
  month_id: string;
  month_start: string;
  month_end: string;
  source_week_ids: string[];
  month_stats: MonthStats;
  narrative: MonthlyNarrative;
  generated_at: string;
}

export type MonthlyConfig = WeeklyConfig;

export interface AppConfig {
  githubToken: string;
  anthropicApiKey: string;
  anthropicModel: string;
  timezone: string;
  topN: number;
  minStars: number;
  pushedWithinDays: number;
  topics: string[];
  searchPagesPerTopic: number;
  blocklist: Set<string>;
  maxStarsBootstrap: number;
  softDedupBriefingCount: number;
  softDedupPenalty: number;
  readmeMaxChars: number;
  rootDir: string;
  snapshotPath: string;
  briefingsDir: string;
  resendApiKey?: string;
  digestEmailFrom?: string;
  experimentReminderTo?: string;
  digestSiteUrl: string;
  editionId: EditionId;
  editionName: string;
  firebaseProjectId?: string;
  firebaseClientEmail?: string;
  firebasePrivateKey?: string;
  firebaseServiceAccount?: Record<string, unknown>;
  enrichWeb: boolean;
  enrichShadow: boolean;
  enrichMaxRepos: number;
  enrichMaxChars: number;
  enrichWebProvider: "jina" | "firecrawl";
  enrichWebDeep: boolean;
  enrichReddit: boolean;
  firecrawlApiKey?: string;
  experimentId?: string;
  /** When true, score rank-1 brief after Skills digest and append to quality log. */
  qualityRubric: boolean;
  /** Graphify-style tiered context in Claude narration prompt. */
  narrateStructuredContext: boolean;
  /** Ponytail YAGNI constraints in Claude narration prompt. */
  narratePonytail: boolean;
  /** Skills edition: supplemental GitHub search beyond topic queries (default on for skills). */
  skillsExtraDiscovery: boolean;
  /** Post-narration Humanizer-style polish pass (one batch call per digest run). */
  humanizerPolish: boolean;
  /** Caveman-style compression of Firecrawl/HN enrichment before narration. */
  enrichCompress: boolean;
  /** Jan 2027 Lab: outcome-first What-it-does blurbs + metadata line (off unless env set). */
  outcomeFirstBlurbs: boolean;
}
