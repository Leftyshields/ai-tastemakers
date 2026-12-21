# AI Tastemakers — Daily Brief — 2026-12-21

_Ranking: delta_7d · 10 repos · generated 2026-12-21T22:29:27.327Z_


## 1. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 38437 (+27166 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for macOS, Windows, and Linux that streams your screen and audio to any model (OpenAI, Anthropic, Gemini, OpenRouter, or a local model) and executes desktop actions while you talk.

**Why now:** The repo crossed 27,000 stars this week, with version 0.3.0 shipping on December 17, 2026 and adding Windows MSI and Linux AppImage installers alongside the existing macOS build.

**Build with it:** Clone the repo, run `make app` to start the Python backend and launch `Freefall.app` in one step, then route to a local model via OpenRouter to test voice-driven desktop automation without sending data offsite.

## 2. affaan-m/ECC

https://github.com/affaan-m/ECC · ★ 326263 (+3681 this week) · ai-agents, anthropic, claude, claude-code, developer-tools, llm, mcp, productivity

**What it does:** ECC (Enhanced Coding Companion) is an agent harness that layers skills, persistent memory, security, and research-first workflows onto coding agents like Claude Code, Codex, Cursor, and Opencode.

**Why now:** The repo added over 3,600 stars this week as Claude Code and Opencode pick up developer adoption, making a cross-runtime harness more immediately useful.

**Build with it:** Install `ecc-universal` from npm, wire it into your Claude Code setup, and get persistent memory and AgentShield security on top of an existing coding workflow without changing your editor.

## 3. NousResearch/hermes-agent

https://github.com/NousResearch/hermes-agent · ★ 275197 (+3300 this week) · ai, ai-agent, ai-agents, anthropic, chatgpt, claude, claude-code, codex, hermes, hermes-agent, llm, nous-research, openai

**What it does:** Hermes Agent is a self-improving Python AI agent from Nous Research that turns completed tasks into reusable skills, persists memory across sessions, and connects to any OpenAI-compatible model endpoint via the `hermes model` command.

**Why now:** The repo crossed 275,000 stars with 3,300 added this week, a sharp jump driven by builder interest in its skill-creation loop and multi-model gateway support.

**Build with it:** Point Hermes at your own endpoint with `hermes model`, run a complex task, and check whether the auto-generated skill holds up on a second pass to validate the closed learning loop against your workload.

## 4. Leonxlnx/taste-skill

https://github.com/Leonxlnx/taste-skill · ★ 132042 (+2972 this week) · agent-skills, ai-agents, anti-slop, claude-code, codex, cursor, design-system, frontend, landing-page, ui-design, web-design

**What it does:** Taste Skill adds art direction to coding agents (Claude Code, Cursor, Codex), letting them pick layouts, write copy, and verify results in a browser rather than producing generic AI-generated pages.

**Why now:** The repo gained nearly 3,000 stars this week and version 2.6 shipped alongside TasteCode, a standalone free and open-source desktop app that bundles the design agent.

**Build with it:** Run `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend` in an existing project, hand your coding agent a brief and reference images, and get a styled landing page with a browser verification step built in.

## 5. yetone/magpie

https://github.com/yetone/magpie · ★ 51039 (+2468 this week) · ai-agents, chatgpt, claude, claude-code, codex, deepseek, gemini-cli, github-copilot, glm, kimi, linux, llm, llm-gateway, macos, windows

**What it does:** Magpie is a local gateway that pools multiple AI subscriptions (Claude, ChatGPT, Copilot, GLM, Kimi, and others) into one routing layer, letting any agent draw from any plan and automatically fall over when a quota runs out.

**Why now:** The repo added over 2,400 stars this week as developers hit real friction managing separate quotas across Claude Max, ChatGPT Pro, and Codex plans at the same time.

**Build with it:** Point Claude Code at Magpie's local gateway endpoint and add your ChatGPT Pro and GLM Coding Plan credentials once, so Claude Code falls back to a live plan automatically when its own quota runs out mid-session.

