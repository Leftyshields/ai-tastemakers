# AI Tastemakers — Daily Brief — 2026-12-24

_Ranking: delta_7d · 10 repos · generated 2026-12-24T20:33:23.151Z_


## 1. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 42610 (+17651 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for Mac, Windows, and Linux that streams your screen, captures voice input, and drives clicks and actions using any model backend, including OpenAI, Anthropic, Gemini, OpenRouter, or a local model.

**Why now:** The project crossed 17,000 stars this week alongside the v0.3.0 release on 17 Dec 2026, which added Windows MSI and Linux AppImage builds to the existing macOS DMG.

**Build with it:** Clone the repo, run `make app` to wire up the Python brain and produce `Freefall.app` in one step, then point it at a local model via OpenRouter to test voice-driven desktop automation without sending data to external APIs.

## 2. GreyDGL/PentestGPT <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/GreyDGL/PentestGPT · ★ 17104 (+2295 this week) · large-language-models, llm, penetration-testing, python

**What it does:** PentestGPT is an autonomous penetration testing agent that runs multi-stage pipelines covering recon, exploit, and walkthrough against CTF targets or real systems, driving Claude Code or Codex CLI to execute tools without human intervention.

**Why now:** The v1.0 agentic upgrade just shipped, adding session persistence and a backend-pluggable autonomous pipeline alongside a modernized legacy mode that supports OpenAI, Gemini, DeepSeek, and Ollama, making this a natural entry point.

**Build with it:** Point the CLI at a CTF box with `pentestgpt --target <IP> --instruction "<context>"` and use the `--pentest` flag to run the asset-discovery-to-report pipeline against a scope you control.

## 3. mvanhorn/last30days-skill

https://github.com/mvanhorn/last30days-skill · ★ 87333 (+14713 this week) · agent-skills, ai-agents, artificial-intelligence, automation, claude-code, claude-code-plugin, claude-code-skills, claude-skills, codex, cursor, instagram, llms, mcp-server, openclaw, osint, python3, reddit, tiktok, twitter, youtube

**What it does:** An agent skill (a reusable command you drop into tools like Cursor or Copilot) that runs parallel searches across Reddit, X, YouTube, TikTok, HN, Polymarket, and 15-plus other sources, then scores results by real engagement signals like upvotes, likes, and prediction-market odds to produce a synthesized brief on any topic or person.

**Why now:** The repo hit GitHub Trending at number one this week with over 14,000 stars in seven days, coinciding with growing builder interest in agent-skill ecosystems like Agent Skills and Claude Code plugins.

**Build with it:** Install via `npx skills add mvanhorn/last30days-skill -g` to add `/last30days` as a global command in Cursor, Codex, or Copilot, then wire it into a research or due-diligence workflow that runs before meetings or competitive analysis sessions.

## 4. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 75219 (+13808 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a community Flutter client that runs DeepSeek Harness and other coding agents, including Claude Code, Codex, Gemini CLI, Qwen Code, and more, natively on Android, iOS, HarmonyOS, Windows, macOS, and Linux, with SSH support for controlling remote machines.

**Why now:** The repo hit the number one spot on Trendshift's all-language daily ranking on 2026-10-30 and gained nearly 14,000 stars in a week.

**Build with it:** Point the app's Model Channels config at your own ACP-compatible agent endpoint to surface a custom coding agent across all six supported platforms without writing any per-platform UI code.

## 5. farion1231/cc-switch

https://github.com/farion1231/cc-switch · ★ 163779 (+1673 this week) · ai-tools, claude-code, codex, deepseek-harness, desktop-app, grok, grokbuild, hermes, kimi-code, mcp, open-source, opencode, pi, provider-management, rust, skills, skills-management, tauri, wsl-support

**What it does:** CC Switch is a cross-platform Tauri desktop app that lets you switch API providers and manage MCP servers, Skills, and Prompts across 20-plus AI coding tools, including Claude Code, Codex, Gemini CLI, and OpenCode, without hand-editing JSON, TOML, or YAML config files.

**Why now:** The repo gained over 1,600 stars this week as developers increasingly juggle a growing number of competing CLI agents that each require separate config management.

**Build with it:** Point CC Switch at your existing Claude Code MCP config, use its UI to swap the active provider to Kimi K3.1 Pro or DeepSeek, then inspect the rewritten config file to understand the schema before automating it in your own tooling.

## 6. langbot-app/LangBot

https://github.com/langbot-app/LangBot · ★ 26910 (+1350 this week) · agent, coze, deepseek, dify, dingtalk, discord, feishu, kook, langbot, lark, line, llm, n8n, ollama, openai, plugins, qq, rag, telegram, wechat

**What it does:** LangBot is an open-source Python framework that deploys AI agents backed by OpenAI, DeepSeek, Claude, Ollama, and others into chat platforms including Slack, Discord, Telegram, WeChat, QQ, and Lark, with support for RAG knowledge bases, visual workflow editing, and a plugin marketplace.

**Why now:** The repo gained 1,350 stars this week, reflecting sustained builder interest in routing DeepSeek and Dify agents into team chat without custom infrastructure.

**Build with it:** Connect an existing Dify agent to a Discord server by wiring the Dify integration into LangBot's channel config, skipping any custom bot scaffolding.

## 7. ZhuLinsen/daily_stock_analysis

https://github.com/ZhuLinsen/daily_stock_analysis · ★ 78709 (+1220 this week) · a-stock, ai-agent, aigc, desktop-app, electron, equity-research, hk-stock, llm, mcp, quant, quantitative-finance, quantitative-trading, stock-analysis, taiwan-stock, us-stock

**What it does:** An LLM-powered stock analysis system that pulls multi-source market data for A-share, HK, US, and other markets, generates daily decision dashboards with scores, buy/sell levels, and risk alerts, then pushes reports to WeChat Work, Feishu, Telegram, Discord, Slack, or email.

**Why now:** The repo gained over 1,220 stars this week, pointing to real builder interest in automated, low-cost stock monitoring pipelines.

**Build with it:** Point your own watchlist at the GitHub Actions workflow config to get zero-cost scheduled LLM analysis reports delivered to a Telegram or Discord channel daily.

## 8. morluto/rea

https://github.com/morluto/rea · ★ 509833 (+7056 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit (MCP is a standard interface for giving AI agents access to external tools) that lets a coding agent inspect compiled binaries, app behavior, and network traffic using tools like Hopper, Ghidra, and IDA, returning structured evidence such as disassembled functions and module relationships.

**Why now:** The repo is pulling over 7,000 stars this week, reflecting a sharp surge in builder interest around agent-driven reverse engineering workflows.

**Build with it:** Run `npx rea-agents setup`, point it at your agent's MCP config, and ask the agent to explain a specific binary or web feature by having REA open it in Hopper or Ghidra directly.

## 9. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 110813 (+6985 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo crossed 110,000 stars this week with nearly 7,000 added in seven days, driven by new support for Grok Build, Kiro, and GitHub Copilot under one unified thread view.

**Build with it:** Install the `t3` CLI via the one-liner, wire in an existing Claude Code or Codex login, and use the ACP provider config to route tasks between agents mid-thread without leaving the UI.

## 10. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 51545 (+6607 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner breaks goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph audit trail.

**Why now:** The repo gained over 6,600 stars this week, reflecting sharp community interest in autonomous offensive security tooling.

**Build with it:** Point ARTEX at a staging environment, wire in a local Ollama endpoint via `.env`, and use the argv-prefix scope rules to constrain which tools the agent can invoke autonomously.
