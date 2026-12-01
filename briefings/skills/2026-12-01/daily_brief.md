# Skill Tastemakers — Daily Brief — 2026-12-01

_Ranking: delta_7d · 10 repos · generated 2026-12-01T08:28:40.207Z_


## 1. mattpocock/skills

https://github.com/mattpocock/skills · ★ 336626 (+6233 this week) · —

**What it does:** A collection of small, composable agent skills for Claude Code, Codex, Copilot, and other coding agents that give engineers structured workflows like issue triage and spec writing, without surrendering control over the process.

**Why now:** An independent review published this week at Scott Logic brought the Skills framework to a wider engineering audience, prompting direct comparisons to heavier approaches like BMAD.

**Build with it:** Run `npx skills@latest add mattpocock/skills -a cursor` in an existing Cursor project, invoke `/setup-matt-pocock-skills` to connect your issue tracker, and start running `/triage` on real tickets.

## 2. mvanhorn/last30days-skill

https://github.com/mvanhorn/last30days-skill · ★ 78484 (+5863 this week) · agent-skills, artificial-intelligence, automation, bot, command-line, data-science, dsh, dsh-plugin, golang, instagram, llms, nlp, osint, polymarket, python3, reddit, terminal, tiktok, twitter, youtube

**What it does:** An agent skill that queries Reddit, X, YouTube, HN, Polymarket, and GitHub in parallel, scores results by real engagement signals like upvotes and prediction-market odds, and produces a grounded 30-day brief on any person or topic.

**Why now:** The repo hit GitHub Trending number one this week and accumulated over 78,000 stars, with early HN threads flagging it as a cross-platform research alternative to single-source AI search tools.

**Build with it:** Install via `npx skills add mvanhorn/last30days-skill -g` and wire `/last30days <topic>` into a pre-meeting research workflow inside any of the 50+ supported agent hosts, including Cursor or Copilot.

## 3. Nutlope/hallmark

https://github.com/Nutlope/hallmark · ★ 63861 (+4392 this week) · —

**What it does:** Hallmark is a design ruleset for Claude Code, Cursor, and Codex that picks from fifty material-based themes, structures pages around their primary action, and lints output against specific AI-generated UI tells like eyebrow headings, tracked-capital labels, and hero sections that miss the viewport.

**Why now:** The project hit Hacker News this week and pulled roughly 4,400 stars in a single week, reflecting builder frustration with AI-generated UIs that look machine-made.

**Build with it:** Drop Hallmark into an existing Claude Code project and run `/hallmark redesign <path>` on a page to rebuild it inside one of the fifty themes while preserving its content and wiring.

## 4. lemomo-ai/lemo-opuscar

https://github.com/lemomo-ai/lemo-opuscar · ★ 23400 (+3528 this week) · agent-skills, ai-agents, ai-short-film, ai-video, animation, canvas, claude, claude-code, claude-code-plugin, claude-code-skill, creative-coding, ffmpeg, filmmaking, motion-graphics, opus-5-5, prompt-library, text-to-speech, threejs, video-production, webgl

**What it does:** Lemo-Opuscar gives Claude Code a library of 99 film-style prompts, each paired with a demo short film rendered entirely in code using Three.js, Canvas, WebGL, and FFmpeg, with no video model required.

**Why now:** The repo gained 3,528 stars this week and crossed 23,000 total, coinciding with an expansion from 33 to 99 styles across 15 categories and a refreshed gallery with per-style pages.

**Build with it:** Install the Claude Code plugin with `claude plugin marketplace add lemomo-ai/lemo-opuscar`, then give your agent a single sentence naming a style and subject to get a fully rendered video project dropped into your working folder.

## 5. stablyai/orca

https://github.com/stablyai/orca · ★ 148170 (+15293 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is a desktop, mobile, and remote IDE for running fleets of AI agents (Claude Code, Codex, Grok) across parallel git worktrees, with a coordinator agent that spawns workers and routes Slack, Linear, or GitHub bot requests back to reviewed pull requests.

