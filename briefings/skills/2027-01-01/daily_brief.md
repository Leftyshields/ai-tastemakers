# Skill Tastemakers — Daily Brief — 2027-01-01

_Ranking: delta_7d · 10 repos · generated 2027-01-01T21:41:41.377Z_


## 1. affaan-m/ECC

https://github.com/affaan-m/ECC · ★ 333111 (+4339 this week) · ai-agents, anthropic, claude, claude-code, developer-tools, llm, mcp, productivity

**What it does:** ECC (agent harness configuration system) bolts skills, memory, security, and research-first workflows onto AI coding agents including Claude Code, Codex, Opencode, and Cursor, giving them more consistent behavior without replacing the underlying tool.

**Why now:** The v2.2.3 release this week focused on naming and release reliability, making this a stable point to adopt rather than a moving target.

**Build with it:** Drop the `ecc-universal` npm package into an existing Claude Code project to apply ECC's instinct and memory layers without changing your underlying toolchain.

## 2. DeadInternetStudios/100x-engineer-skill

https://github.com/DeadInternetStudios/100x-engineer-skill · ★ 13430 (+3538 this week) · agent-skill, agent-tools, agentic-engineering, ai-agent-skills, ai-code-review, ai-skills, claude-code-plugins, codex-skill, cursor-ai, devin, dsh-plugin, formal-methods, formal-verification, model-checking, mutation-testing, property-based-testing, qwen-code, skill-library, software-testing, verification

**What it does:** 100x is a CLI and agent skill that runs verification checks after your AI agent (Claude Code, Codex, and 70+ others) claims a fix is done, then shows you a diff-style receipt of what actually changed.

**Why now:** The project hit v0.2.1 this week and is trending sharply, with a first benchmark dropping imminently that will give concrete data on agent completion rates.

**Build with it:** Run `100x install --also claude` to wire it into Claude Code, then let it catch the gap between what the agent says it fixed and what the code actually shows.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 229756 (+16562 this week) · ade, agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that lets you run a fleet of bots powered by your own Claude Code, Codex, or Grok subscriptions across desktop, mobile, and remote runtimes, with orchestration, Slack/Linear/GitHub triggers, and git worktree-based parallel workspaces.

**Why now:** The project surfaced on Hacker News this week as an open-source "Conductor plus Ghostty" combo, drawing early builder attention to its terminal and orchestration layer.

**Build with it:** Connect a Slack workspace to an Orca bot, point it at your existing Claude Code subscription, and let it handle a bug-fix task end-to-end, reviewing the resulting diff inside Orca's chat UI.

## 4. doorlessai/explainer-video

https://github.com/doorlessai/explainer-video · ★ 8548 (+2117 this week) · agent-skills, claude-code, claude-skills, code-animation, codex, codex-skill, cursor, data-visualization, explainer-video, faceless-youtube, google-antigravity, manim, mcp-server, motion-graphics, product-launch, remotion, threejs, video-generation, webgl, youtube-automation

**What it does:** Explainer Video provides 133 deterministic Three.js, WebGL, and Canvas templates that recreate the visual styles of channels like Kurzgesagt, 3Blue1Brown, and Vox, rendering crisp 1080p MP4s with voice, captions, and sound at zero AI video cost.

**Why now:** The repo gained over 2,000 stars this week alongside growing frustration with AI video models that hallucinate text and charts, making code-rendered video a practical alternative for accuracy-sensitive content.

**Build with it:** Point Claude Code at a template's `STYLE.md` file with a single prompt describing your topic to generate a finished, on-brand explainer video locally.

## 5. odysseus-dev/odysseus

https://github.com/odysseus-dev/odysseus · ★ 98462 (+1898 this week) · —

**What it does:** Odysseus is a self-hosted AI workspace that runs local models via Docker and bundles a browser agent, document editor, email assistant, private SearXNG search, and Ajax (its own 9B model) into a single interface.

**Why now:** The repo gained nearly 1,900 stars this week, a signal of growing demand for fully local, privacy-preserving alternatives to cloud AI tools.

**Build with it:** Clone the repo, drop in your `.env`, run `docker compose up -d --build`, and wire Ajax through the Cookbook UI to get a fully local agent with browser control at `localhost:7011`.

## 6. emilkowalski/skills

https://github.com/emilkowalski/skills · ★ 69928 (+1785 this week) · agent-skills, animation, claude-code, codex, cursor, design-engineering

**What it does:** A set of Claude Code plugin skills, installable via `npx skills@latest add emilkowalski/skills`, that guide AI agents toward correct animation curves, durations, easing, and UI detail choices when building or reviewing components.

