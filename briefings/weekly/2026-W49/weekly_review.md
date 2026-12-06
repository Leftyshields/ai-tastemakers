# Tastemakers Weekly — 2026-W49

_2026-11-30 – 2026-12-06 · generated 2026-12-06T22:24:02.301Z_

Three reads of the same week, in order: **strategy**, then **the stack**, then **the counts**.

## For executives

Security-focused AI tooling dominated this week, a signal that engineering teams are moving beyond code generation into automated vulnerability research and red-teaming. Claude-BugHunter packages hundreds of real-world bug patterns into a Claude Code skill bundle, while ARTEX delivers a self-hosted, AI-driven penetration testing platform. REA extends the same logic to reverse engineering, letting agents inspect binaries directly. T3 Code, a control plane that unifies Claude Code, Codex, and Cursor into one interface across desktop and mobile, continued to gain traction and suggests infrastructure-layer consolidation is underway. The watch item for Q1: teams that build internal skills libraries now will compound advantages quickly as agent orchestration platforms like Orca and T3 Code make deploying those skills nearly frictionless.

## For AI generalists

The clearest shift this week is the security community discovering Claude Code skills as a delivery format. Claude-BugHunter ships 85 skills and 16 slash commands derived from 681 HackerOne disclosed reports, turning Claude Code into a guided bug-hunting assistant with scope hygiene and vulnerability taxonomy baked in. ARTEX takes a broader architectural approach, running a planner-worker agent loop against real tools and tying every finding to captured HTTP traffic in a dual-graph audit trail. REA rounds out the security picture by wrapping reverse engineering capabilities in an MCP server, so any MCP-compatible agent can disassemble binaries or inspect runtime state without custom integration work.

On the orchestration side, Orca (from stablyai) is the week's top-starred skills project. It runs a fleet of coding agents, including Claude Code, Codex, and Grok, across parallel workspaces with chat, terminal, and mobile access, all using existing subscriptions rather than a new billing layer. T3 Code is doing something adjacent: it acts as a control plane and unified interface for ACP-compatible agents, covering desktop, web, iOS, and Android. Both projects point to the same bet: developers want to manage multiple agents from one place rather than context-switching between vendor UIs. mattpocock/skills is a quieter entry worth watching, offering small composable workflows for tasks like issue triage and spec writing, the kind of building block that tends to get widely forked.

## The numbers

Both editions tracked 47 unique repositories, but the skills side accumulated notably more stars (roughly 158,000 versus 149,000 on the OSS side), driven largely by Orca holding the top spot across all seven days. Several projects appear in both editions and ran for the full seven-day window, so their star totals reflect sustained daily momentum rather than a single viral spike. Day-one or day-two appearances like dsh-our-free-model and mattpocock/skills carry smaller totals by construction, so raw star counts understate their velocity relative to the full-week runners.

- **AI Tastemakers:** 47 unique repos · +149,458 stars gained (max 7d delta per repo) · top topics: claude-code, ai, mcp, ai-agents, claude
- **Skill Tastemakers:** 47 unique repos · +158,802 stars gained (max 7d delta per repo) · top topics: claude-code, codex, agent-skills, claude, ai-agents
- **Both lists:** 19 repo(s) appeared in OSS and Skills (DeadInternetStudios/100x-engineer-skill, TauricResearch/TradingAgents, affaan-m/ECC, ahujasid/mcp-for-blender, citrolabs/ego-lite, dickwu/apple-design-skill, elementalsouls/Claude-BugHunter, emilkowalski/skills, ethanplusai/sellbird, kajisho5/ffmpeg-skill, lemomo-ai/lemo-opuscar, morluto/rea, nexu-io/openmotion, obsidianmd/obsidian-skills, pingdotgg/t3code, qybaihe/bla, thedotmack/claude-mem, tt-a1i/archify, yetone/magpie)
- **How we ranked this week:** delta_7d
- **Held the OSS list:** BaaRai/ARTEX (7d), elementalsouls/Claude-BugHunter (7d), morluto/rea (7d), pingdotgg/t3code (5d), Ebony-Vinyl/dsh-our-free-model (2d)
- **Held the Skills list:** elementalsouls/Claude-BugHunter (7d), morluto/rea (7d), stablyai/orca (7d), pingdotgg/t3code (6d)

Today's ranked lists: [AI Tastemakers](../briefings/2026-12-06.html) · [Skill Tastemakers](../skills/briefings/2026-12-06.html)
