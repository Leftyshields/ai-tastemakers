# Tastemakers Weekly — 2026-W48

_2026-11-23 – 2026-11-29 · generated 2026-11-29T22:11:22.483Z_

Three reads of the same week, in order: **strategy**, then **the stack**, then **the counts**.

## For executives

The dominant story this week is the rapid consolidation of AI coding agents behind unified control planes. T3 Code, which lets teams run multiple AI coding agents (Claude Code, Codex, Cursor, and others) through a single interface across every platform, was the most-watched project in both open-source and agent-skills charts. Alongside it, Orca offers a similar fleet-management concept for coding agents, adding Slack, Linear, and GitHub bot integrations. On the security side, two projects, Claude-BugHunter and ARTEX, signal that AI-driven penetration testing is maturing from proof-of-concept into structured, enterprise-ready tooling with real vulnerability databases and captured evidence trails. The quarter's watch item: teams that delay standardizing on an agent orchestration layer will find themselves managing an increasingly fragmented set of one-off integrations as these control planes move fast.

## For AI generalists

The builder story this week centers on a layer sitting above individual AI coding agents. T3 Code and Orca both treat Claude Code, Codex, and their peers as interchangeable backends, exposing them through a shared interface with parallel workspaces, mobile access, and integrations into tools like Slack and GitHub. This "agent fleet" framing is new and worth watching. It suggests the competitive surface is shifting from which model you use to which orchestration layer manages your agents.

The security tooling category had an unusually strong week. Claude-BugHunter packages 84 skills and 681 curated HackerOne patterns as a Claude Code skill bundle, turning a general coding agent into a structured red-team assistant without any custom model work. ARTEX goes further with a full self-hosted platform where an LLM planner decomposes a pentest goal, dispatches workers with real tools, and stores findings with captured HTTP traffic. Meanwhile, REA adds MCP-based reverse-engineering coverage for binaries and apps without source code, and CLI-Anything generalizes the same adapter idea to desktop software like CAD editors and 3D renderers, letting agents call those tools without custom integration code.

## The numbers

Both editions are ranked by seven-day star delta only, so projects that launched earlier in the week and held attention look stronger than anything that spiked on a single day. The three full-week repeats (T3 Code, Claude-BugHunter, and REA all appeared every day in both editions) are the most reliable signal in the data, while five-day and six-day repeats are strong but may reflect a mid-week launch rather than sustained organic interest. Total star counts across the two editions are very close for the top three projects, which suggests real overlap in the audiences tracking open-source tooling and agent skills rather than two independent audiences discovering the same projects.

- **AI Tastemakers:** 41 unique repos · +117,522 stars gained (max 7d delta per repo) · top topics: claude-code, mcp, ai, claude, llm
- **Skill Tastemakers:** 46 unique repos · +138,418 stars gained (max 7d delta per repo) · top topics: claude-code, ai, claude, ai-agents, codex
- **Both lists:** 14 repo(s) appeared in OSS and Skills (D4Vinci/Scrapling, OpenMontageInc/OpenMontage, XinaTian/MROffice, ZhuLinsen/daily_stock_analysis, career-ops-hq/career-ops, cheaper-inference/OmniRoute, dimthink/PriceAI, elementalsouls/Claude-BugHunter, firecrawl/firecrawl, mdiri-ai/SoduWork, milind-soni/OpenMausBot, morluto/rea, pingdotgg/t3code, xerj-org/xerj)
- **How we ranked this week:** delta_7d
- **Held the OSS list:** elementalsouls/Claude-BugHunter (7d), morluto/rea (7d), pingdotgg/t3code (7d), Ebony-Vinyl/dsh-our-free-model (6d), BaaRai/ARTEX (5d), firecrawl/firecrawl (3d)
- **Held the Skills list:** elementalsouls/Claude-BugHunter (7d), morluto/rea (7d), pingdotgg/t3code (7d), stablyai/orca (5d), HKUDS/CLI-Anything (3d)

Today's ranked lists: [AI Tastemakers](../briefings/2026-11-29.html) · [Skill Tastemakers](../skills/briefings/2026-11-29.html)
