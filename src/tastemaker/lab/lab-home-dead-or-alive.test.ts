import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  LAB_DEAD_OR_ALIVE_POST_SLUG,
  labDeadOrAlivePostPublishedUrl,
  renderLabHomeDeadOrAliveSpotlightHtml,
} from "../../../scripts/lab/lab-home-copy.js";
import { buildLabPublicFile, renderLabDashboardHtml } from "../../../scripts/lab/build-lab-public.js";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

function escapeHtml(t: string): string {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

describe("Lab home Dead or Alive spotlight", () => {
  it("spotlight links to the Dead or Alive post", () => {
    const html = renderLabHomeDeadOrAliveSpotlightHtml(escapeHtml);
    expect(html).toContain("Dead or Alive, December 2026.");
    expect(html).toContain(`href="posts/${LAB_DEAD_OR_ALIVE_POST_SLUG}.html"`);
    expect(html).toContain("See all 31 projects");
    expect(html).toContain("29 of 31 are still shipping");
  });

  it("built lab index places spotlight after the hero lead", () => {
    const indexPath = path.join(repoRoot, "site/lab/index.html");
    if (!fs.existsSync(indexPath)) {
      expect(fs.existsSync(indexPath), "run npm run build:pages").toBe(true);
      return;
    }
    const html = fs.readFileSync(indexPath, "utf8");
    const leadEnd = html.indexOf("</p>", html.indexOf('class="lab-home-lead"'));
    const spotlightStart = html.indexOf("lab-home-spotlight");
    expect(leadEnd).toBeGreaterThan(-1);
    expect(spotlightStart).toBeGreaterThan(leadEnd);
    expect(html).toContain(`posts/${LAB_DEAD_OR_ALIVE_POST_SLUG}.html`);
    expect(html).not.toContain("LAB_POST_URL");
    expect(labDeadOrAlivePostPublishedUrl("https://leftyshields.github.io/ai-tastemakers")).toBe(
      "https://leftyshields.github.io/ai-tastemakers/lab/posts/dead-or-alive-december-2026.html",
    );
  });

  it("lab home no longer shows stale Caveman Next up line", () => {
    const pub = buildLabPublicFile(repoRoot, "2026-12-01");
    expect(pub.control_panel.summary.next_up?.label).not.toBe("Shorter enrichment context");
    const dashboard = renderLabDashboardHtml(pub, escapeHtml, { asOfIsoDate: "2026-12-01" });
    expect(dashboard).not.toContain("Shorter enrichment context, Oct 25, 2026");
    const caveman = pub.experiments.find((e) => e.id === "EXP-20260913-caveman-compress-skills");
    expect(caveman?.status).toBe("running");
    const plannedRow = dashboard.match(
      /lab-exp-EXP-20260913-caveman-compress-skills[\s\S]*?lab-gantt-bar-planned/,
    );
    expect(plannedRow).toBeFalsy();
  });
});