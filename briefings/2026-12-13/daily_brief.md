# AI Tastemakers — Daily Brief — 2026-12-13

_Ranking: delta_7d · 10 repos · generated 2026-12-13T08:19:52.345Z_


## 1. DietrichGebert/ponytail

https://github.com/DietrichGebert/ponytail · ★ 210980 (+5601 this week) · agent-skills, ai-agents, claude, claude-code, claude-code-plugin, cursor-rules, developer-tools, llm, prompt-engineering, yagni

**What it does:** Ponytail is an npm skill for AI coding agents (Claude Code, Cursor, and 20 others) that injects a "laziest senior dev" heuristic, pushing the agent to delete or skip code rather than over-build.

**Why now:** Version 5 shipped as a ground-up rewrite and benchmarked across 39 real tasks, claiming -53% generated code, -41% task time, and a jump from 68% to 98% test coverage on risky logic.

**Build with it:** Drop `@dietrichgebert/ponytail` into your Claude Code config and run your next feature branch to measure how much code the agent refuses to write.

## 2. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 50305 (+11442 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a Flutter-based Android app (iOS in progress) that runs DeepSeek Harness, a coding agent runtime, on mobile and lets you remote-control your desktop from your phone.

**Why now:** The repo hit number one on Trendshift's all-language daily chart on 2026-10-30, the same week it crossed 11,000 stars.

**Build with it:** Sideload the arm64 APK from GitHub Releases, connect it to your existing DeepSeek Harness setup via the dsh-plugin interface, and use the mobile UI as a remote task-confirmation surface for your desktop coding agent.

## 3. paperclipai/paperclip

https://github.com/paperclipai/paperclip · ★ 121394 (+1673 this week) · acpx, agent-orchestration, agent-skills, agentic-ai, ai-agents, ai-engineering, ai-governance, ai-tools, autonomous-agents, claude, claude-code, claude-skills, codex, hermes, llm, mcp, multi-agent, openclaw, project-management, workflow-automation

**What it does:** Paperclip is an open-source Node.js server and React UI that lets teams assign business goals to a roster of AI coding agents (OpenClaw, Claude Code, Codex, Cursor, and others), then track tasks, budgets, permissions, and history from one dashboard.

**Why now:** The repo gained over 1,600 stars this week as multi-agent orchestration moves from experiment to daily practice across multiple agent providers.

**Build with it:** Point your existing OpenClaw or Claude Code agent at a Paperclip server, define a goal, and use the budget and permissions config to validate whether a small agent team can execute a scoped task end-to-end without manual intervention.

## 4. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 98476 (+8240 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo crossed 8,000 new stars this week as Claude Code and Codex mature into daily workflows and developers start wanting a single surface to manage multiple agent threads.

**Build with it:** Install the `t3` CLI via the one-liner curl script, connect an existing Claude Code or Codex session, and use the Git worktree support to run agent threads in isolation before committing and opening a pull request from the same interface.

## 5. wrong-nebula/sculta

https://github.com/wrong-nebula/sculta · ★ 21185 (+7998 this week) · 3d, 3mf, ai-agents, cad, gltf, mcp, rust, step

**What it does:** Sculta is a roughly 1.7 MB pure-Rust headless 3D polyhedral modeling engine built as a drop-in replacement for headless Blender in AI agent pipelines, offering a declarative pipe language, CSG booleans (shape-combining operations), zero-GPU rendering, and an MCP server in a single binary.

**Why now:** The repo gained nearly 8,000 stars this week as builders look to cut the weight of Blender subprocesses from lightweight agent tooling pipelines.

**Build with it:** Point an MCP-compatible agent at Sculta's 4-tool MCP server and use the `eval+out[]` fused call to generate and export GLB models in a single agent turn, replacing any existing headless Blender subprocess in your pipeline.

## 6. apify/apify-mcp-server

https://github.com/apify/apify-mcp-server · ★ 20560 (+1142 this week) · agents, ai, mcp, mcp-server

**What it does:** The Apify MCP server exposes thousands of ready-made web scrapers, crawlers, and automation Actors from Apify Store to any MCP-compatible AI agent via a hosted endpoint at `mcp.apify.com` or a local stdio npm package.

**Why now:** The repo gained over 1,100 stars this week as agents move from prototypes to needing real, maintained data pipelines rather than one-off scraping scripts.

**Build with it:** Point your Claude or Cursor MCP config at `https://mcp.apify.com` with OAuth, then prompt your agent to search Apify Store and run a scraper like Google Maps Scraper without installing any additional servers.

## 7. morluto/rea

https://github.com/morluto/rea · ★ 497758 (+7311 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that connects AI coding agents to reverse-engineering tools, letting them inspect native binaries, Electron apps, .NET assemblies, and websites without source code and return evidence-backed explanations.

**Why now:** The repo pulled over 7,300 new stars this week, making it a live discovery worth acting on before the tooling conventions in this space solidify.

**Build with it:** Point your Claude Code or MCP-compatible agent at REA via the npm package `rea-agents`, then ask it to investigate a specific app binary and emit a reimplemented version of one target feature.

## 8. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 39581 (+6765 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner breaks goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph audit trail.

**Why now:** The repo gained 6,765 stars this week as interest in autonomous offensive security tooling spikes across the builder community.

**Build with it:** Point ARTEX at a staging environment, wire in a local Ollama endpoint via `.env`, and use the scope and argv-prefix rules to constrain the agent to a single subdomain as a controlled first run.

## 9. ScrapeCreators/social-media-research-skills

https://github.com/ScrapeCreators/social-media-research-skills · ★ 9406 (+6684 this week) · agent-skills, ai-agents, claude-code, claude-skills, competitor-analysis, content-marketing, cursor, influencer-marketing, market-research, social-media, social-media-research, workflow-automation

**What it does:** A collection of installable AI agent skills that run complete social media research workflows, covering outlier post detection, comment mining, competitor teardowns, ad library analysis, and trend discovery across TikTok, Instagram, YouTube, Reddit, X, LinkedIn, and more via the ScrapeCreators API.

**Why now:** The repo gained 6,684 stars this week, coinciding with growing adoption of agent skill specs as composable tool surfaces inside Claude Code, Cursor, Gemini CLI, and GitHub Copilot.

**Build with it:** Run `npx skills add ScrapeCreators/social-media-research-skills` inside a Claude Code or Cursor project, set your `SCRAPECREATORS_API_KEY`, and prompt the agent to mine comments on a competitor's viral post for objections and exact audience language.

## 10. KKKKhazix/khazix-skills <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/KKKKhazix/khazix-skills · ★ 23680 (+870 this week) · agent-skills, ai-agents, claude, claude-code, codex, developer-tools, llm, skills, vibe-coding

**What it does:** KKKKhazix/khazix-skills is a collection of seven structured AI skill files, installable into Claude Code, Codex, and 40-plus compatible agents, covering multi-model collaboration, disk cleanup, research reporting, and writing style transfer.

**Why now:** The repo gained 870 stars this week as the Agent Skills open standard gains traction alongside maturing Claude Code and Codex plugin ecosystems.

**Build with it:** Install the `agent-cast` skill via `/plugin marketplace add KKKKhazix/khazix-skills` in Claude Code to route specific coding subtasks to a second model such as Gemini or GPT for independent review, without touching your current working files.
