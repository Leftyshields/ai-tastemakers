# AI Tastemakers — Daily Brief — 2026-12-23

_Ranking: delta_7d · 10 repos · generated 2026-12-23T20:33:22.325Z_


## 1. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 41490 (+30219 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source macOS voice and screen agent (Windows and Linux in preview) that streams your screen and mic to any model, including OpenAI, Anthropic, Gemini, OpenRouter, or a local model, and takes desktop actions while you are still talking.

**Why now:** The repo crossed 30,000 stars this week alongside its v0.3.0 release on 17 Dec 2026, which added Windows and Linux preview builds next to the stable macOS DMG.

**Build with it:** Clone the repo, run `make app` to wire in your own model endpoint via the OpenRouter config, and test a custom voice-to-click workflow against your specific desktop app.

## 2. blader/humanizer

https://github.com/blader/humanizer · ★ 83870 (+2630 this week) · agent-skills, ai-humanizer, ai-writing, chatgpt, claude, claude-code, codex, cursor, humanize-ai-text, humanizer, llm, prompt-engineering, writing-tools

**What it does:** Humanizer is an agent skill that rewrites AI-generated prose by checking against 26 specific writing patterns, stripping filler, and optionally matching a personal voice from a provided writing sample.

**Why now:** The repo gained 2,630 stars this week, a sharp signal of growing demand for post-processing tools that make LLM output less detectable as AI-written.

**Build with it:** Install via `npx skills add blader/humanizer` and wire it as a final rewrite step in any Claude Code or Cursor workflow to clean up AI-drafted copy before it ships.

## 3. mvanhorn/last30days-skill

https://github.com/mvanhorn/last30days-skill · ★ 87063 (+14443 this week) · agent-skills, ai-agents, artificial-intelligence, automation, claude-code, claude-code-plugin, claude-code-skills, claude-skills, codex, cursor, instagram, llms, mcp-server, openclaw, osint, python3, reddit, tiktok, twitter, youtube

**What it does:** An agent skill that queries Reddit, X, YouTube, TikTok, HN, Polymarket, and a dozen other sources in parallel, then scores results by real engagement signals like upvotes, likes, and prediction-market odds to produce a single synthesized brief on any topic or person.

**Why now:** The repo hit GitHub Trending number one this week with over 14,000 stars in seven days, as builder interest in multi-platform agentic search grows and single-source tools increasingly fall short against per-platform API fragmentation.

**Build with it:** Install via `/plugin marketplace add mvanhorn/last30days-skill` in Claude Code, then call `/last30days <company name>` as a research step inside any due-diligence or competitive-intel workflow to pull live cross-platform signal without managing individual API integrations yourself.

## 4. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 71264 (+13517 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a community Flutter client for Android, iOS, HarmonyOS, Windows, macOS, and Linux that runs DeepSeek Harness and other coding agents, including Claude Code, Codex, and Gemini CLI, in one UI with shared API keys managed through Model Channels.

**Why now:** The repo hit the number-one spot on Trendshift's all-language daily ranking on 2026-10-30 and gained over 13,000 stars in a week, pointing to a sharp spike in community attention.

**Build with it:** Register a custom ACP agent endpoint under Model Channels to surface your own coding tool inside the existing DSH Go UI without building a separate front end.

## 5. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 40572 (+1761 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** claude-bughunter is a Claude Code skill bundle, a set of reusable agent capabilities you install once and invoke by name, loading 88 skills and 17 slash commands that cover 24 vulnerability classes, enterprise identity attack chains, and 681 cited HackerOne report patterns into Claude's context when you describe a target.

**Why now:** The repo gained 1,761 stars this week, a clear sign of growing adoption among security practitioners using Claude Code for authorized engagements.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then add Burp MCP alongside it to get AI-guided payload suggestions feeding directly into an active proxy session.

## 6. cheaper-inference/OmniRoute

