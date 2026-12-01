# Skill Tastemakers — Daily Brief — 2026-11-30

_Ranking: delta_7d · 10 repos · generated 2026-12-01T05:43:08.518Z_


## 1. debpalash/VoiceStudio

https://github.com/debpalash/VoiceStudio · ★ 121022 (+4560 this week) · ai, audiobook, cuda, dubbing, elevenlabs-alternative, huggingface, local-first, mlx, omnivoice-studio, speech-to-text, text-to-speech, transcription, translate, tts, voice-ai, voice-cloning, voice-generation, voicestudio, workflow

**What it does:** VoiceStudio is a fully local, open-source Python alternative to ElevenLabs covering voice cloning, video dubbing, transcription, dictation, and audiobook creation across 646 languages, with no API key or usage bill required.

**Why now:** The project hit Hacker News twice this week and is adding roughly 4,500 stars per week.

**Build with it:** Point VoiceStudio at a short audio sample to clone a voice locally, then pipe the output into your existing text-to-speech workflow without touching a third-party API.

## 2. kajisho5/ffmpeg-skill

https://github.com/kajisho5/ffmpeg-skill · ★ 13110 (+3455 this week) · agent-skills, ai-agents, audio-processing, captions, claude-code, codex, coding-agent, cursor, ffmpeg, gemini-cli-extension, loudness-normalization, mcp, mcp-server, model-context-protocol, python, subtitles, transcoding, video, video-editing, whisper

**What it does:** ffmpeg-skill is a local MCP server (a tool that lets AI coding agents call external capabilities) that gives agents like Claude Code, Cursor, and Codex 42 FFmpeg-backed tools for cutting, captioning, reframing, loudness normalization, and platform exports, with no cloud dependencies.

**Why now:** The repo hit GitHub Trending this week with 3,455 stars added, as agent-workflow builders look for local media tooling they can run without cloud calls.

