import { describe, it, expect, vi, afterEach } from "vitest";
import {
  KEYWORD_DISCOVERY_QUERIES,
  KEYWORD_DISCOVERY_BUDGET,
  searchKeywordDiscovery,
} from "./keyword-discovery.js";
import { GitHubClient } from "./client.js";
import * as searchMod from "./search.js";

describe("keyword discovery constants", () => {
  it("uses the two approved fixed query strings", () => {
    expect(KEYWORD_DISCOVERY_QUERIES).toEqual([
      '"agent-ready" in:name,description',
      '"coding agents" in:name,description',
    ]);
    expect(KEYWORD_DISCOVERY_BUDGET.maxSearchRequests).toBe(2);
  });
});

describe("searchKeywordDiscovery", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("keeps only untagged repos and merges across queries", async () => {
    const paginate = vi.spyOn(searchMod, "paginateRepositorySearch");
    let callCount = 0;
    paginate.mockImplementation(async (_client, innerQuery) => {
      callCount += 1;
      if (innerQuery.includes("agent-ready")) {
        return {
          items: [
            {
              full_name: "meta/astryx",
              html_url: "https://github.com/meta/astryx",
              stars: 500,
              topics: [],
              description: "agent-ready toolkit",
              pushed_at: "2026-09-01T00:00:00Z",
              language: null,
              is_fork: false,
              is_archived: false,
            },
            {
              full_name: "tagged/skip",
              html_url: "https://github.com/tagged/skip",
              stars: 500,
              topics: ["llm"],
              description: "agent-ready",
              pushed_at: "2026-09-01T00:00:00Z",
              language: null,
              is_fork: false,
              is_archived: false,
            },
          ],
          failed: false,
        };
      }
      if (innerQuery.includes("coding agents")) {
        return {
          items: [
            {
              full_name: "meta/astryx",
              html_url: "https://github.com/meta/astryx",
              stars: 500,
              topics: [],
              description: "coding agents",
              pushed_at: "2026-09-01T00:00:00Z",
              language: null,
              is_fork: false,
              is_archived: false,
            },
            {
              full_name: "acme/other-untagged",
              html_url: "https://github.com/acme/other-untagged",
              stars: 100,
              topics: [],
              description: null,
              pushed_at: "2026-09-01T00:00:00Z",
              language: null,
              is_fork: false,
              is_archived: false,
            },
          ],
          failed: false,
        };
      }
      return { items: [], failed: false };
    });

    const client = new GitHubClient("token");
    const result = await searchKeywordDiscovery(client, 30, "2026-09-01", {
      searchPages: 1,
    });

    expect(callCount).toBe(2);
    expect(result.candidates.map((c) => c.full_name).sort()).toEqual([
      "acme/other-untagged",
      "meta/astryx",
    ]);
    expect(result.succeededQueries).toHaveLength(2);
    expect(result.failedQueries).toHaveLength(0);
  });

  it("continues when one query fails and records failed query labels", async () => {
    const paginate = vi.spyOn(searchMod, "paginateRepositorySearch");
    paginate.mockImplementation(async (_client, innerQuery) => {
      if (innerQuery.includes("agent-ready")) {
        return { items: [], failed: true };
      }
      return {
        items: [
          {
            full_name: "solo/untagged",
            html_url: "https://github.com/solo/untagged",
            stars: 80,
            topics: [],
            description: null,
            pushed_at: "2026-09-01T00:00:00Z",
            language: null,
            is_fork: false,
            is_archived: false,
          },
        ],
        failed: false,
      };
    });

    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const client = new GitHubClient("token");
    const result = await searchKeywordDiscovery(client, 30, "2026-09-01", {
      searchPages: 1,
    });

    expect(result.candidates).toHaveLength(1);
    expect(result.failedQueries.length).toBe(1);
    expect(result.succeededQueries.length).toBe(1);
    warn.mockRestore();
  });
});