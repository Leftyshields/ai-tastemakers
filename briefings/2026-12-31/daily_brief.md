# AI Tastemakers — Daily Brief — 2026-12-31

_Ranking: delta_7d · 10 repos · generated 2026-12-31T21:18:09.602Z_


## 1. firecrawl/firecrawl

https://github.com/firecrawl/firecrawl · ★ 227260 (+3537 this week) · ai, ai-agents, ai-crawler, ai-scraping, ai-search, crawler, data-extraction, html-to-markdown, llm, markdown, scraper, scraping, web-crawler, web-data, web-data-extraction, web-scraper, web-scraping, web-search, webscraping

**What it does:** Firecrawl is a web-scraping and data-extraction API that converts any URL into clean Markdown or structured data, with an MCP server and CLI included for direct agent integration.

**Why now:** The project gained 3,537 stars this week alongside the launch of Firecrawl Keyless, which lets builders call the API and MCP server with no signup or API key, capped per IP per day.

**Build with it:** Point an AI agent at the MCP server on localhost using `npx -y firecrawl-cli@latest scrape <url>` to pipe clean Markdown into your agent's context without writing any scraping code.

## 2. gary23w/f-ck_data_brokers

https://github.com/gary23w/f-ck_data_brokers · ★ 14776 (+3089 this week) · ccpa, cli, data-brokers, data-deletion, gdpr, lgpd, mcp, mcp-server, model-context-protocol, opt-out, personal-data, pipeda, privacy, privacy-tools, python

**What it does:** `f*ck_data_brokers.py` is a single-file, zero-dependency Python script that sends opt-out and deletion requests to nearly 900 data brokers on your behalf, keeping all personal details local to your machine.

**Why now:** The repo gained 3,089 stars this week and exposes an MCP server interface, putting it squarely in the path of agent tooling built on the Model Context Protocol.

**Build with it:** Wire the MCP server into your existing Claude or compatible MCP client config to let an AI agent trigger opt-out requests without any manual form-filling.

## 3. Ebony-Vinyl/dsh-our-free-model

https://github.com/Ebony-Vinyl/dsh-our-free-model · ★ 103791 (+2226 this week) · ai-agents, ai-gateway, deepseek, deepseek-harness, desktop-app, dsh, dsh-plugin, extension-marketplace, llm, llm-gateway, local-ai, local-studio, macos, model-provider, model-router, openai-compatible, self-hosted, self-update, trae, windows-desktop

**What it does:** OFM is a local AI gateway that proxies 170-plus model providers through a unified OpenAI/Anthropic-compatible endpoint, reusing existing client login sessions so multiple tools share one configuration without separate API keys.

**Why now:** The repo hit number one on GitHub's daily trending chart and topped the JavaScript weekly rankings for the week of October 5-11, 2026, marking a clear spike in builder attention.

**Build with it:** Point your local Codex or Claude Code config at OFM's local endpoint to route requests across DeepSeek, Kimi, and Gemini accounts without touching each tool's credentials separately.

## 4. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 87266 (+12047 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a community mobile and desktop client for Android, iOS, HarmonyOS, Windows, macOS, and Linux that connects to DeepSeek Harness and other coding agents including Claude Code, Codex, and Gemini CLI, built in Flutter/Dart.

**Why now:** The repo hit the number-one spot on Trendshift's all-language daily ranking on 2026-10-30, adding over 12,000 stars this week.

**Build with it:** Register a custom ACP agent endpoint under Model Channels to surface your own coding tool inside the DSH Go UI without rebuilding the client.

## 5. bytedance/deer-flow

https://github.com/bytedance/deer-flow · ★ 88215 (+1454 this week) · agent, agentic, agentic-framework, agentic-workflow, ai, ai-agents, deep-research, harness, langchain, langgraph, langmanus, llm, multi-agent, nodejs, podcast, python, superagent, typescript

**What it does:** DeerFlow is an open-source super-agent harness from ByteDance that orchestrates sub-agents, memory, and sandboxes to handle long-horizon research, coding, and creation tasks via extensible skills.

**Why now:** DeerFlow 2.0 launched as a ground-up rewrite this week, hit number one on GitHub Trending on February 28th, and shares no code with v1, making it a fresh surface to evaluate.

**Build with it:** Run `make setup` followed by `make docker-start` to spin up the full harness locally, then wire in your own LLM key via `config.yaml` to test multi-step research workflows against a sandboxed sub-agent.

## 6. BitterSecurity/Decepticon

https://github.com/BitterSecurity/Decepticon · ★ 33091 (+9529 this week) · agent, ai, ai-penetration-testing, aof, autonomous-exploit-testing, cybersecurity, generative-ai, hacking, langchain, langgraph, llm, pentest, pentesting

**What it does:** Decepticon is a Python-based autonomous red team agent that uses LangGraph, a graph-based workflow orchestration library, and LLM reasoning to plan and execute penetration testing workflows beyond basic scanning.

**Why now:** The repo gained 9,529 stars this week, a spike that puts it at the center of active security tooling conversations right now.

**Build with it:** Wire Decepticon into an existing pentest lab environment and use its LangGraph agent loop as the orchestration layer to automate exploit chaining against a target scope.

## 7. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 60905 (+9360 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP request/response evidence across two linked graphs.

**Why now:** The repo gained over 9,000 stars this week following its relaunch as a community continuation of the original project under the AGPL-3.0 license.

**Build with it:** Point ARTEX at a bug bounty target by configuring scope rules and an Anthropic or Ollama endpoint in `.env`, then trigger an autonomous scan through the web UI at `localhost:8787` to validate the evidence-backed findings workflow.

## 8. 0x0funky/agent-sprite-forge

https://github.com/0x0funky/agent-sprite-forge · ★ 15866 (+8773 this week) · agent-skills, antigravity, claude-code, codex, gemini, grok, grok-build, pixel-art, sprite-generator

**What it does:** Agent Sprite Forge provides agent skills for Claude Code, Codex, Grok, and Antigravity that convert a text prompt or reference image into 2D game sprites, animations, maps, and playable browser games across eight distinct art styles.

**Why now:** The repo gained 8,773 stars this week, a burst of builder interest that makes it a live coordination point for the pixel-art tooling community.

**Build with it:** Drop the agent skills into an existing Claude Code workflow and prompt it with a character description plus a target style such as "16-bit" or "HD-2D" to get back a sprite sheet with moves, without needing a separate API key.

## 9. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 119433 (+8620 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs coding agents including Claude Code and Codex on your local machine, exposing a unified interface across desktop, web, and mobile for starting threads and approving agent actions remotely.

**Why now:** The repo gained over 8,600 stars this week, reflecting a sharp spike in builder interest around remote agent orchestration.

**Build with it:** Connect your existing Claude or Codex API key via Settings, then use the mobile app to approve agent shell commands mid-session without returning to your desk.

## 10. morluto/rea

https://github.com/morluto/rea · ★ 518279 (+8446 this week) · agent-skills, ai, android, blood, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit, where MCP is a standard protocol for connecting AI agents to external tools, that lets a coding agent inspect compiled apps, games, and websites locally, returning disassembled functions, module relationships, and network requests via Hopper, Ghidra, or IDA.

**Why now:** The repo gained over 8,000 stars this week, reflecting a sharp rise in builder interest around AI-driven reverse engineering workflows.

**Build with it:** Run `npx rea-agents setup`, connect it to your agent via MCP, then point it at a binary to get annotated disassembly your agent can reference while reimplementing a feature.