**Why now:** The repo gained over 15,000 stars this week, a sharp signal of builder interest in multi-agent orchestration workflows moving from experiment to daily use.

**Build with it:** Connect Orca to an existing Claude Code subscription, point it at a GitHub repo, and configure a Slack bot trigger to get autonomous PR creation without changing your local toolchain.

## 6. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 85464 (+14061 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane (ACP stands for Agent Communication Protocol, a standard for routing tasks between coding agents) that runs Claude Code, Codex, Cursor, and other ACP-compatible agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 14,000 stars this week, tracking a broader surge in builder demand for unified multi-agent orchestration.

**Build with it:** Install the `t3` CLI via the one-liner, sign into Claude Code or Codex, and use the ACP provider config to route tasks between agents mid-thread without switching tools.

## 7. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 30665 (+13126 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands into Claude Code, giving it bug-hunting workflows derived from 681 disclosed HackerOne report patterns across 24 vulnerability classes, plus enterprise identity and infrastructure attack matrices.

**Why now:** The repo gained over 13,000 stars this week, making this a practical moment to evaluate it before the ecosystem forks and standardizes around competing skill sets.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then run the `hunt` engagement scaffolder against a target scope to get per-class detection patterns and chain templates loaded automatically by topic.

## 8. morluto/rea

https://github.com/morluto/rea · ★ 485269 (+11325 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP server (a protocol layer that lets AI agents call external tools) that connects AI agents to reverse engineering tools, letting you analyze app behavior down to native binaries across macOS, Windows, and Linux.

**Why now:** The repo spiked to over 11,000 stars this week, tracking rapid community uptake around AI-assisted binary analysis.

**Build with it:** Run `npx rea-agents setup` to wire REA into your MCP-compatible AI client, then point it at a native binary to start extracting behavior without manual disassembly.

## 9. nexu-io/open-design

https://github.com/nexu-io/open-design · ★ 110473 (+1505 this week) · agent-skills, ai-design, byok, claude-code-for-design, claude-design, codex-design, cursor-design, deepseek, deepseek-harness, design-systems, desktop-app, desktop-apps, dsh, dsh-plugin, figma-alternative, hermes-agent, local-first, prototyping, ui-generator, vibe-coding

**What it does:** OpenDesign is a local-first, open-source workspace where AI agents (Codex, Claude Code, DSH, and others) collaborate with your team to generate and iterate on prototypes, design systems, and UI components from a plain text brief.

**Why now:** The project just crossed 110,000 GitHub stars and is running a launch promotion that doubles credits for the Go tier, making this a practical window to evaluate the BYOK agent workflow before pricing normalizes.

**Build with it:** Point an existing Claude Code or Codex setup at OpenDesign Cloud using the built-in API access, then run a brief through the prototype composer to test whether your design system tokens survive an agent-driven iteration loop.

## 10. herdrdev/herdr

https://github.com/herdrdev/herdr · ★ 53740 (+1414 this week) · agent, agent-orchestration, ai, ai-agents, claude-code, cli, codex, coding-agents, developer-tools, devtools, multiplexer, rust, terminal, terminal-multiplexer, terminal-ui, tmux, tui, workspace-manager

**What it does:** herdr is a Rust terminal multiplexer built for coding agents, keeping agent sessions alive in a background server across SSH drops and restarts while exposing a CLI and socket API so agents can spawn panes, prompt each other, and surface blocked states to the user.

**Why now:** The repo gained over 1,400 stars this week, coinciding with multi-agent workflows becoming a default pattern for Claude Code, Codex, and Cursor users who need persistent, observable terminal sessions rather than ad-hoc tmux setups.

**Build with it:** Use the agent skill API (the `herdr` socket interface) to let one coding agent detect when a peer pane is blocked and auto-inject a response, wiring multi-agent handoffs without manual terminal babysitting.
