# AI Tastemakers — Daily Brief — 2026-12-10

_Ranking: delta_7d · 10 repos · generated 2026-12-10T08:04:31.798Z_


## 1. Panniantong/Agent-Reach

https://github.com/Panniantong/Agent-Reach · ★ 119165 (+2540 this week) · agent-infrastructure, ai-agent, ai-search, automation, bilibili, claude-code, cli, cursor, free-api, llm-tools, mcp, python, reddit-scraper, twitter-scraper, web-scraper, xiaohongshu, youtube-transcript

**What it does:** Agent Reach is a Python CLI that gives AI agents (Claude Code, Cursor, Codex) authenticated scraper access to X, Reddit, YouTube, Bilibili, and XiaoHongshu, returning clean structured data with no API fees.

**Why now:** The repo hit GitHub Trending number one for the day with over 119k stars and 2,540 added this week, a clear signal that CLI-native agent tooling is pulling serious community attention right now.

**Build with it:** Point a Claude Code session at the `agent-reach channels` command to discover available scrapers, then wire `agent-reach bilibili search` or `agent-reach youtube transcript` directly into your agent's tool-call loop as a subprocess.

## 2. morluto/rea

https://github.com/morluto/rea · ★ 495072 (+8265 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit (MCP is the open protocol for wiring tools into AI agents) that lets coding agents inspect native binaries, JavaScript and Electron apps, .NET assemblies, and websites without source code, returning findings with evidence and noted limitations.

**Why now:** The repo is gaining roughly 8,000 stars per week, a spike that lines up with agent-driven workflows becoming a standard part of shipping products.

**Build with it:** Point your Claude Code or MCP-compatible agent at an app binary and use the `rea-agents` npm package to have the agent explain and replicate a specific feature directly into your codebase.

## 3. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 95064 (+8163 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo added 8,163 stars this week, coinciding with its public launch and the simultaneous release of native iOS and Android apps for approving agent actions remotely.

**Build with it:** Install the `t3` CLI via the one-liner, point it at an existing Claude Code or Codex session, and use the phone app to approve shell commands from outside your desk.

## 4. ruvnet/ruflo

https://github.com/ruvnet/ruflo · ★ 83925 (+1151 this week) · agent-memory, agent-orchestration, agentic-ai, agentic-workflow, ai-agents, autonomous-agents, claude, claude-code, codex, hnsw, mcp, mcp-server, multi-agent, multi-agent-systems, plugins, rvf, swarm, swarm-intelligence, typescript, vector-search

**What it does:** Ruflo is an agent orchestration harness for Claude Code and Codex that coordinates multi-agent swarms with adaptive memory, vector search via HNSW indexing, and federation across model providers.

**Why now:** The repo gained over 1,100 stars this week and ships as both a Claude plugin and a Codex plugin, putting it at the intersection of two actively competing agentic platforms.

**Build with it:** Run `npx ruflo` to bootstrap a multi-agent workflow on Claude Code, then add the MCP server config to give your swarm persistent vector memory across sessions.

## 5. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 35918 (+6606 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner breaks goals into discrete intents, workers execute them with real tools, and every finding is backed by captured HTTP traffic stored in linked asset and exploration graphs.

**Why now:** The repo gained over 6,600 stars this week, a sharp spike in community attention around autonomous security tooling.

**Build with it:** Point ARTEX at a staging environment, wire in a local Ollama endpoint via the `.env` config, and let the planner run a scoped recon goal to validate autonomous finding capture end-to-end.

## 6. thesysdev/openui

https://github.com/thesysdev/openui · ★ 22231 (+6383 this week) · ag-ui, agent, agents, ai, generative-ui, javascript, langchain, llm, mastra, react

**What it does:** OpenUI is a framework-agnostic generative UI framework built around a compact streaming-first language (OpenUI Lang) that lets models output structured UI components rendered progressively in React, Vue, Svelte, Angular, SwiftUI, or Jetpack Compose, with the same output delivered as native interactive cards in Slack, Teams, Discord, Telegram, and WhatsApp via `@openuidev/channels`.