## 6. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 68809 (+16217 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a Flutter-based community client for Android, iOS, HarmonyOS, Windows, and Linux that connects to DeepSeek Harness and other coding agents including Claude Code, Codex, and Gemini CLI.

**Why now:** The repo hit the number-one spot on Trendshift's all-language daily ranking on 2026-10-30, adding 16,217 stars this week alone.

**Build with it:** Register a custom ACP agent under Model Channels, point it at your own backend, and get a cross-platform mobile UI without writing any client code.

## 7. mvanhorn/last30days-skill

https://github.com/mvanhorn/last30days-skill · ★ 86479 (+13859 this week) · agent-skills, ai-agents, artificial-intelligence, automation, claude-code, claude-code-plugin, claude-code-skills, claude-skills, codex, cursor, instagram, llms, mcp-server, openclaw, osint, python3, reddit, tiktok, twitter, youtube

**What it does:** An agent skill that runs parallel searches across Reddit, X, YouTube, TikTok, HN, Polymarket, and 15 or more other sources, scores results by real engagement signals like upvotes, likes, and prediction-market odds, and produces a single synthesized brief.

**Why now:** The repo hit GitHub Trending number one this week with 13,859 stars added, alongside growing builder discussion around agent skill ecosystems and Claude Code's plugin marketplace.

**Build with it:** Install via `npx skills add mvanhorn/last30days-skill -g` into any Codex, Cursor, or Copilot environment and call `/last30days [topic]` as a research step inside an existing agent workflow.

## 8. sickn33/agentic-awesome-skills <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/sickn33/agentic-awesome-skills · ★ 53416 (+1943 this week) · agent-skills, agentic-skills, ai-agent-skills, ai-agents, ai-coding, ai-workflows, antigravity, antigravity-skills, claude-code, claude-code-skills, codex-cli, codex-skills, cursor, cursor-skills, developer-tools, gemini-cli, gemini-skills, kiro, mcp, skill-library

**What it does:** Agentic Awesome Skills is a library of 3,899 or more installable `SKILL.md` files that give AI coding agents (Claude Code, Codex, Cursor, Gemini CLI) structured, repeatable procedures for tasks like PR review and database migration planning.

**Why now:** The repo peaked at GitHub Trending Global number one and Python number one this week, pulling in nearly 2,000 stars across multiple agent runtimes at once.

**Build with it:** Install a targeted skill via GitHub CLI into your Cursor or Claude Code project, then use AAS Core's local catalog to let the agent select and preview the right skill before running it.

## 9. HKUDS/Vibe-Trading

https://github.com/HKUDS/Vibe-Trading · ★ 41647 (+1596 this week) · ai-agent, algorithmic-trading, backtesting, fintech, llm, mcp, multi-agent, python, quantitative-finance, trading

**What it does:** Vibe-Trading is a Python multi-agent trading framework that gives LLM agents backtesting, algorithmic trading, and quantitative finance tools through a single command, backed by a FastAPI server and React 19 frontend.

**Why now:** The repo is adding 1,596 stars this week and holds the top GitHub ranking for the backtesting topic, a concrete signal of where builder attention is right now.

**Build with it:** Install the `vibe-trading-ai` PyPI package and wire it into an existing LLM agent to get backtesting and market analysis without building the data pipeline from scratch.

## 10. wrong-nebula/sculta

https://github.com/wrong-nebula/sculta · ★ 35216 (+10583 this week) · 3d, 3mf, ai-agents, cad, gltf, mcp, rust, step

**What it does:** Sculta is a headless 3D polyhedral modeling engine written in pure Rust, targeting AI agents that need programmatic 3D output without spinning up Blender, with a declarative pipe language, manifold CSG booleans, zero-GPU rendering, and an MCP server packed into a roughly 1.7 MB binary.

**Why now:** The repo added over 10,000 stars this week as builders look for lightweight, agent-compatible 3D tooling that fits inside automated pipelines.

**Build with it:** Point any MCP-compatible AI agent at Sculta's MCP server and use the four-tool `eval+out[]` interface to generate and export GLB models directly from natural-language prompts.