**Build with it:** Point your Claude Code or Cursor MCP config at the server via `npx ffmpeg-skill setup`, then prompt your agent to cut a clip and verify output loudness in a single session.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 147805 (+14928 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of coding bots, including Claude Code, Codex, and Grok, across parallel workspaces, with orchestration, chat or terminal modes, and mobile access using your own existing subscriptions.

**Why now:** A Hacker News "Show HN" thread surfaced this week alongside a spike of nearly 15,000 new stars, putting the project in front of a large builder audience for the first time.

**Build with it:** Connect the Orca Bots Slack integration so teammates can file a bug in Slack and receive a pull request back without opening the IDE.

## 4. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 85288 (+13885 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, Cursor, and other ACP-compatible coding agents on your own machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained nearly 14,000 stars this week, reflecting sharp builder interest in multi-agent orchestration that runs on personal hardware rather than a hosted service.

**Build with it:** Install the `t3` CLI via the one-liner, sign into Claude Code or Codex, and use T3's Git worktree support to run agent threads in isolated branches and ship pull requests without leaving the interface.

## 5. obsidianmd/obsidian-skills

https://github.com/obsidianmd/obsidian-skills · ★ 55401 (+1956 this week) · agents, agentskills, bases, chatgpt, claude, claude-code, claude-skills, cli, codex, defuddle, grok-bot, hermes, jsoncanvas, knap, markdown, md, obsidian, openclaw, opencode, skills

**What it does:** obsidian-skills is a set of Agent Skills spec-compliant plugins that teach AI agents, including Claude, ChatGPT, Cursor, and Copilot, to read and write Obsidian note vaults using Obsidian Flavored Markdown, Bases, and JSON Canvas.

**Why now:** The repo gained nearly 2,000 stars this week as builders wire Obsidian into agent tool-use workflows across Claude Code, Codex, and Kiro.

**Build with it:** Run `npx skills add https://github.com/obsidianmd/obsidian-skills` to give GitHub Copilot or any compatible agent direct access to an Obsidian vault in a single command.

## 6. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 30494 (+12955 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** claude-bughunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands into Claude, giving it bug-hunting workflows built from 681 curated HackerOne disclosed-report patterns across 24 vulnerability classes, plus enterprise identity and infrastructure attack chains.

**Why now:** The repo gained nearly 13,000 stars this week as security practitioners adopt Claude Code's skills system as a structured alternative to ad-hoc AI prompting.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, describe a target surface in plain English, and the relevant `hunt-*` skill will return detection patterns, payloads, and chain templates without any manual invocation.

## 7. farion1231/cc-switch

https://github.com/farion1231/cc-switch · ★ 158314 (+1932 this week) · ai-tools, claude-code, codex, deepseek-harness, desktop-app, grok, grokbuild, hermes, kimi-code, mcp, open-source, opencode, pi, provider-management, rust, skills, skills-management, tauri, wsl-support

**What it does:** CC Switch is a cross-platform Tauri desktop app that lets you swap API providers, including Anthropic, OpenAI, Gemini, Grok, DeepSeek, and Kimi, across Claude Code, Codex, OpenCode, and related CLI tools through a single GUI instead of hand-editing JSON, TOML, or YAML config files.

**Why now:** The repo gained nearly 2,000 stars this week, coinciding with CC Switch expanding support to cover Kimi Code and the newly sponsored Kimi K3.1 Pro model.

**Build with it:** Point CC Switch at your existing Claude Code config to manage MCP server entries and custom prompts visually, skipping direct JSON edits when swapping in a new provider endpoint.

## 8. morluto/rea

https://github.com/morluto/rea · ★ 485087 (+11143 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP server that connects AI agents to reverse engineering tools, letting them analyze app behavior, disassemble native binaries, and inspect runtime state across macOS, Windows, and Linux.

**Why now:** The repo gained over 11,000 stars this week, driven by active showcases and Discord sharing around its Hopper and binary analysis workflows.

**Build with it:** Run `npx rea-agents setup` to wire REA into your MCP-compatible client, then point it at a native binary to let an agent walk through disassembly and explain behavior without leaving your coding environment.

## 9. Folkbench/folkbench <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/Folkbench/folkbench · ★ 4989 (+1640 this week) · ai-coding, aider, api-gateway, api-relay, benchmark, claude, claude-code, codex, data-security, deepseek, developer-tools, gemini, gemini-cli, llm, llm-benchmark, model-evaluation, openai-api, opencode, rust, tauri

**What it does:** Folkbench tracks AI API relay services, third-party endpoints that resell access to Claude, GPT, Gemini, and DeepSeek, monitoring them for model degradation, pricing accuracy, and availability, and ships a desktop app called Switch for routing Claude Code, Codex, and Gemini CLI traffic through those relays.

**Why now:** The repo gained 1,640 stars this week as Claude Code and Gemini CLI adoption accelerates and developers look for cheaper or more available relay access to frontier models.

**Build with it:** Point Claude Code or Gemini CLI at a relay endpoint discovered through the Folkbench rankings, then check the degradation probe results on folkbench.com/arena to confirm the relay is serving the full model before committing to production use.

## 10. backnotprop/plannotator

https://github.com/backnotprop/plannotator · ★ 15922 (+1536 this week) · agents, claude-code, code-review, codex, obsidian, opencode, pi-mono, plan-mode, skills

**What it does:** Plannotator is a local, browser-based review surface that plugs into AI coding agents, including Claude Code, Codex, and Gemini CLI, so you can annotate plans, specs, and HTML artifacts, review diffs, and send feedback back to the agent in one click.

**Why now:** The repo gained 1,536 stars this week alongside the launch of the Plannotator Inbox feature, a multi-agent review layer that surfaces decisions and prototypes from agents across a shared inbox.

**Build with it:** Wire Plannotator into Claude Code or Codex via its hooks and commands config, then use the guided code-review flow to let an agent sort a large diff into prioritized chapters before you annotate and return feedback.
