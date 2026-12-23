import { promises as fs } from "node:fs";
import path from "node:path";
import os from "node:os";
import { afterEach, describe, expect, it } from "vitest";
import {
  OUTBOUND_DEST_MANIFEST_SITE_REL,
  assertRenderedEmailAllowedByManifest,
} from "./outbound-email-manifest-guard.js";
import {
  renderDigestEmailHtml,
  renderDigestEmailText,
} from "../email/html.js";
import { OutboundDestRegistry, writeOutboundDestManifest } from "./outbound-dest-manifest.js";
import type { Digest } from "../types.js";

describe("assertRenderedEmailAllowedByManifest", () => {
  let tmpDir: string;

  afterEach(async () => {
    if (tmpDir) await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it("throws when the deployed manifest file is missing", async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "outbound-guard-"));
    const html =
      '<a href="https://example.com/go/?event=outbound_link_click&dest=https%3A%2F%2Fexample.com%2Fx">link</a>';

    await expect(assertRenderedEmailAllowedByManifest(tmpDir, html)).rejects.toThrow(
      `Missing ${OUTBOUND_DEST_MANIFEST_SITE_REL}`,
    );
  });
});

function jinaReaderDigest(): Digest {
  return {
    schema_version: 1,
    run_id: "cod-33-regression",
    generated_at: "2026-12-03T19:27:00.000Z",
    ranking_mode: "delta_7d",
    topic_queries: ["llm"],
    repos: [
      {
        rank: 1,
        full_name: "jina-ai/reader",
        html_url: "https://github.com/jina-ai/reader",
        stars: 987,
        stars_gained_7d: 50,
        topics: ["llm"],
        language: "TS",
        brief:
          "**What it does:** Fetch any page with `https://r.jina.ai/`.\n\n**Why now:** Star growth.\n\n**Build with it:** Prefix a URL with the reader.",
        pushed_at: "2026-12-01T00:00:00Z",
      },
    ],
  };
}

describe("daily digest email gate vs backticked r.jina.ai brief (COD-33)", () => {
  let tmpDir: string;

  afterEach(async () => {
    if (tmpDir) await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it("passes when a brief quotes `https://r.jina.ai/` and the manifest has no r.jina.ai dest", async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "outbound-guard-jina-"));
    const registry = new OutboundDestRegistry();
    const manifestPath = path.join(tmpDir, OUTBOUND_DEST_MANIFEST_SITE_REL);
    await fs.mkdir(path.dirname(manifestPath), { recursive: true });
    await writeOutboundDestManifest(manifestPath, registry);

    const site = "https://leftyshields.github.io/ai-tastemakers";
    const allowlist = { "jina-ai/reader": "https://github.com/jina-ai/reader" };
    const digest = jinaReaderDigest();
    const html = renderDigestEmailHtml(
      digest,
      "2026-12-03",
      site,
      undefined,
      "oss",
      undefined,
      allowlist,
    );
    const text = renderDigestEmailText(
      digest,
      "2026-12-03",
      site,
      undefined,
      "oss",
      undefined,
      allowlist,
    );

    expect(text).not.toContain("%60");
    expect(text).not.toMatch(/dest=https%3A%2F%2Fr\.jina\.ai/i);
    expect(html).not.toMatch(/dest=https%3A%2F%2Fr\.jina\.ai/i);

    await expect(assertRenderedEmailAllowedByManifest(tmpDir, html, text)).resolves.toBeUndefined();
  });
});
