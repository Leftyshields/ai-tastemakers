# Tastemakers Weekly — 2026-W50

_2026-12-07 – 2026-12-13 · generated 2026-12-13T08:23:39.442Z_

Three reads of the same week, in order: **strategy**, then **the stack**, then **the counts**.

## For executives

The dominant theme of W50 is infrastructure for running AI coding agents at scale, not the agents themselves. T3 Code (an open-source hub that connects Claude Code, Codex, and similar tools through one interface on any device) and Orca (a desktop and mobile IDE that orchestrates fleets of coding bots across parallel workspaces) both held trending positions every day of the week, signaling that teams are moving from experimenting with individual AI coders to managing them in coordinated workflows. Cloudflare published a security-audit skill that runs a six-phase, multi-agent review of an entire codebase, which suggests enterprise-grade quality gates for AI-generated code are arriving as packaged, reusable components rather than custom builds. The security angle was unusually loud this week, with ARTEX (a self-hosted AI penetration testing platform) and Claude-BugHunter (a 681-pattern vulnerability skill bundle) also breaking through, pointing to a consolidation of offensive security tooling around LLM orchestration. The watch item for the quarter: open-source agent control planes are maturing fast, and the team or vendor that standardizes how coding agents are triggered, monitored, and audited may define the developer platform layer of 2027.

## For AI generalists

Two clear themes dominated the builder stack this week: unified agent control planes and security-focused agent skills. On the control-plane side, both T3 Code and Orca showed sustained traction all week. T3 Code functions as a single local hub that can run Claude Code, Codex, or any ACP-compatible agent and expose them through one consistent UI across desktop, mobile, and web. Orca takes a similar idea further by managing fleets of coding bots across parallel workspaces with Slack, Linear, and GitHub integrations. REA, an MCP-compatible toolkit, also held strong across both editions. It gives coding agents the ability to reverse-engineer native binaries, Electron apps, .NET assemblies, and websites without needing source code, which is a meaningful unlock for agents working on legacy or closed codebases.

The security tooling signal was unusually concentrated. Cloudflare dropped a security-audit skill that plugs into coding agents and runs an independent six-phase multi-agent verification pass over a full codebase, making it easy to wire rigorous security review into CI. ARTEX takes a different angle as a self-hosted LLM-driven penetration testing platform where a planner breaks goals into subtasks and workers execute them against real targets, with findings tied to captured traffic through a built-in proxy. Claude-BugHunter rounds out the security cluster as a skill bundle that arms Claude Code with 681 HackerOne-derived vulnerability patterns and enterprise identity attack chains. Taken together, these three signal that AI-assisted offensive and defensive security work is shifting from ad-hoc prompting to structured, repeatable skill packages.

## The numbers

The skills edition recorded notably higher total stars gained than the open-source edition this week (roughly 212k versus 134k across similar repo counts), but that gap is largely explained by the Cloudflare security-audit skill, which alone accounted for a disproportionate share of skills-side momentum. Projects like T3 Code and REA appeared in both editions and accumulated stars independently in each, so their cross-edition totals should not be added together as if they represent distinct audiences. The seven-day consecutive appearance of morluto/rea and stablyai/orca is a reliable signal of genuine sustained interest, while projects with two- or three-day streaks may reflect a single coverage spike rather than a broad community trend.

- **AI Tastemakers:** 47 unique repos · +133,993 stars gained (max 7d delta per repo) · top topics: claude-code, mcp, ai, llm, ai-agents
- **Skill Tastemakers:** 51 unique repos · +211,853 stars gained (max 7d delta per repo) · top topics: claude-code, ai-agents, ai, codex, claude
- **Both lists:** 21 repo(s) appeared in OSS and Skills (D4Vinci/Scrapling, DietrichGebert/ponytail, OpenMontageInc/OpenMontage, ScrapeCreators/social-media-research-skills, ZhuLinsen/daily_stock_analysis, addyosmani/agent-skills, cheaper-inference/OmniRoute, elementalsouls/Claude-BugHunter, erkamyaman/rust-anything, genspark-ai/genoffice, koala73/worldmonitor, milind-soni/OpenMausBot, mksglu/context-mode, morluto/rea, mukul975/Anthropic-Cybersecurity-Skills, paperclipai/paperclip, pierridotite/mobile-agent-testers, pingdotgg/t3code, rohitg00/ai-engineering-from-scratch, ruvnet/ruflo, xerj-org/xerj)
- **How we ranked this week:** delta_7d
- **Held the OSS list:** morluto/rea (7d), pingdotgg/t3code (7d), BaaRai/ARTEX (5d), ccch1mneyyy/dsh-Go (4d), elementalsouls/Claude-BugHunter (2d), ScrapeCreators/social-media-research-skills (2d), thesysdev/openui (2d), wrong-nebula/sculta (2d)
- **Held the Skills list:** stablyai/orca (7d), pingdotgg/t3code (6d), cloudflare/security-audit-skill (5d), morluto/rea (4d), elementalsouls/Claude-BugHunter (2d)

Today's ranked lists: [AI Tastemakers](../briefings/2026-12-13.html) · [Skill Tastemakers](../skills/briefings/2026-12-13.html)
