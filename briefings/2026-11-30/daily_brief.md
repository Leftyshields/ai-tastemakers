# AI Tastemakers — Daily Brief — 2026-11-30

_Ranking: delta_7d · 10 repos · generated 2026-12-01T05:40:57.481Z_


## 1. kajisho5/ffmpeg-skill

https://github.com/kajisho5/ffmpeg-skill · ★ 13110 (+3455 this week) · agent-skills, ai-agents, audio-processing, captions, claude-code, codex, coding-agent, cursor, ffmpeg, gemini-cli-extension, loudness-normalization, mcp, mcp-server, model-context-protocol, python, subtitles, transcoding, video, video-editing, whisper

**What it does:** ffmpeg-skill is a local MCP server (a protocol layer that lets coding agents call external tools) that exposes 42 FFmpeg operations, including cutting, captioning, reframing, loudness normalization, and platform-specific exports, to agents like Claude Code, Cursor, and Codex, with no cloud dependency or API keys required.

**Why now:** The repo hit GitHub Trending this week with 3,455 stars added, tracking a broader builder push to give MCP-connected agents durable, local tool access beyond text generation.

**Build with it:** Point your Claude Code or Cursor MCP config at the server via `npx ffmpeg-skill setup`, then prompt your agent to trim a clip, normalize loudness, and export a vertical short in one session.

## 2. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 85288 (+13887 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, Cursor, and other ACP-compatible coding agents on your machine and surfaces them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained nearly 14,000 stars this week, reflecting a sharp surge in builder interest around multi-agent orchestration and remote agent control.

**Build with it:** Install the `t3` CLI via the one-liner, sign into Claude Code or Codex, and use the ACP provider interface to route tasks between agents mid-thread without leaving T3 Code.

## 3. obsidianmd/obsidian-skills

https://github.com/obsidianmd/obsidian-skills · ★ 55399 (+1954 this week) · agents, agentskills, bases, chatgpt, claude, claude-code, claude-skills, cli, codex, defuddle, grok-bot, hermes, jsoncanvas, knap, markdown, md, obsidian, openclaw, opencode, skills

**What it does:** obsidian-skills packages Agent Skills-spec plugins that teach Claude, ChatGPT, Cursor, Grok Bot, and other agents to read and write Obsidian vaults (a local Markdown-based knowledge base) using Markdown, Bases, and JSON Canvas formats.

**Why now:** The repo gained nearly 2,000 stars this week, coinciding with broad multi-agent client support rolling out across Claude Code, Codex, and Kiro.

**Build with it:** Run `npx skills add https://github.com/obsidianmd/obsidian-skills` to drop Obsidian read/write capability into GitHub Copilot or any other compatible agent in one command.

## 4. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 30492 (+12958 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, turning Claude Code into a bug-hunting and red-team assistant with built-in scope hygiene, VRT mappings, and enterprise platform attack chains.

**Why now:** The repo gained nearly 13,000 stars this week, driven by security researchers actively evaluating Claude Code as a practical offensive-research tool.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then use the `hunt` engagement scaffolder to wire Burp MCP into a structured folder workflow for an authorized target.

## 5. morluto/rea

https://github.com/morluto/rea · ★ 485086 (+11142 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP server that exposes reverse-engineering capabilities, letting AI agents analyze binaries, application behavior, and native code through a unified `npx rea-agents setup` install.

**Why now:** The repo is gaining over 11,000 stars this week, a spike likely tied to recent showcases of agent-driven binary analysis.

**Build with it:** Point an MCP-compatible client like Claude Code at the REA server and use it to inspect a native binary through Hopper, surfacing disassembly and runtime behavior directly in your AI workflow.

## 6. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 27239 (+11138 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph audit trail.

**Why now:** The repo gained over 11,000 stars this week, tracking a broader surge in community interest around autonomous offensive security tooling.

**Build with it:** Point ARTEX at a staging environment, wire in a local Ollama endpoint via the `.env` config, and use the built-in scope and approval gates to run a supervised autonomous recon loop without exposing a live LLM API key.

## 7. DeadInternetStudios/100x-engineer-skill <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/DeadInternetStudios/100x-engineer-skill · ★ 2955 (+1230 this week) · agent-skills, ai-agents, claude-code, codex, cursor, formal-verification

**What it does:** 100x is a JavaScript agent skill for Claude Code, Cursor, and Codex that breaks a coding prompt into small blocks, formally verifies each block, then checks that the blocks work together before shipping.

**Why now:** The repo gained 1,230 stars this week and hit the number-one trending spot on Upstar for agent skills, reflecting a spike in adoption among teams running agentic coding workflows.

**Build with it:** Wire it into an existing Claude Code project as a skill, give it a single feature prompt, and measure whether your PR rollback rate drops below the 2% baseline the author reports.

## 8. Ebony-Vinyl/dsh-our-free-model

https://github.com/Ebony-Vinyl/dsh-our-free-model · ★ 91624 (+7705 this week) · ai-agents, deepseek, deepseek-harness, developer-tools, dsh, dsh-plugin, free-model, llm, model-provider, openai-compatible

**What it does:** dsh-our-free-model is a zero-dependency plugin for DeepSeek Harness (dsh, a runner for DeepSeek-family models) that adds free-lane model access, including DeepSeek V4.1 Flash and Kimi K3, with no login, API key, or account required, plus a local OpenAI-compatible gateway for routing other tools through the same models.

**Why now:** The repo hit number one on both GitHub Trending daily and Trendshift JavaScript weekly charts from 2026-10-05 to 2026-10-11, driven by 7,705 stars this week, reflecting strong builder appetite for no-key frontier model access.

**Build with it:** Point any OpenAI-compatible tool at the plugin's local Chat Completions gateway to get free-lane DeepSeek or Kimi inference without touching API credentials.

## 9. ahujasid/mcp-for-blender

https://github.com/ahujasid/mcp-for-blender · ★ 36520 (+1149 this week) · 3d-modeling, ai, blender, blender-addon, blender-mcp, claude, generative-ai, llm, mcp, model-context-protocol, python

**What it does:** MCP for Blender is a community addon that connects the Blender 3D creation suite to any LLM via the Model Context Protocol, enabling prompt-driven modeling, scene creation, and object manipulation.

**Why now:** The repo gained 1,149 stars this week and recently migrated its PyPI package from `blender-mcp` to `mcp-for-blender`, with a one-command installer now auto-detecting Claude Desktop, Cursor, VS Code, and several other MCP clients.

**Build with it:** Run `uvx mcp-for-blender setup`, pick your MCP client, and wire a Claude or Cursor session directly to your Blender scene to generate and manipulate 3D objects through natural language prompts.

## 10. Imbad0202/academic-research-skills

https://github.com/Imbad0202/academic-research-skills · ★ 59164 (+1071 this week) · academic-pipeline, academic-writing, ai-research, claude, claude-code, literature-review, peer-review, prompt-engineering

**What it does:** Academic Research Skills is a Claude Code plugin suite that covers the full research-to-publication pipeline, with human-in-the-loop integrity gates for citation verification, logical consistency checks, and style calibration.

**Why now:** The repo gained over 1,000 stars this week, coinciding with active citation-hallucination research, specifically Zhao et al. auditing 111 million references across 2.5 million papers, which makes the tool's trust-chain provenance features directly relevant to a live problem.

**Build with it:** Install via `/plugin marketplace add Imbad0202/academic-research-skills` in Claude Code v3.7.0 or later, then run `/ars-plan` to wire the Socratic paper-planning dialogue into your existing writing workflow.
