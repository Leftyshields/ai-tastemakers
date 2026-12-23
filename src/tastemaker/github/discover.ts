import type { GitHubClient } from "./client.js";
import type { AppConfig } from "../types.js";
import type { CandidateRepo } from "../types.js";
import { searchByTopics, mergeCandidates } from "./search.js";
import {
  isGitHubSearchRateLimitError,
  searchSkillsExtraDiscovery,
  SKILLS_EXTRA_DISCOVERY_BUDGET,
} from "./skills-extra-discovery.js";
import { isDigestKeywordDiscoveryEnabled, pushedAfterIso } from "../config.js";
import {
  searchKeywordDiscovery,
  KEYWORD_DISCOVERY_BUDGET,
} from "./keyword-discovery.js";

export interface DiscoveryResult {
  candidates: CandidateRepo[];
  succeededTopics: string[];
  failedTopics: string[];
  skillsExtraDiscovery?: {
    enabled: boolean;
    succeededQueries: string[];
    failedQueries: string[];
    addedUnique: number;
  };
  keywordDiscovery?: {
    enabled: boolean;
    succeededQueries: string[];
    failedQueries: string[];
    addedUnique: number;
  };
}

export async function discoverCandidates(
  client: GitHubClient,
  config: AppConfig,
): Promise<DiscoveryResult> {
  const pushedAfter = pushedAfterIso(config.pushedWithinDays);
  let result: DiscoveryResult = await searchByTopics(
    client,
    config.topics,
    config.minStars,
    pushedAfter,
    config.searchPagesPerTopic,
  );

  if (config.skillsExtraDiscovery && config.editionId === "skills") {
    const beforeExtra = result.candidates.length;

    try {
      const extra = await searchSkillsExtraDiscovery(client, config.minStars, pushedAfter, {
        extraTopicPages: SKILLS_EXTRA_DISCOVERY_BUDGET.extraTopicPages,
        textSearchPages: SKILLS_EXTRA_DISCOVERY_BUDGET.textSearchPages,
      });

      const merged = mergeCandidates([result.candidates, extra.candidates]);
      const addedUnique = merged.length - beforeExtra;

      if (extra.failedQueries.length > 0) {
        console.warn(
          `Skills extra discovery: ${extra.failedQueries.length} queries failed (${extra.failedQueries.join(", ")})`,
        );
      }
      console.error(
        `Skills extra discovery: ${extra.candidates.length} repos from supplemental queries (+${addedUnique} new vs topics-only)`,
      );

      result = {
        ...result,
        candidates: merged,
        skillsExtraDiscovery: {
          enabled: true,
          succeededQueries: extra.succeededQueries,
          failedQueries: extra.failedQueries,
          addedUnique,
        },
      };
    } catch (err) {
      if (isGitHubSearchRateLimitError(err)) {
        console.error(
          "Skills extra discovery hit GitHub rate limits; continuing with topic results only:",
          err,
        );
      } else {
        console.error("Skills extra discovery failed; continuing with topic results only:", err);
      }
      result = {
        ...result,
        skillsExtraDiscovery: {
          enabled: true,
          succeededQueries: [],
          failedQueries: ["__all__"],
          addedUnique: 0,
        },
      };
    }
  }

  if (!isDigestKeywordDiscoveryEnabled()) {
    return result;
  }

  const beforeKeyword = result.candidates.length;

  try {
    const keyword = await searchKeywordDiscovery(client, config.minStars, pushedAfter, {
      searchPages: KEYWORD_DISCOVERY_BUDGET.searchPages,
    });

    const merged = mergeCandidates([result.candidates, keyword.candidates]);
    const addedUnique = merged.length - beforeKeyword;

    if (keyword.failedQueries.length > 0) {
      console.warn(
        `Keyword discovery: ${keyword.failedQueries.length} queries failed (${keyword.failedQueries.join(", ")})`,
      );
    }
    console.error(
      `Keyword discovery: ${keyword.candidates.length} untagged repos from keyword queries (+${addedUnique} new vs prior pool)`,
    );

    return {
      ...result,
      candidates: merged,
      keywordDiscovery: {
        enabled: true,
        succeededQueries: keyword.succeededQueries,
        failedQueries: keyword.failedQueries,
        addedUnique,
      },
    };
  } catch (err) {
    console.error("Keyword discovery failed; continuing without keyword results:", err);
    return {
      ...result,
      keywordDiscovery: {
        enabled: true,
        succeededQueries: [],
        failedQueries: ["__all__"],
        addedUnique: 0,
      },
    };
  }
}
