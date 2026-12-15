# Skill Tastemakers — Daily Brief — 2026-12-15

_Ranking: delta_7d · 10 repos · generated 2026-12-15T11:59:00.628Z_


## 1. cloudflare/security-audit-skill

https://github.com/cloudflare/security-audit-skill · ★ 87830 (+58586 this week) · —

**What it does:** A coding-agent skill (compatible with OpenCode, Claude Code, and Codex) that audits a full codebase for security defects using a six-phase workflow of isolated sub-agents, then produces findings with attack paths, impact assessments, and independent verification.

**Why now:** Cloudflare open-sourced this week to an HN discussion that hit 213 points, describing it as the single repo that seeded their internal fleet-wide vulnerability discovery harness.

**Build with it:** Copy the skill into your harness skills directory (for example `~/.config/opencode/skills/`), mount the target repo read-only inside a Docker container, and invoke it with a prompt like "security audit this codebase" to get a structured findings report without touching your host environment.

## 2. debpalash/VoiceStudio

https://github.com/debpalash/VoiceStudio · ★ 128228 (+3787 this week) · ai, audiobook, cuda, dubbing, elevenlabs-alternative, huggingface, local-first, mlx, omnivoice-studio, speech-to-text, text-to-speech, transcription, translate, tts, voice-ai, voice-cloning, voice-generation, voicestudio, workflow

**What it does:** VoiceStudio is a fully local, open-source Python app for voice cloning, video dubbing, transcription, and audiobook creation across 646 languages, built as a self-hosted alternative to ElevenLabs.

**Why now:** The project hit v0.6.1 this week and is trending on Trendshift, with fresh HN submissions surfacing it to builders actively comparing local text-to-speech options.

