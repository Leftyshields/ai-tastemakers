# Skill Tastemakers — Daily Brief — 2026-12-23

_Ranking: delta_7d · 10 repos · generated 2026-12-23T20:35:26.057Z_


## 1. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 41490 (+30197 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source macOS voice and screen agent (Windows and Linux in preview) that streams your screen and microphone to any model, including OpenAI, Anthropic, Gemini, OpenRouter, or a local model, and executes UI actions while you are still talking.

**Why now:** The v0.3.0 release shipped 17 Dec 2026 with cross-platform builds, and an HN thread this week put it squarely in the conversation as a self-hostable alternative to OpenAI Skydive.

**Build with it:** Clone the repo, run `make app` to wire your own OpenRouter model key into the Python brain, and test a custom voice-triggered workflow against your own desktop app.

## 2. stablyai/orca

https://github.com/stablyai/orca · ★ 207579 (+20316 this week) · ade, agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE for running a fleet of bots, including Claude Code, Codex, and Grok, across local or remote machines, with Slack, Linear, and GitHub triggers, multi-agent orchestration, and a mobile app for reviewing work on the go.

**Why now:** The project hit a "Show HN" thread this week at v1.4.321, signaling active release cadence and fresh community attention.

**Build with it:** Connect a Slack bot to your existing Claude Code subscription using Orca's bot config, then point it at a repo so it opens tested pull requests on demand without you touching a terminal.

## 3. firecrawl/firecrawl

https://github.com/firecrawl/firecrawl · ★ 223431 (+2559 this week) · ai, ai-agents, ai-crawler, ai-scraping, ai-search, crawler, data-extraction, html-to-markdown, llm, markdown, scraper, scraping, web-crawler, web-data, web-data-extraction, web-scraper, web-scraping, web-search, webscraping

**What it does:** Firecrawl converts any URL into clean Markdown or structured data for AI agents, shipping a local binary, a cloud API, and an MCP server (a standard interface for connecting tools to AI models) in one package.

**Why now:** Version 2.11.0 just shipped, and the project's llms.txt generator tool is getting attention on HN this week, with fresh momentum around feeding live web content directly to LLMs.

**Build with it:** Point your MCP-compatible agent at Firecrawl's localhost MCP server using `npx -y firecrawl-cli@latest scrape <url>` to pull live web pages as Markdown with no API key required.

## 4. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 40572 (+1761 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a skill bundle for Claude Code that loads 88 skills and 17 slash commands covering 24 vulnerability classes, 681 cited HackerOne report patterns, and enterprise identity attack chains for authorized bug-hunting and red-team work.

**Why now:** The repo gained over 1,700 stars this week as security practitioners move to treat Claude Code's skills system as a structured automation surface for offensive workflows.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then wire the Burp MCP integration to route active scan findings through the `triage-validation` skill's 7-Question Gate for scope-aware severity triage.

## 5. earendil-works/pi

https://github.com/earendil-works/pi · ★ 128917 (+1585 this week) · —

**What it does:** Pi is a minimal, extensible AI coding agent CLI, written in TypeScript, with an RPC control surface and a package system for sharing custom extensions, skills, prompt templates, and themes via npm or git.

**Why now:** The repo is gaining roughly 1,585 stars this week, reflecting a sharp spike in builder interest around customizable, self-hosted coding agent alternatives.

**Build with it:** Write a Pi extension or skill package, publish it to npm, and load it into the agent loop via the built-in package system to wire Pi into an existing project workflow.

## 6. Leonxlnx/cinetic

https://github.com/Leonxlnx/cinetic · ★ 11463 (+9560 this week) · agent-skills, claude-code, claude-skills, launch-video, motion-design, remotion

**What it does:** Cinetic is a motion design skill for coding agents that takes a plain-text brief and produces a rendered launch film, complete with animation, music, and editable source code.

**Why now:** The v3 release dropped this week with a new Studio skill, Codex CLI and Claude Code plugin installs, and a 60-second showcase film built entirely with the tool, driving nearly 10,000 new stars in seven days.

**Build with it:** Install the skill with `npx skills add Leonxlnx/cinetic --skill cinetic-studio`, then give your agent a one-line brief to generate a 20-second product demo film with editable Python source you can tweak frame by frame.

## 7. addyosmani/agent-skills

https://github.com/addyosmani/agent-skills · ★ 126461 (+1329 this week) · agent-skills, antigravity, claude-code, codex, cursor, skills

**What it does:** A set of 26 slash commands and auto-activating skills that encode senior engineering workflows, covering spec, plan, build, test, review, and ship, so AI coding agents follow consistent quality gates across the full development lifecycle.

**Why now:** The repo gained 1,329 stars this week as more teams standardize agent workflows across Claude Code, Cursor, and Codex.

**Build with it:** Run `npx skills add addyosmani/agent-skills` to install all 26 skills into your agent, then use `/build auto` to let the agent generate a plan and implement every task in a single approved pass with per-task commits.

## 8. 1jehuang/jcode

https://github.com/1jehuang/jcode · ★ 23935 (+1301 this week) · ai, ai-agent, ai-coding-agent, claude, cli, coding-agent, llm, mcp, openai, rust, terminal, tui

**What it does:** jcode is a Rust-based CLI harness that runs multiple coding agents in parallel against a single shared background process, cutting per-session RAM overhead to 0.67 MiB on headless workloads.

**Why now:** The repo gained 1,301 stars this week and carries a YC S26 badge, marking a fresh public launch with active community momentum on Discord.

**Build with it:** Install via the one-liner curl script, then invoke `jcode run` with an OpenAI API key to validate parallel agent throughput against your own codebase before committing to a multi-agent workflow.

## 9. erkamyaman/unslop-anything

https://github.com/erkamyaman/unslop-anything · ★ 5149 (+1186 this week) · accessibility, agent-skills, agent-skills-tools, agents, agentskills, ai-slop, claude, claude-code, claude-skills, expo, flutter, frontend, jetpack-compose, mobile, rea, react-native, swiftui, ui, ux, vibe-coding

**What it does:** `unslop-anything` is an agent skill that scans mobile, web, and native apps for AI-generated UI tells, such as gradient banners, sparkle icons, invented stats, and broken empty states, and fixes them automatically inside Claude Code, Cursor, Codex, Gemini CLI, or GitHub Copilot.

**Why now:** The repo gained over 1,100 stars this week as vibe-coded apps proliferate and the "AI slop" aesthetic becomes a recognized liability in shipped products.

**Build with it:** Run `npx unslop-anything` in your project root, then prompt your agent with `/unslop-anything review my app` to get a scored report and an auto-applied diff before your next deploy.

## 10. morluto/rea

https://github.com/morluto/rea · ★ 508832 (+7801 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that lets a coding agent inspect compiled apps, games, and websites locally, returning disassembled functions, module relationships, and captured network requests from tools like Hopper, Ghidra, or IDA.

**Why now:** The repo pulled over 7,800 new stars this week, reflecting a surge of builders experimenting with agent-driven reverse engineering, the practice of analyzing compiled software without access to source code.

**Build with it:** Run `npx rea-agents setup`, point it at your agent config, and wire REA as an MCP server so your agent can query binary internals directly from a chat prompt.
