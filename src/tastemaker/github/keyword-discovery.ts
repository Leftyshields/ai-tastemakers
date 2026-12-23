import type { GitHubClient } from "./client.js";
import type { CandidateRepo } from "../types.js";
import {
  buildRepositorySearchQuery,
  paginateRepositorySearch,
  mergeCandidates,
} from "./search.js";

/** Fixed name/description searches for repos that omit agent-related topics. */
export const KEYWORD_DISCOVERY_QUERIES = [
  '"agent-ready" in:name,description',
  '"coding agents" in:name,description',
] as const;

/** Per-run API budget for keyword discovery (+2 search requests per edition when enabled). */
export const KEYWORD_DISCOVERY_BUDGET = {
  searchPages: 1,
  maxSearchRequests: KEYWORD_DISCOVERY_QUERIES.length * 1,
} as const;

export interface KeywordDiscoveryResult {
  candidates: CandidateRepo[];
  succeededQueries: string[];
  failedQueries: string[];
}

function untaggedOnly(repos: CandidateRepo[]): CandidateRepo[] {
  return repos.filter((repo) => repo.topics.length === 0);
}

async function searchOneQuery(
  client: GitHubClient,
  label: string,
  innerQuery: string,
  minStars: number,
  pushedAfter: string,
  maxPages: number,
): Promise<{ label: string; repos: CandidateRepo[]; failed: boolean }> {
  const q = buildRepositorySearchQuery(innerQuery, minStars, pushedAfter);
  try {
    const { items, failed } = await paginateRepositorySearch(client, q, maxPages);
    return { label, repos: untaggedOnly(items), failed };
  } catch (err) {
    console.error(`Keyword discovery query "${label}" failed:`, err);
    return { label, repos: [], failed: true };
  }
}

/**
 * Supplemental discovery via fixed keyword searches; keeps only repos with no GitHub topics.
 * Individual query failures are logged; the function never throws.
 */
export async function searchKeywordDiscovery(
  client: GitHubClient,
  minStars: number,
  pushedAfter: string,
  budget: { searchPages: number } = {
    searchPages: KEYWORD_DISCOVERY_BUDGET.searchPages,
  },
): Promise<KeywordDiscoveryResult> {
  const batches: CandidateRepo[][] = [];
  const succeededQueries: string[] = [];
  const failedQueries: string[] = [];

  for (const terms of KEYWORD_DISCOVERY_QUERIES) {
    const { label, repos, failed } = await searchOneQuery(
      client,
      terms,
      terms,
      minStars,
      pushedAfter,
      budget.searchPages,
    );
    if (failed && repos.length === 0) {
      failedQueries.push(label);
    } else {
      succeededQueries.push(label);
      if (repos.length > 0) batches.push(repos);
    }
  }

  return {
    candidates: mergeCandidates(batches),
    succeededQueries,
    failedQueries,
  };
}