https://github.com/cheaper-inference/OmniRoute · ★ 95905 (+1557 this week) · a2a, ai-agents, ai-gateway, anthropic, claude, claude-code, cline, codex, copilot, cursor, deepseek, free-ai, gemini, kimi, llm-gateway, mcp, openai, openai-proxy, qwen, token-saver

**What it does:** OmniRoute is an AI routing layer that exposes 541 providers, 78 with free tiers and 311 free models, through a single OpenAI-compatible `/v1` endpoint, with quota-aware fallback and RTK+Caveman token compression that cuts usage by 15-95%.

**Why now:** The repo gained over 1,500 stars this week as rate limits on Claude and Gemini tighten across popular coding tools, pushing builders toward free-tier routing solutions.

**Build with it:** Point Cursor or Cline at your local OmniRoute endpoint as a drop-in OpenAI-compatible base URL to get automatic fallback across free-tier providers when any single quota runs out.

## 7. 1jehuang/jcode

https://github.com/1jehuang/jcode · ★ 23934 (+1300 this week) · ai, ai-agent, ai-coding-agent, claude, cli, coding-agent, llm, mcp, openai, rust, terminal, tui

**What it does:** jcode is a Rust-based CLI harness that runs multiple coding agents in parallel, sharing one background process to keep per-session RAM under 1 MiB on headless workloads.

**Why now:** The repo gained 1,300 stars this week and carries a fresh YC S26 badge, marking an active launch moment with real community momentum behind it.

**Build with it:** Point jcode at an existing codebase and use `jcode run` with MCP tooling to benchmark how many parallel agent sessions your machine can sustain before memory becomes a bottleneck.

## 8. harry0703/MoneyPrinterTurbo

https://github.com/harry0703/MoneyPrinterTurbo · ★ 150521 (+1190 this week) · ai-video-generator, content-creation, ffmpeg, instagram-reels, llm, python, short-video, subtitles, text-to-speech, tiktok, video-automation, video-workflow, workflow-automation, youtube-shorts

**What it does:** MoneyPrinterTurbo takes a topic or keyword and runs an automated Python pipeline to generate a video script, match stock footage, add subtitles, and produce a finished short-form video using an LLM and FFmpeg.

**Why now:** The repo gained 1,190 stars this week and recently added Kimi K3.1 Pro as a supported script-generation backend, giving builders a new high-context model option for content-heavy workflows.

**Build with it:** Point the WebUI or REST API at your own LLM key, swap in a TTS voice, and generate a batch of topic-driven short videos to test automated publishing to YouTube Shorts or TikTok.

## 9. wrong-nebula/sculta

https://github.com/wrong-nebula/sculta · ★ 36774 (+7801 this week) · 3d, 3mf, ai-agents, cad, gltf, mcp, rust, step

**What it does:** Sculta is a headless 3D polyhedral modeling engine written in pure Rust, targeting AI agents as a lightweight alternative to Blender, with a declarative pipe language, manifold CSG booleans, zero-GPU rendering, and an MCP server packed into a roughly 1.7 MB binary.

**Why now:** The repo gained 7,801 stars this week as builders look for agent-native 3D tooling that sidesteps the 953 MB Blender stack.

**Build with it:** Point an MCP-compatible AI agent at Sculta's four-tool MCP server and use `Sculta-Pipe` commands like `box | bevel | shell | cut` to generate and export GLB files in a single fused `eval+out[]` turn.

## 10. morluto/rea

https://github.com/morluto/rea · ★ 508829 (+7800 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit, MCP being the protocol that lets AI agents call external tools, that lets a coding agent inspect compiled apps, games, and websites locally, returning disassembled functions, module relationships, and network requests pulled from tools like Hopper, Ghidra, and IDA.

**Why now:** The repo is gaining roughly 7,800 stars this week, reflecting a sharp rise in builder interest around agent-driven reverse engineering workflows.

**Build with it:** Run `npx rea-agents setup`, connect it to your MCP-compatible agent such as Claude Code or Cursor, then point it at a binary to get annotated disassembly your agent can reference while reproducing a feature.