**Build with it:** Point VoiceStudio at a short audio sample to clone a voice locally, then pipe the output into a dubbing workflow using its built-in 646-language support, without sending audio to any external API.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 184771 (+20104 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of AI coding bots (Claude Code, Codex, Grok) across local or remote machines, with a coordinator that spawns parallel worker agents in isolated workspaces and surfaces blockers via Slack, Linear, or GitHub.

**Why now:** The project hit v1.4.310 this week and an HN thread called out its open-source Conductor and Ghostty terminal integration, drawing fresh attention to its multi-agent orchestration model.

**Build with it:** Connect an existing Claude Code subscription, trigger a bot from a Slack message to fix a bug, and review the resulting pull request inside Orca's Chat UI without leaving the conversation context.

## 4. kajisho5/ffmpeg-skill

https://github.com/kajisho5/ffmpeg-skill · ★ 16867 (+1795 this week) · agent-skills, ai-agents, audio-processing, captions, claude-code, codex, coding-agent, cursor, ffmpeg, gemini-cli-extension, loudness-normalization, mcp, mcp-server, model-context-protocol, python, subtitles, transcoding, video, video-editing, whisper

**What it does:** ffmpeg-skill is an MCP server (a protocol layer that lets agents call local tools) that gives coding agents (Claude Code, Cursor, Codex) direct access to 41 local FFmpeg tools covering cutting, captions, reframing, loudness normalization, and platform exports, with no cloud dependency or API keys.

**Why now:** The repo hit GitHub Trending this week and gained nearly 1,800 stars as agent-native tooling around local media processing spreads across Claude Code and Codex workflows.

**Build with it:** Point your MCP client at the server via `npx ffmpeg-skill setup` and let your agent run `caption.py --animate pop --karaoke` on a local clip to verify the full edit-and-measure loop end to end.

## 5. clipy-recorder/clipy <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/clipy-recorder/clipy · ★ 3933 (+1789 this week) · agent-readable, ai-agents, ai-screen-recorder, arec, claude-code, claude-code-plugin, codex, cursor, local-first, macos, mcp-server, privacy, rust, screen-recorder, screen-recording, tauri, transcription, typescript, video-to-markdown, windows

**What it does:** Clipy is an open-source, AI-native screen recorder that lets coding agents like Claude Code, Codex, and Cursor watch videos and see your screen by delivering transcripts, key moments, and screenshots in an agent-readable format.

**Why now:** The repo gained 1,789 stars this week alongside a Claude Code plugin integration (`/plugin marketplace add clipy-recorder/clipy`) that requires zero account setup, arriving as Claude Code's plugin marketplace picks up real adoption.

**Build with it:** Install the Claude Code plugin and point it at a Loom or local `.mov` file using `/watch` to validate whether your agent can extract bug reports or setup steps from recorded walkthroughs.

## 6. farion1231/cc-switch

https://github.com/farion1231/cc-switch · ★ 161472 (+1662 this week) · ai-tools, claude-code, codex, deepseek-harness, desktop-app, grok, grokbuild, hermes, kimi-code, mcp, open-source, opencode, pi, provider-management, rust, skills, skills-management, tauri, wsl-support

**What it does:** CC Switch is a cross-platform Tauri desktop app that lets you switch API providers and manage MCP servers, Skills, and Prompts across 20+ AI coding tools (Claude Code, Codex, Gemini CLI, OpenCode, and others) without hand-editing JSON, TOML, or YAML config files.

**Why now:** The repo gained over 1,600 stars this week as newly supported tools like Kimi Code and DeepSeek Harness join an already crowded provider landscape, making multi-provider config management a live daily pain.

**Build with it:** Point CC Switch at your existing Claude Code config and use its MCP manager UI to add or swap MCP servers across tools in one click, replacing manual `claude_desktop_config.json` edits.

## 7. obsidianmd/obsidian-skills

https://github.com/obsidianmd/obsidian-skills · ★ 58891 (+1646 this week) · agents, agentskills, bases, chatgpt, claude, claude-code, claude-skills, cli, codex, defuddle, grok-bot, hermes, jsoncanvas, knap, markdown, md, obsidian, openclaw, opencode, skills

**What it does:** obsidian-skills packages Agent Skills-spec plugins that let any compatible agent (Claude Code, ChatGPT, Cursor, and others) read and write Obsidian vaults, Markdown, Bases, and JSON Canvas files, wiring a local knowledge base directly into agent workflows.

**Why now:** The repo gained 1,646 stars this week, tracking a spike in developer interest around agent-native local knowledge workflows.

**Build with it:** Install via `npx skills add https://github.com/obsidianmd/obsidian-skills` to wire Obsidian vault access into GitHub Copilot or any other agent that supports the skills folder convention.

## 8. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 105758 (+8496 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework by HeyGen that converts HTML, CSS, JavaScript, and media into deterministic MP4 videos, with an optional Studio app and AI agent integration via Claude Code, Codex, and Cursor.

**Why now:** The repo gained 8,496 stars this week alongside the Studio app launch and agent-skill integrations that let Claude Code and Codex drive video edits directly from a coding session.

**Build with it:** Point Claude Code at your project using the published HyperFrames skill, describe a video in plain text, and get a rendered MP4 with frame-level editable HTML output.

## 9. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 101255 (+8460 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,000 stars this week as builder interest in multi-agent orchestration workflows continues to accelerate.

**Build with it:** Install the `t3` CLI via the one-liner curl script, connect an existing Claude Code or Codex login, and use the Git worktree-per-thread feature to run isolated agent tasks with diff review and one-button PR creation.

## 10. backnotprop/pstack <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/backnotprop/pstack · ★ 7617 (+1233 this week) · agent-skills, agentskills, ai-agents, antigravity, backnotprop, claude-code, claude-skills, codex, cursor, opencode, pstack, pstack-claude, skills

**What it does:** pstack is a standalone mirror of Cursor's pstack plugin that packages agent skills (plain `SKILL.md` instruction files) for use across Claude Code, Codex, OpenCode, Antigravity, and other agents via `npx skills add backnotprop/pstack`.

**Why now:** The repo gained 1,233 stars this week as multi-agent toolchains like Claude Code and Codex converge on shared workflows and developers look for portable skill sets that travel across tools.

**Build with it:** Run `npx skills add backnotprop/pstack`, select skills like `tdd` or `architect` from the interactive list, and wire them into your existing Claude Code or Codex setup to enforce structured reasoning at the prompt level.
