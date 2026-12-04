# Skill Tastemakers — Daily Brief — 2026-12-04

_Ranking: delta_7d · 10 repos · generated 2026-12-04T11:01:08.286Z_


## 1. blader/humanizer

https://github.com/blader/humanizer · ★ 76882 (+2898 this week) · agent-skills, ai-humanizer, ai-writing, chatgpt, claude, claude-code, codex, cursor, humanize-ai-text, humanizer, llm, prompt-engineering, writing-tools

**What it does:** Humanizer is a Claude Code agent skill that rewrites AI-generated text by targeting 26 specific patterns, such as one-line closers and staged run-ups, without changing meaning.

**Why now:** The repo surfaced on Hacker News this week and picked up nearly 3,000 new stars, marking a clear spike in builder interest around AI writing cleanup tools.

**Build with it:** Install it with `/plugin marketplace add blader/humanizer` inside Claude Code, then pipe a draft through `/humanizer` to validate the rewrite loop before wiring it into any publishing workflow.

## 2. stablyai/orca

https://github.com/stablyai/orca · ★ 155483 (+15142 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE for running a fleet of coding bots (Claude Code, Codex, Grok) across parallel workspaces, with a conductor agent, chat and terminal UI, and mobile access for reviewing or stepping into agent work.

**Why now:** A "Show HN" thread this week drew early builder attention to Orca's orchestration model, pairing a conductor agent with a Ghostty-style terminal in an open-source package.

**Build with it:** Connect your existing Claude Code subscription, trigger a bot from a Slack message to fix a bug, and let Orca's coordinator agent split the task across parallel worker worktrees.

## 3. Gathin23/cleanyourtv

https://github.com/Gathin23/cleanyourtv · ★ 62861 (+1636 this week) · adb, adblock, android-tv, android-tv-launcher, apple-tv, bloatware-removal, claude-code, debloat, fire-tv, google-tv, launcher, privacy, smart-tv, sony-bravia, tcl, vibe-coding, xiaomi

**What it does:** CleanYourTV uses ADB over Wi-Fi to disable bloatware and sponsored launchers on Android TV or Google TV devices, replacing the stock home screen with a clean, Apple TV-style launcher, with no root required and a one-line restore.

**Why now:** The repo hit the number-one trending position on GitHub for the week of October 19-25, 2026, and drew coverage across 595 articles from 58 countries, making this the moment to look at it before the ecosystem consolidates around it.

**Build with it:** Point a coding assistant at the repo's Python ADB scripts to add support for a new device profile, then validate by running the quick-start flow against a test TV on your local Wi-Fi.

## 4. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 34999 (+10482 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 24 vulnerability classes, enterprise identity attack matrices, and 681 disclosed HackerOne report patterns, giving security practitioners an offensive research workflow inside Claude Code.

**Why now:** The repo gained over 10,000 stars this week, a clear sign that security practitioners are actively evaluating Claude Code as a red-team tool rather than just a code helper.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then describe a target surface in plain English to trigger the relevant `hunt-*` skill and get detection patterns, payloads, and chain templates without manual invocation.

## 5. morluto/rea

https://github.com/morluto/rea · ★ 489024 (+9282 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is a Model Context Protocol (MCP) server, a standard for connecting AI agents to external tools, that lets agents reverse engineer binaries, applications, and runtime behavior down to the native level, bridging tools like Hopper with agent workflows via `npx rea-agents setup`.

**Why now:** The repo is gaining roughly 9,000 stars per week, which is fast enough that evaluating it now, before conventions harden around binary analysis in agent toolchains, is worth the time.

**Build with it:** Point your Claude Code or MCP-compatible agent at an installed app, then use the `rea-agents` MCP to extract and annotate the binary logic behind a specific feature you want to replicate.

## 6. avelino/awesome-go

https://github.com/avelino/awesome-go · ★ 197481 (+1314 this week) · awesome, awesome-list, go, golang, golang-library, hacktoberfest

**What it does:** Awesome-go is a community-curated index of Go frameworks, libraries, and tools organized by category, covering actor models, AI, CLI tooling, data structures, and more.

**Why now:** The repository gained 1,314 stars this week, a measurable spike in Go ecosystem interest that makes it a useful signal for library discovery right now.

**Build with it:** Browse the Data Integration Frameworks or Authentication sections to find a vetted Go package, then pull it in with `go get` to validate fit before committing to it.

## 7. erkamyaman/unslop-anything <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/erkamyaman/unslop-anything · ★ 2762 (+1270 this week) · accessibility, agent-skills, agent-skills-tools, agents, agentskills, ai-slop, claude, claude-code, claude-skills, expo, flutter, frontend, ionic, jetpack-compose, mobile, react-native, swiftui, ui, ux, vibe-coding

**What it does:** `unslop-anything` is an agent skill (installable via `npx unslop-anything`) that runs 37 detector rules against mobile, web, and native app UIs to find and fix AI-generated visual and UX problems like gradient abuse, broken navigation, and silent error states.

**Why now:** The repo gained 1,270 stars this week, and a documented run on the open-source QuizHub app reduced detector findings from 39 to 0 without manual edits, giving it a concrete proof point at a moment when frustration over identical AI-default UIs is peaking.

**Build with it:** Add it to an existing Claude Code, Cursor, or Copilot workflow with `npx unslop-anything`, then run `/unslop-anything review my app` as a pre-PR step to catch AI-slop regressions before they ship.

## 8. vercel-labs/skills

https://github.com/vercel-labs/skills · ★ 42292 (+1265 this week) · —

**What it does:** `skills` is a CLI that installs reusable agent instruction sets into coding agents like Claude Code, Cursor, Codex, and 75 others, pulling them from GitHub repos or npm packages via `npx skills add`.

**Why now:** The repo gained over 1,200 stars this week alongside a surge in multi-agent tooling adoption, putting this Vercel Labs project at the center of an emerging convention for packaging and sharing agent skills.

**Build with it:** Run `npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a claude-code` in an existing project to drop a reusable instruction set directly into Claude Code's context.

## 9. ahujasid/mcp-for-blender

https://github.com/ahujasid/mcp-for-blender · ★ 37148 (+1231 this week) · 3d-modeling, ai, blender, blender-addon, blender-mcp, claude, generative-ai, llm, mcp, model-context-protocol, python

**What it does:** `mcp-for-blender` is a Python addon and MCP server that lets any LLM control Blender 3D for prompt-driven modeling, scene creation, and object manipulation.

**Why now:** The repo gained over 1,200 stars this week, and a recent rename from `blender-mcp` to `mcp-for-blender` came with a one-command installer that now auto-detects and configures Claude Desktop, Cursor, VS Code, and several other MCP clients.

**Build with it:** Run `uvx mcp-for-blender setup`, pick your MCP client from the prompt, then open Blender and issue natural-language scene instructions from your AI app to validate the core LLM-to-3D loop.

## 10. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 88987 (+8070 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,000 stars this week as multi-agent coding workflows shift from experiment to daily use, and T3 Code is positioning itself as the routing layer between agents.

**Build with it:** Install the `t3` CLI via the one-liner, wire in an existing Claude Code or Codex login, and use the ACP provider config to route tasks between agents mid-thread without leaving the interface.