**Why now:** The repo gained 6,383 stars this week, landing on Trendshift's trending list as builder interest in structured generative UI as an alternative to markdown-only LLM output visibly accelerates.

**Build with it:** Run `npx @openuidev/cli@latest create --name genui-chat-app` to scaffold a React app with streaming, OpenUI Lang support, and library-driven prompt generation already wired together.

## 7. 21st-dev/magic-mcp <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/21st-dev/magic-mcp · ★ 6930 (+948 this week) · 21st, claude, cursor, mcp, model-context-protocol, react, tailwindcss, ui-components

**What it does:** The 21st MCP server (`@21st-dev/cli`) connects Cursor, Claude Code, Windsurf, and similar editors to a catalog of 10,000+ React/Tailwind components, with tools to search, retrieve, generate, and publish UI without leaving the editor.

**Why now:** The repo gained 948 stars this week alongside a migration from Magic MCP to the unified 21st MCP that invalidates all legacy API keys, making this a forced-upgrade moment for any team already using the old `@21st-dev/magic` config.

**Build with it:** Run `npx @21st-dev/cli@latest init --client cursor` to wire the HTTP MCP server into Cursor, then call `search` or `generate` from the agent to pull production-ready component code directly into your project.

## 8. hypit-ai/hypit

https://github.com/hypit-ai/hypit · ★ 33043 (+927 this week) · agentic-ai, ai, ai-agents, ai-video, compiler, dsl, ffmpeg, generative-ai, llm, markup-language, monorepo, plugin-system, programming-language, text-to-video, typescript, video, video-automation, video-clone, video-editing, video-generation

**What it does:** Hypit gives AI agents (Claude Code, Codex, and others) a markup language called SVML to describe video workflows anchored to words rather than timecodes, so footage, captions, B-roll, and effects can be cloned from an existing video or composed from scratch and compiled to a finished file via FFmpeg.

**Why now:** The repo hit number one on Trendshift for both overall and TypeScript daily rankings this week, signaling a sharp spike in builder attention.

**Build with it:** Point Claude Code at a viral video, let Hypit generate the SVML workflow, then run the single-command compiler to produce 100 caption and B-roll variants without touching a generation model or paying inference costs.

## 9. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 42686 (+5989 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a Flutter-based Android app (iOS in progress) that runs DeepSeek Harness on mobile, with animated desktop-overlay pets (Deepy and the whale girl) that reflect agent state such as typing, task complete, and waiting for confirmation.

**Why now:** The repo hit the Trendshift all-language daily number-one spot on 2026-10-30 and added nearly 6,000 stars this week.

**Build with it:** Sideload the arm64 APK from GitHub Releases, enable "Show outside app" for the overlay pet, and use it as a lightweight mobile front-end for an existing DeepSeek Harness workflow via the dsh-plugin interface.

## 10. backnotprop/pstack <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/backnotprop/pstack · ★ 6621 (+897 this week) · agent-skills, agentskills, ai-agents, antigravity, backnotprop, claude-code, claude-skills, codex, cursor, opencode, pstack, pstack-claude, skills

**What it does:** pstack mirrors cursor/plugins/pstack and packages Poteto's agent skills as plain `SKILL.md` files, installable into Claude Code, Codex, Cursor, OpenCode, and Antigravity via `npx skills add backnotprop/pstack`.

**Why now:** The repo gained 897 stars this week as developer interest in portable, harness-agnostic skill sets rises alongside the fragmentation of agent tooling across Claude Code, Codex, and OpenCode.

**Build with it:** Run `npx skills add backnotprop/pstack`, select the `tdd` and `architect` skills, and wire them into your Claude Code workflow to get structured test-driven and arena-reviewed code generation on demand.
