# AI Tastemakers — Daily Brief — 2026-12-20

_Ranking: delta_7d · 10 repos · generated 2026-12-20T19:14:14.027Z_


## 1. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 35771 (+24500 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for macOS, Windows, and Linux that streams your screen, listens to your voice, and controls the desktop using any model backend, including OpenAI, Anthropic, Gemini, OpenRouter, or a locally hosted model.

**Why now:** Version 0.3.0 shipped December 17, 2026, adding Windows and Linux preview builds alongside the existing macOS release, and the repo pulled in 24,500 stars this week.

**Build with it:** Clone the repo, run `make app` to wire in your own model endpoint via the provider config, and use Freefall as a testbed for automating a specific desktop workflow against a local model instead of a cloud API.

## 2. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 67129 (+16824 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a Flutter-built mobile and desktop client (Android, iOS, HarmonyOS, Windows, Linux) for DeepSeek Harness and other coding agents including Claude Code, Codex, and Gemini CLI, giving them a shared cross-platform UI.

**Why now:** The repo hit number one on Trendshift's all-language daily ranking on 2026-10-30 and added 16,824 stars this week.

**Build with it:** Register a custom ACP agent under Model Channels to surface your own LLM-backed tool inside the same interface that already handles DSH, Claude Code, and Codex sessions.

## 3. mvanhorn/last30days-skill

https://github.com/mvanhorn/last30days-skill · ★ 86126 (+13506 this week) · agent-skills, ai-agents, artificial-intelligence, automation, claude-code, claude-code-plugin, claude-code-skills, claude-skills, codex, cursor, instagram, llms, mcp-server, openclaw, osint, python3, reddit, tiktok, twitter, youtube

**What it does:** This AI agent skill runs parallel searches across Reddit, X, YouTube, TikTok, HN, Polymarket, and 15 or more other sources, scores results by real engagement (upvotes, likes, prediction-market odds), and synthesizes them into a single brief.

**Why now:** The repo hit GitHub Trending at number 1 this week with over 13,000 new stars, coinciding with active builder interest in Claude Code plugins and agent skill registries like agentskills.io.

**Build with it:** Install via `/plugin marketplace add mvanhorn/last30days-skill` inside Claude Code, then wire `/last30days <topic>` into a pre-meeting research workflow to pull live cross-platform signal on any person or company.

## 4. wrong-nebula/sculta

https://github.com/wrong-nebula/sculta · ★ 33880 (+12695 this week) · 3d, 3mf, ai-agents, cad, gltf, mcp, rust, step

**What it does:** Sculta is a roughly 1.7 MB pure-Rust headless 3D polyhedral modeling engine built as a drop-in replacement for headless Blender in AI pipelines, offering a declarative pipe language, manifold CSG boolean operations, zero-GPU rendering, and a built-in MCP server in a single binary.

**Why now:** The repo gained roughly 12,700 stars this week, a surge that tracks closely with growing demand for MCP-compatible tools as agent tooling pipelines mature.

**Build with it:** Point an MCP-compatible AI agent at the built-in MCP server and use the four-tool `eval+out[]` interface to generate and export `.glb` or `.step` geometry in a single agent turn.

## 5. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 110934 (+10298 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework by HeyGen that converts HTML, CSS, JavaScript, and media into deterministic MP4 videos, with a companion Studio app and agent-skill integrations for Claude Code, Codex, and Cursor.

**Why now:** The repo gained over 10,000 stars this week as builder interest in HTML-to-video rendering as a first-class primitive for AI coding agents picked up sharply.

**Build with it:** Point Claude Code at the HyperFrames skill, describe a video in plain HTML, and render a local MP4 via the CLI to validate the full HTML-to-video pipeline end to end.

## 6. BitterSecurity/Decepticon

https://github.com/BitterSecurity/Decepticon · ★ 20982 (+9643 this week) · agent, ai, ai-penetration-testing, autonomous-exploit-testing, cybersecurity, generative-ai, hacking, langchain, langgraph, llm, pentest, pentesting

