# Skill Tastemakers — Daily Brief — 2026-12-26

_Ranking: delta_7d · 10 repos · generated 2026-12-26T19:24:10.942Z_


## 1. stablyai/orca

https://github.com/stablyai/orca · ★ 215074 (+18681 this week) · ade, agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source desktop environment for running fleets of coding bots (Claude Code, Codex, Grok) across local or remote machines, triggered from Slack, Linear, or GitHub, with chat and terminal views sharing context.

**Why now:** A Show HN thread this week surfaced Orca as an open-source alternative to commercial orchestration tools, combining conductor-style bot management with Ghostty terminal support and pulling fresh builder attention to the project.

**Build with it:** Connect a Slack workspace to an Orca bot, point it at an existing Claude Code subscription, and let it open pull requests autonomously while you review diffs in the Orca desktop app.

## 2. Leonxlnx/taste-skill

https://github.com/Leonxlnx/taste-skill · ★ 133835 (+2524 this week) · agent-skills, ai-agents, anti-slop, claude-code, codex, cursor, design-system, frontend, landing-page, ui-design, web-design

**What it does:** Taste Skill is a set of agent skills that give coding agents art direction, reference images, and a live browser check so they produce styled, specific websites instead of generic AI-generated pages.

**Why now:** Version 2.6 just shipped with new example builds across product, event, and hospitality layouts that demonstrate the updated layout-picking and copy-writing behavior.

**Build with it:** Run `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend` inside a Claude Code or Cursor project to wire the skill into your agent's next landing-page prompt.

## 3. mksglu/context-mode

https://github.com/mksglu/context-mode · ★ 44655 (+1844 this week) · antigravity, claude, claude-code, claude-code-hooks, claude-code-plugins, claude-code-skill, codex, codex-cli, context-mode, copilot, cursor-plugin, kiro, mcp, mcp-server, mcp-tools, openclaw, opencode, pi-agent, skills, zed-extension

**What it does:** Context Mode is a free, local plugin for 11 coding agents (Claude Code, Codex, Copilot CLI, and others) that routes tool output through a local SQLite sandbox and returns only the relevant slice to the agent's context window, cutting median reply size by 99.4% on large outputs.

**Why now:** A Show HN post demonstrating 315 KB of MCP (Model Context Protocol) output compressed to 5.4 KB in Claude Code landed the project on the Hacker News front page this week.

**Build with it:** Install via `npm install -g context-mode` and wire it into your Claude Code or Codex setup through the MCP server config to shrink tool output before it hits your context window.

## 4. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 44325 (+10963 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for macOS (with Windows and Linux previews) that streams your screen and mic to any model (OpenAI, Anthropic, Gemini, OpenRouter, or local) and acts on what you say while you are still talking.

**Why now:** The repo gained nearly 11,000 stars this week, tracking closely with the launch of OpenAI Skydive, the commercial product Freefall explicitly positions itself against.

**Build with it:** Point Freefall at a local model via OpenRouter or a self-hosted endpoint, then use the MCP config surface to wire it into your own tooling and test voice-driven automation without sending data to a third-party provider.

## 5. Leonxlnx/cinetic

https://github.com/Leonxlnx/cinetic · ★ 13581 (+8540 this week) · agent-skills, claude-code, claude-skills, launch-video, motion-design, remotion

**What it does:** Cinetic Studio is an agent skill that takes a brief and produces a coded motion design film, giving you both the rendered output and the editable source code.

**Why now:** The 3.1 release just shipped with a browser-based word-timing editor (`assets/phrasing.html`) that syncs narration to animation frame-by-frame, a concrete new authoring surface that did not exist in previous versions.

**Build with it:** Install via `npx skills add Leonxlnx/cinetic --skill cinetic-studio`, give your coding agent a one-line launch brief, and get back a rendered film with the Python scene code ready to edit.

## 6. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 113163 (+7535 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 7,500 stars this week at public launch, shipping simultaneously on `brew`, `winget`, `scoop`, `yay`, and a one-line curl install.

**Build with it:** Install any supported agent (Claude Code or Codex), then wire T3 Code's Git worktree feature into your PR workflow so each agent thread commits, pushes, and opens a pull request from a dedicated branch without touching your main checkout.

## 7. janestreet/agent_skills

https://github.com/janestreet/agent_skills · ★ 21743 (+1098 this week) · —

**What it does:** A collection of `SKILL.md` files, structured instruction documents for AI agents, currently featuring a Socratic tutor that runs a diagnostic, builds a 0-5 skill map, and delivers one question at a time with spaced review.

**Why now:** The repo gained over 1,000 stars this week, reflecting rising builder interest in structured instruction formats as a way to make agent behavior more predictable.

**Build with it:** Drop the `socratic-tutor` directory into your coding agent's skills folder and prompt it with "teach me X" to activate the full tutoring loop immediately.

## 8. nextlevelbuilder/ui-ux-pro-max-skill

https://github.com/nextlevelbuilder/ui-ux-pro-max-skill · ★ 172773 (+7123 this week) · ai-skills, antigravity, claude, claude-code, codex, command-line, copilot, cursor-ai, html5, kiro, landing-page, mobile-ui, qoder, react, tailwindcss, trae, ui-design, uikit, windsurf-ai

**What it does:** UI UX Pro Max is a Python-based agent skill that injects 194 reasoning rules and 80 searchable UI styles into coding agents (Cursor, Copilot, Claude, Windsurf, and others) to produce consistent, professional UI output across React, HTML5, Tailwind, and mobile targets.

**Why now:** The repo gained over 7,000 stars this week as agentic coding tools shift from experiments to daily workflows, pushing demand for reusable style constraints that survive across prompts.

**Build with it:** Install the `ui-ux-pro-max-cli` npm package and wire the skill into your Cursor or Claude Code project config to get structured style reasoning applied automatically on every UI generation prompt.

## 9. morluto/rea

https://github.com/morluto/rea · ★ 511609 (+6937 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that lets a coding agent inspect compiled apps, games, and websites locally, returning evidence like disassembled functions, module relationships, and network requests pulled from tools such as Hopper, Ghidra, and IDA.

**Why now:** The repo added nearly 7,000 stars this week, pushing it past 511,000 total, and the surrounding tooling ecosystem is still forming, so there is room to shape how agents use reverse-engineering context before conventions harden.

**Build with it:** Run `npx rea-agents setup` in a trusted folder, connect it to your MCP-compatible agent, then point it at a compiled binary to pull disassembly evidence directly into your coding context.

## 10. 0x0funky/agent-sprite-forge <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/0x0funky/agent-sprite-forge · ★ 7922 (+1019 this week) · agent-skills, antigravity, claude-code, codex, gemini, grok, grok-build, pixel-art, sprite-generator

**What it does:** Agent Sprite Forge is a set of agent skills for Claude Code, Codex, Grok, and Antigravity that takes a single character still and generates a complete, keyed, looped, and engine-exported sprite set covering every action, plus playable browser games in HD-2D, side-scroller, and living-map formats.

**Why now:** The v1.0 release just shipped with the full pipeline from one hero image to a playable in-browser game, backed by a film demo, and the repo crossed 1,000 new stars this week.

**Build with it:** Install the Claude Code plugin, describe a character, approve the generated master still, and get a packaged Godot-ready sprite set with all animations handled by the deterministic Python toolchain.
