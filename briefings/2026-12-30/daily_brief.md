# AI Tastemakers — Daily Brief — 2026-12-30

_Ranking: delta_7d · 10 repos · generated 2026-12-30T21:12:33.839Z_


## 1. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 85952 (+14688 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a Flutter/Dart mobile and desktop client (Android, iOS, HarmonyOS, Windows, macOS, Linux) for DeepSeek Harness and other coding agents including Claude Code, Codex, and Gemini CLI.

**Why now:** The repo hit Trendshift's number-one spot on the all-language daily ranking and pulled in nearly 15,000 stars this week, reflecting real demand for mobile-native agent interfaces.

**Build with it:** Register a custom ACP-compatible agent under Model Channels with a single API key, then validate the full chat and tool-use flow on Android using the provided arm64 APK, which supports in-app updates.

## 2. ahujasid/mcp-for-blender

https://github.com/ahujasid/mcp-for-blender · ★ 42681 (+1728 this week) · 3d-modeling, ai, blender, blender-addon, blender-mcp, claude, generative-ai, llm, mcp, model-context-protocol, python

**What it does:** MCP for Blender is a community plugin that connects Blender, the open-source 3D creation suite, to any LLM via the Model Context Protocol, enabling prompt-driven modeling, scene creation, and object manipulation.

**Why now:** The repo gained 1,728 stars this week and recently renamed its PyPI package from `blender-mcp` to `mcp-for-blender`, with its one-command installer now auto-detecting Claude Desktop, Cursor, VS Code, and several other MCP clients.

**Build with it:** Run `uvx mcp-for-blender setup`, point it at your existing Claude Desktop or Cursor config, and use natural-language prompts to generate and iterate on Blender scenes directly from your AI client.

## 3. clipy-recorder/clipy

https://github.com/clipy-recorder/clipy · ★ 6655 (+1439 this week) · ai-agents, ai-screen-recorder, claude-code, claude-code-mod, claude-code-plugin, codex, cursor, linux, local-first, loom-alternative, macos, mcp-server, rust, screen-recorder, screen-recording, tauri, transcription, typescript, video-to-markdown, windows

**What it does:** Clipy is a local-first, open-source screen recorder that captures audio, clicks, and screenshots into a structured format, then feeds transcripts and key-moment screenshots to AI coding agents like Claude Code, Codex, and Cursor via an MCP server and CLI plugins.

**Why now:** The repo gained 1,439 stars this week alongside the launch of a one-command setup (`npx -y @clipy/cli@latest setup`) that auto-detects and wires into whichever AI coding agents you already have installed.

**Build with it:** Run the setup command, then use the `/watch` slash command inside Claude Code to point it at a recorded walkthrough and have it automate a repetitive file-renaming or refactoring task from your demo.

## 4. openfilm/openfilm <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/openfilm/openfilm · ★ 12528 (+1365 this week) · ai-video, claude-code, codex, coding-agents, html, motion-graphics, video-agent, video-editor

**What it does:** OpenFilm turns any coding agent, including Claude Code, Codex, or its own built-in agent, into a video editor that finds footage, writes shots, cuts timelines, and mixes audio while you review and edit alongside it.

**Why now:** The repo gained 1,365 stars this week as builder interest in agentic video workflows picks up alongside broader Claude Code and Codex adoption.

**Build with it:** Run `npx skills add openfilm/openfilm` inside your existing Claude Code or Codex setup and prompt it to generate a short product video for your CLI or landing page.

## 5. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 59619 (+8948 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner breaks goals into discrete intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph audit trail.

**Why now:** The repo gained nearly 9,000 stars this week after forking as an AGPL-3.0 continuation of an earlier abandoned project, bringing renewed community momentum to an already functional codebase.

**Build with it:** Point ARTEX at a local Ollama endpoint via `.env`, run the three-command Docker setup, and use argv-prefix scope rules to gate which commands the autonomous workers can execute against a target.

## 6. BitterSecurity/Decepticon

https://github.com/BitterSecurity/Decepticon · ★ 31913 (+8804 this week) · agent, ai, ai-penetration-testing, aof, autonomous-exploit-testing, cybersecurity, generative-ai, hacking, langchain, langgraph, llm, pentest, pentesting

**What it does:** Decepticon is a Python-based autonomous red team agent that uses LangChain and LangGraph, two popular LLM orchestration libraries, to plan and execute penetration testing tasks against target systems without manual step-by-step guidance.

**Why now:** The repo gained 8,804 stars this week, putting it squarely in the security community's current conversation around agentic exploit tooling.

**Build with it:** Pull the published Docker Compose stack from the latest OSS release and point it at a lab target to see the autonomous exploit loop in action before wiring in your own LLM backend.

## 7. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 118309 (+8582 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs coding agents, including Claude Code and Codex, on your local machine and exposes a unified interface across desktop, web, and mobile so you can review and approve agent actions from anywhere.

**Why now:** The repo gained over 8,500 stars this week as demand for multi-device agent orchestration grows alongside Claude Code and Codex usage.

**Build with it:** Connect your existing Claude or Codex API key via Settings, then use the mobile app's remote-access flow to approve agent shell commands from your phone mid-session.

## 8. morluto/rea

https://github.com/morluto/rea · ★ 517061 (+8232 this week) · agent-skills, ai, android, blood, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that lets coding agents inspect compiled software locally, returning disassembled functions, module relationships, and network requests from binaries, apps, or recordings using tools like Hopper, Ghidra, or IDA.

**Why now:** The repo crossed 517,000 stars with over 8,000 added this week, making this a good moment to evaluate it before the surrounding ecosystem solidifies around particular conventions.

**Build with it:** Run `npx rea-agents setup` in a trusted folder, connect it to your MCP-compatible agent, then point it at a binary or app to get structured reverse-engineering output your agent can act on directly.

## 9. nextlevelbuilder/ui-ux-pro-max-skill

https://github.com/nextlevelbuilder/ui-ux-pro-max-skill · ★ 176567 (+8187 this week) · ai-skills, antigravity, claude, claude-code, codex, command-line, copilot, cursor-ai, html5, kiro, landing-page, mobile-ui, qoder, react, tailwindcss, trae, ui-design, uikit, windsurf-ai

**What it does:** UI UX Pro Max is a Python-based AI skill that injects 194 reasoning rules and 80 searchable UI styles into coding agents (Cursor, Windsurf, Claude Code, Copilot, and others) to guide professional UI/UX output across React, Tailwind, HTML5, and mobile targets.

**Why now:** The repo gained over 8,000 stars this week, reflecting fast uptake among developers using AI-assisted front-end workflows who want more consistent design output.

**Build with it:** Install the `ui-ux-pro-max-cli` npm package and wire it into your Cursor or Windsurf project to have the skill's reasoning rules apply automatically on every UI generation prompt.

## 10. Thysrael/Horizon

https://github.com/Thysrael/Horizon · ★ 24521 (+8162 this week) · aggregator, feishu-bot, llm, mcp, news, openclaw, personal-assistant, python, webhook

**What it does:** Horizon is a Python tool that pulls news from configurable sources, filters and summarizes it with Claude or GPT, and delivers digests via webhooks, Feishu bots, or a static site on a daily schedule.

**Why now:** The repo hit GitHub's weekly trending chart and gained over 8,000 stars this week, surfacing it to builders actively searching for self-hosted AI news pipelines.

**Build with it:** Add a custom RSS source to the sources config and wire the webhook output to your Slack channel to get a daily AI-summarized feed for any niche beat you track.