**What it does:** Decepticon is a Python-based autonomous red-team agent that runs LangGraph-orchestrated attack chains against target systems, going beyond basic scanning to execute multi-step exploitation workflows from a terminal CLI and Docker Compose stack.

**Why now:** The repo gained over 9,600 stars in a single week, worth tracking before the ecosystem fragments into forks.

**Build with it:** Pull the Docker Compose stack, point it at a CTF or lab target, and use the LangGraph agent loop as a customizable starting point for scripting your own exploit-chain logic.

## 7. fastrepl/anarlog <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/fastrepl/anarlog · ★ 11568 (+1440 this week) · ai-notetaker, byok, gpui, local-first, mcp, meeting-notes, notetaking, open-source, privacy, rust, sqlite, typescript, whisper

**What it does:** Anarlog is a local-first, open-source AI meeting notepad that captures device audio, transcribes on-device via Whisper or Apple Speech, and stores notes in a local SQLite database without sending a bot to join your calls.

**Why now:** The repo gained 1,440 stars this week, tracking a rise in demand for Granola alternatives that keep meeting data off third-party servers entirely.

**Build with it:** Install via `brew install --cask anarlog`, then connect your own transcription or LLM provider through the BYOK config surface to test a fully private meeting-notes pipeline on Apple Silicon.

## 8. yikart/AiToEarn <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/yikart/AiToEarn · ★ 30634 (+1362 this week) · agent-skills, auto-publish, codex-skills, douyin, douyin-api, dsh-plugin, electron-app, electron-react, kuaishou, kwai, mcp, mcp-server, published, shipinhao, tool, xiaohongshu

**What it does:** AiToEarn is an open-source Electron-based AI agent that automates content publishing and monetization across 14 platforms, including Douyin, TikTok, YouTube, Xiaohongshu, and LinkedIn, from a single desktop app.

**Why now:** The repo gained over 1,300 stars this week as builder interest in multi-platform content automation workflows picked up.

**Build with it:** Connect your own LLM via the MCP server config and use the built-in AI agent to auto-publish a single piece of content to multiple platforms in one shot.

## 9. Ryze-AI-Adgent/open-seo-mcp-claude-skills <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills · ★ 13058 (+1280 this week) · ai-seo, ai-visibility, backlinks, claude, claude-code, claude-skills, dataforseo, generative-engine-optimization, geo, geo-mcp, keyword-research, llm-seo, mcp, mcp-server, open-source-seo, rank-tracking, seo, seo-audit, seo-mcp, seo-mcp-server

**What it does:** This MIT-licensed set of Claude skills covers SEO audits, keyword research, rank tracking, backlink analysis, and AI referral review, with an optional hosted Ryze MCP connector that pulls live Search Console and GA4 data.

**Why now:** The repo gained 1,280 stars this week as MCP-connected SEO workflows attract builder attention alongside maturing Claude plugin tooling.

**Build with it:** Install via `claude plugin marketplace add Ryze-AI-Adgent/ryze-open-seo-mcp-claude-skills`, then prompt Claude with "run an SEO audit on mysite.com" to validate the audit skill against your own Search Console exports without needing a Ryze account.

## 10. citrolabs/ego-lite

https://github.com/citrolabs/ego-lite · ★ 28879 (+1254 this week) · agent-skills, ai-agent, automation, browser, browser-automation, claude-code, codex, hermes-agent, skills, skills-sh

**What it does:** ego lite is a browser that runs AI agent tasks in isolated Spaces alongside normal browsing, exposing your real logins and tabs to agents like Codex or Claude Code via the `ego-browser` package without handing them full session control.

**Why now:** The repo gained 1,254 stars this week, coinciding with active Codex and Claude Code adoption cycles where sharing authenticated browser state without extra proxy tooling is a persistent friction point.

**Build with it:** Point an existing Claude Code or Codex workflow at `ego-browser` to let the agent hit your logged-in tabs directly, skipping the separate browser driver setup that tools like browser-use require.