**Why now:** The repo gained roughly 1,785 stars this week, reflecting a sharp surge in attention from builders experimenting with agent-driven UI work in Claude Code and Cursor.

**Build with it:** Install the plugin in Claude Code with `/plugin marketplace add emilkowalski/skills`, then invoke `/emil:improve-animations review` on a PR diff to get a Block or Approve judgment on your motion code.

## 7. shanraisshan/claude-code-best-practice

https://github.com/shanraisshan/claude-code-best-practice · ★ 77549 (+1686 this week) · agentic-ai, agentic-coding, agentic-engineering, agentic-workflow, ai, ai-agents, anthropic, best-practices, boris, claude, claude-ai, claude-code, claude-code-agents, claude-code-best-practices, claude-code-commands, claude-code-skills, context-engineering, pakistan, pakistani-developer, vibe-coding

**What it does:** A structured reference repo for Claude Code covering subagents, commands, skills, hooks, and orchestration workflows, with best-practice guides and working implementations for each concept.

**Why now:** The repo hit GitHub Trending number one this week, surfacing alongside active community interest in context engineering and agentic coding patterns built on Claude Code.

**Build with it:** Drop a `.claude/agents/<name>.md` file into your project following the subagents best-practice guide to delegate scoped tasks to specialized agents inside Claude Code.

## 8. DeadInternetStudios/wet-pixels <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/DeadInternetStudios/wet-pixels · ★ 5151 (+1420 this week) · 2d-graphics, agent-skills, ai-agents, aseprite, claude-code, codex, dynamic-lighting, game-art, game-development, gamedev, godot, godot4, normal-mapping, pillow, pixel-art, python, sprite-animation, sprite-sheet, sprites, weather-effects

**What it does:** Wet Pixels is a Python toolkit and AI agent skill that fixes common pixel art problems (sliding feet, flat lighting, jittery animation) and adds real-time 3D lighting and weather to Godot scenes using normal mapping.

**Why now:** The repo gained 1,420 stars this week alongside the release of version 0.3.0 alpha.1 and a demo video showing dynamic lamp shadows and puddle reflections in a fully animated scene.

**Build with it:** Point Claude Code or Codex at the repo, install the skill with one prompt, then run `/pixel Show the ghost at 3x` to validate the drawing and sprite-sheet export pipeline against your own project.

## 9. 0x0funky/agent-sprite-forge

https://github.com/0x0funky/agent-sprite-forge · ★ 16651 (+9305 this week) · 2d-game, agent-skills, antigravity, claude-code, claude-skills, codex, game-assets, game-development, gamedev, gemini, godot, grok, grok-build, pixel-art, sprite-animation, sprite-generator, spritesheet, tilemap, unity

**What it does:** Agent Sprite Forge installs as agent skills for Claude Code, Codex, Grok, and Antigravity, turning plain text prompts into pixel art characters, spritesheets, tilemaps, effects, and browser-playable games with no API key required.

**Why now:** The repo hit number one on GitHub Trending this week, gaining over 9,000 stars in seven days, driven by a demo film showing Claude directing and Codex painting a full two-boss game called HUNDRED BONES.

**Build with it:** Run `npx skills add 0x0funky/agent-sprite-forge -g --skill "*" -a claude-code codex`, open a Claude Code session, and prompt for a character with animation frames to get a ready-to-export spritesheet for Godot or Unity.

## 10. kajisho5/ffmpeg-skill

https://github.com/kajisho5/ffmpeg-skill · ★ 20077 (+1353 this week) · agent-skills, ai-agents, audio-processing, captions, claude-code, codex, coding-agent, cursor, ffmpeg, gemini-cli-extension, loudness-normalization, mcp, mcp-server, model-context-protocol, python, subtitles, transcoding, video, video-editing, whisper

**What it does:** ffmpeg-skill is a Node.js package that exposes video editing (trimming, captions, loudness normalization, vertical reformat, pause removal) to AI agents like Claude Code, Cursor, and Codex via a local FFmpeg call and an MCP server interface, with no cloud or API keys required.

**Why now:** The repo gained 1,353 stars this week and hit GitHub Trending, coinciding with the 5.6 release that added multi-speaker interview cutting using screen-position-based turn lists.

**Build with it:** Run `npx ffmpeg-skill setup` to drop the skill file into your agent's skill folder, then prompt Claude Code or Cursor to edit a local video in plain language, using `FFMPEG_SKILL_ROOTS` in the MCP config to scope which directories the tool can read and write.
