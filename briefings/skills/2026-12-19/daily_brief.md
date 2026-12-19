# Skill Tastemakers — Daily Brief — 2026-12-19

_Ranking: delta_7d · 10 repos · generated 2026-12-19T19:05:30.836Z_


## 1. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 33362 (+22069 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for macOS, Windows, and Linux that streams your screen and voice to any supported model (OpenAI, Anthropic, Gemini, OpenRouter, or local) and takes on-screen actions while you are still talking.

**Why now:** Version 0.3.0 shipped December 17, 2026, adding Windows MSI and Linux AppImage builds alongside the existing macOS release, so cross-platform testing is now viable for the first time.

**Build with it:** Clone the repo, run `make app` to start the Python brain and Freefall.app in one step, then point it at a local model via OpenRouter to test voice-driven screen automation without sending data to a third-party API.

## 2. stablyai/orca

https://github.com/stablyai/orca · ★ 196393 (+19948 this week) · ade, agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs fleets of bots (Claude Code, Codex, Grok, and others) across local or remote machines, with orchestration, parallel workspaces, and a mobile interface for async check-ins.

**Why now:** The project hit v1.4.315 this week and surfaced on Hacker News as an open-source "Conductor plus Ghostty" release, pulling fresh builder attention to its terminal and orchestration layer.

**Build with it:** Connect Orca's Slack bot integration to an existing repo so it picks up bug-fix requests from Slack, runs Claude Code as a worker agent, and returns a pull request without leaving your current workflow.

## 3. blader/humanizer

https://github.com/blader/humanizer · ★ 82474 (+2785 this week) · agent-skills, ai-humanizer, ai-writing, chatgpt, claude, claude-code, codex, cursor, humanize-ai-text, humanizer, llm, prompt-engineering, writing-tools

**What it does:** Humanizer is an agent skill that rewrites AI-generated prose to match a specific writer's voice, checking drafts against 26 patterns drawn from Wikipedia's documented signs of AI writing.

**Why now:** v5.0.0 dropped this week, making it a good moment to review what changed before wiring it into a writing workflow.

**Build with it:** Add it to Claude Code via `npx skills add blader/humanizer`, then pass it a draft alongside a short writing sample to get rewrites tuned to your voice.

## 4. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 110517 (+11661 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework by HeyGen that converts HTML, CSS, JavaScript, and media into deterministic MP4 videos, with a companion Studio app and agent-skill integrations for Claude Code, Codex, and Cursor.

**Why now:** The repo gained over 11,000 stars this week, tied to its public launch, which puts it in front of a large pool of builders for the first time.

**Build with it:** Point Claude Code at your project using the HyperFrames skill, describe a video in plain text, and get a rendered MP4 you can then edit frame-by-frame via HTML.

## 5. ahujasid/mcp-for-blender

https://github.com/ahujasid/mcp-for-blender · ★ 40073 (+1634 this week) · 3d-modeling, ai, blender, blender-addon, blender-mcp, claude, generative-ai, llm, mcp, model-context-protocol, python

**What it does:** MCP for Blender is a community plugin that connects Blender (the open-source 3D tool) to any LLM via the Model Context Protocol, enabling prompt-driven 3D modeling, scene creation, and object manipulation.

**Why now:** The repo gained over 1,600 stars this week and recently completed a PyPI rename from `blender-mcp` to `mcp-for-blender`, with a new one-command installer that auto-detects Claude Desktop, Cursor, VS Code, and several other MCP clients.

**Build with it:** Run `uvx mcp-for-blender setup` to wire Blender into your existing Cursor or Claude Desktop config, then prompt your way through scene assembly instead of manually keyframing objects.

## 6. avelino/awesome-go

https://github.com/avelino/awesome-go · ★ 200506 (+1412 this week) · awesome, awesome-list, go, golang, golang-library, hacktoberfest

**What it does:** Awesome Go is a community-curated index of Go frameworks, libraries, and tools organized by category, covering areas from authentication and AI to data structures and bot building.

**Why now:** The repo gained 1,412 stars this week, a notable spike in Go developer traffic that suggests the list is seeing renewed circulation.

**Build with it:** Browse a specific category such as Data Integration Frameworks or Authentication to shortlist libraries for your next Go service, then pin your chosen package directly into `go.mod`.

## 7. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 105628 (+8232 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,000 stars this week as Claude Code and Codex mature into daily workflows and builders look for a unified way to manage multiple agents.

**Build with it:** Install the `t3` CLI via the one-liner, point it at an already-authenticated Claude Code or Codex install, and use the phone app to approve agent commands remotely over Tailscale or T3 Connect.

## 8. yikart/AiToEarn <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/yikart/AiToEarn · ★ 30486 (+1233 this week) · agent-skills, auto-publish, codex-skills, douyin, douyin-api, dsh-plugin, electron-app, electron-react, kuaishou, kwai, mcp, mcp-server, published, shipinhao, tool, xiaohongshu

**What it does:** AiToEarn is an open-source Electron app that automates content publishing and monetization across 14 platforms, including Douyin, TikTok, YouTube, Xiaohongshu, and LinkedIn, from a single desktop interface.

**Why now:** The repo gained over 1,200 stars this week, reflecting a quick rise in interest around multi-platform AI publishing automation.

**Build with it:** Connect your own LLM via the MCP server config and use the agent skills in `skills/aitoearn/` to automate scheduled cross-platform video posts from a local workflow.

## 9. citrolabs/ego-lite

https://github.com/citrolabs/ego-lite · ★ 28695 (+1166 this week) · agent-skills, ai-agent, automation, browser, browser-automation, claude-code, codex, hermes-agent, skills, skills-sh

**What it does:** ego lite is a browser that runs AI agent web automation in isolated Spaces alongside your own session, exposing your real logins and tabs to agents like Codex or Claude Code via the `ego-browser` package without handing over control of your entire browser.

**Why now:** The repo gained over 1,100 stars this week and sits on the Trendshift trending chart, with builder interest spiking around agentic browser tooling.

**Build with it:** Point an existing Claude Code or Codex workflow at `ego-browser` to let the agent act on your already-logged-in tabs, skipping the auth setup that breaks most browser-use scripts.

## 10. morluto/rea

https://github.com/morluto/rea · ★ 504672 (+7763 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that connects AI coding agents to reverse-engineering tools for native binaries, JavaScript/Electron apps, .NET assemblies, and websites, without requiring source code.

**Why now:** The repo is trending at over 500k stars with 7,763 added this week, signaling a sharp surge in builder interest around agent-driven code analysis workflows.

**Build with it:** Install the `rea-agents` npm package and wire it into your Claude Code or MCP-compatible agent to let it inspect closed binaries and explain feature implementations directly in your existing coding workflow.
