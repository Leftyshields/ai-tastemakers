# Tastemakers Monthly — 2026-12

_2026-12-01 – 2026-12-31 · generated 2026-12-27T19:40:08.369Z_

Three reads of the same month, in order: **strategy**, then **the stack**, then **the counts**.

## For executives

December 2026 marked a decisive shift from AI coding experimentation to AI coding infrastructure. The month's dominant story is the consolidation of agent control planes: T3 Code and Orca held trending positions across all three weeks, signaling that teams are moving from using individual AI coders to managing coordinated fleets of them from a single interface. Security tooling was the most concentrated vertical, with Cloudflare's security-audit skill, ARTEX, and Claude-BugHunter together normalizing the idea that offensive and defensive security work can be packaged as reusable, auditable agent skills rather than custom builds. Purpose-built agent infrastructure also arrived in earnest, Sculta (a 1.7 MB Rust 3D engine built for agent pipelines) and HyperFrames (headless video rendering for agents) show that the support layer underneath AI agents is maturing rapidly. The strategic takeaway: teams that lock in an agent control plane and begin building an internal skills library this quarter will compound advantages quickly as enterprise governance of agent activity becomes a compliance expectation in 2027.

## For AI generalists

Three interlocking themes defined December's stack evolution. First, agent orchestration hardened into recognizable products: T3 Code ran as a persistent control plane routing work across Claude Code, Codex, and ACP-compatible agents through one interface on every platform, while Orca added fleet management, parallel workspaces, and Slack/Linear/GitHub triggers on top of a similar multi-model foundation. By month's end, the question was no longer whether to use an agent control plane but which one to standardize on.

Second, security became the most active vertical for skills development. Cloudflare's security-audit skill, which spins up isolated sub-agents to find vulnerabilities, cross-verify findings independently, and emit structured reports with attack paths, set the template for what enterprise-grade agent skills look like. Claude-BugHunter (681 HackerOne-derived patterns packaged as Claude Code skills) and ARTEX (a self-hosted planner-worker pentesting platform with a built-in MITM proxy) filled in the offensive side. Third, purpose-built rendering and modeling infrastructure for agents matured visibly: Sculta's MCP-exposed 3D engine and HyperFrames' deterministic HTML-to-MP4 pipeline both treat agents as first-class consumers of creative tooling, a category that barely existed a quarter ago.

## The numbers

The month spanned three weekly rollups covering roughly 135–141 unique OSS repos and 144–151 skills repos (with meaningful cross-edition overlap), accumulating approximately 463K stars on the OSS side and 596K on the skills side, a persistent gap explained largely by Orca's sustained seven-day presence and the Cloudflare security-audit skill's outsized single-week contribution. Projects that held the charts for the full seven-day window (Orca, REA, T3 Code in its peak weeks) reflect genuine community momentum, while two- or three-day appearances understate per-day velocity relative to those longer-running entries.

- **AI Tastemakers:** +463,191 stars gained (summed across weekly rollups) · top topics: c, l, a, u, d
- **Skill Tastemakers:** +596,377 stars gained (summed across weekly rollups) · top topics: c, l, a, u, d
- **Weekly sources:** 2026-W49, 2026-W50, 2026-W51
