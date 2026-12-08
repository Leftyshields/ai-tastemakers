# AI Tastemakers — Daily Brief — 2026-12-08

_Ranking: delta_7d · 10 repos · generated 2026-12-08T08:07:30.202Z_


## 1. blader/humanizer

https://github.com/blader/humanizer · ★ 78165 (+3179 this week) · agent-skills, ai-humanizer, ai-writing, chatgpt, claude, claude-code, codex, cursor, humanize-ai-text, humanizer, llm, prompt-engineering, writing-tools

**What it does:** Humanizer is a Claude Code agent skill that rewrites AI-generated text by targeting 26 documented patterns drawn from Wikipedia's Signs of AI Writing guide, without changing meaning or trying to fool AI detectors.

**Why now:** The repo gained over 3,000 stars this week as agent-generated copy becomes a standard part of shipped products and developers need a cleanup step that is principled rather than evasive.

**Build with it:** Install it into Claude Code with `/plugin marketplace add blader/humanizer` and wire `/humanizer` as a post-draft step in any content or docs pipeline.

## 2. xerj-org/xerj

https://github.com/xerj-org/xerj · ★ 25719 (+2980 this week) · agent-memory, ai-agents, bm25, claude-code, cli, code-search, cursor, database, elasticsearch, full-text-search, hybrid-search, jsonl, local-first, mcp, mcp-server, model-context-protocol, rag, rust, search-engine, vector-search

**What it does:** XERJ is a single Rust binary that indexes code, docs, JSONL, CSV, and PDFs for BM25 full-text, vector, and hybrid search, exposing an Elasticsearch-compatible API and a native MCP server so AI agents can query it directly.

**Why now:** The repo gained roughly 2,980 stars this week and hit the number-one Rust repository of the week on Trendshift, coinciding with release candidate rc.101 shipping the new XERJ Query-1 search model.

**Build with it:** Point an MCP-compatible agent like Cursor or Claude Code at the XERJ MCP server, run `autoindex` with zero config on a local codebase, and query it for code search without grep.

## 3. cheaper-inference/OmniRoute

https://github.com/cheaper-inference/OmniRoute · ★ 92873 (+1706 this week) · a2a, ai-agents, ai-gateway, anthropic, claude, claude-code, cline, codex, copilot, cursor, deepseek, free-ai, gemini, kimi, llm-gateway, mcp, openai, openai-proxy, qwen, token-saver

**What it does:** OmniRoute is a local proxy that exposes a single OpenAI-compatible `/v1` endpoint routing requests across 423 AI providers, falling back automatically on quota hits, with RTK and Caveman compression cutting token usage by up to 95%.

**Why now:** The repo added 1,706 stars this week as developers look for ways to keep Claude Code and Cursor running without hitting paid-tier limits mid-session.

**Build with it:** Point your Cursor or Cline `baseURL` at the local OmniRoute endpoint, add your free-tier API keys, and let quota-aware fallback cycle through Gemini, Qwen, and DeepSeek without touching your config again.

## 4. morluto/rea

https://github.com/morluto/rea · ★ 492915 (+9657 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that connects AI coding agents to reverse engineering tools, letting them inspect native binaries, Electron apps, .NET assemblies, and websites without source code and return evidence-backed explanations.

**Why now:** The repo gained nearly 10,000 stars this week, reflecting sharp builder interest in agent-driven code analysis workflows for closed or compiled software.

**Build with it:** Install the `rea-agents` npm package into your Claude Code or MCP-compatible agent setup, prompt it to investigate a closed app feature, and port the finding directly into your own codebase.

## 5. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 92795 (+8957 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and surfaces them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained nearly 9,000 stars this week as Claude Code and Codex CLI both see active adoption and developers want one place to orchestrate and approve agent actions across devices.

**Build with it:** Install the `t3` CLI via the one-liner, sign into an existing Claude Code or Codex session, and use the phone app to approve agent commands remotely over Tailscale or T3 Connect.

## 6. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 34390 (+8711 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph audit trail.

**Why now:** The repo gained over 8,700 stars this week, tracking rising community interest in autonomous offensive security tooling that keeps a verifiable record of what it did and why.

**Build with it:** Point ARTEX at a staging environment, wire in a local Ollama endpoint via the `.env` config, and use the approval gates to review each autonomous action before it runs.

## 7. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 36497 (+8020 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, turning Claude Code into a scoped bug-hunting assistant that produces triage-ready reports.

**Why now:** The repo gained over 8,000 stars this week as security practitioners explore what Claude Code's plugin system can do for structured red-team workflows.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, describe a target endpoint in plain English, and the relevant `hunt-*` skill fires automatically with detection patterns, payloads, and chain templates.

## 8. Donchitos/Claude-Code-Game-Studios

https://github.com/Donchitos/Claude-Code-Game-Studios · ★ 42535 (+1139 this week) · ai-agents, ai-assisted-development, anthropic, claude, claude-code, game-design, game-development, gamedev, godot, indie-game-dev, unity, unreal-engine

**What it does:** Claude Code Game Studios turns a text description into a playable browser game by running Claude Code through a fixed pipeline: clarifying questions, a one-page design brief, a first build, automated headless-browser checks, and incremental iteration via `/prototype`, `/dev-story`, and `/cut` commands.

**Why now:** The repo crossed 42,000 stars this week, riding the surge of interest in Claude Code as an agentic coding environment following Anthropic's push to expand its slash-command ecosystem.

**Build with it:** Run `/prototype <your game idea>` inside Claude Code pointed at a fork of this repo, answer the brief questions, type "Build it", and get a self-contained browser game in `prototypes/<name>/` ready for immediate iteration.

## 9. datawhalechina/hello-agents

https://github.com/datawhalechina/hello-agents · ★ 89334 (+1135 this week) · agent, llm, rag, tutorial

**What it does:** Hello-Agents is a Chinese-language, open tutorial series that teaches builders how to construct AI-native agents from first principles, covering ReAct, Plan-and-Solve, and Reflection patterns through to multi-agent systems, context engineering, memory, and agentic reinforcement learning with hands-on code.

**Build with it:** Follow Chapter 4 to implement a ReAct agent loop from scratch using the OpenAI native API via the companion [HelloAgents](https://github.com/jjyaoao/helloagents) framework, then extend it with the memory and tool-use patterns covered in later chapters.

## 10. jackwener/OpenCLI <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/jackwener/OpenCLI · ★ 32443 (+1052 this week) · agent-browser, ai-agent, ai-agents, ai-tools, automation, browser-automation, browser-use, chrome-extension, claude-code, cli, cursor, developer-tools, mcp, opencli, playwright, web-automation

**What it does:** OpenCLI turns any website into a CLI interface for AI agents, combining 170+ built-in site adapters for Reddit, Twitter/X, HackerNews, and more with general `browser` primitives that drive your already-logged-in Chrome to navigate, click, fill forms, and extract data.

**Why now:** The repo gained over 1,000 stars this week as demand grows for agent-browser tooling that skips cookie export headaches and avoids burning LLM tokens on raw page content.

**Build with it:** Install the `opencli-browser` skill in Claude Code or Cursor, then call `opencli browser open <url> --session <name>` to let your agent operate any authenticated page without touching credentials.
