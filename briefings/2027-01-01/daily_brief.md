# AI Tastemakers — Daily Brief — 2027-01-01

_Ranking: delta_7d · 10 repos · generated 2027-01-01T21:39:29.271Z_


## 1. doorlessai/explainer-video

https://github.com/doorlessai/explainer-video · ★ 8548 (+2117 this week) · agent-skills, claude-code, claude-skills, code-animation, codex, codex-skill, cursor, data-visualization, explainer-video, faceless-youtube, google-antigravity, manim, mcp-server, motion-graphics, product-launch, remotion, threejs, video-generation, webgl, youtube-automation

**What it does:** Explainer Video ships 133 deterministic Three.js, WebGL, and Canvas templates that reproduce the motion-graphic styles of channels like Kurzgesagt and 3Blue1Brown, rendering crisp 1080p MP4s locally at $0 AI video cost.

**Why now:** The repo gained 2,117 stars this week alongside the release of Google Antigravity, which the project explicitly supports as a rendering agent alongside Claude Code and Codex.

**Build with it:** Point Claude Code at a STYLE.md file from the `styles/` directory, describe your topic in a single prompt, and get a finished MP4 without touching a video editor.

## 2. emilkowalski/skills

https://github.com/emilkowalski/skills · ★ 69927 (+1785 this week) · agent-skills, animation, claude-code, codex, cursor, design-engineering

**What it does:** A collection of AI agent skills for Claude Code, Cursor, and Codex that encode animation and UI design expertise as executable prompts, covering easing curves, motion properties, and component polish decisions.

**Why now:** The repo gained roughly 1,785 stars this week, coinciding with a wave of Claude Code plugin adoption and a newly documented `/plugin marketplace` install path that eliminates manual file copying.

**Build with it:** Run `/plugin marketplace add emilkowalski/skills` in Claude Code and call `/emil:improve-animations review` on a component diff to get a Block or Approve judgment grounded in animation correctness rules.

## 3. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 88717 (+11263 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a community mobile and desktop client (Android, iOS, HarmonyOS, Windows, macOS, Linux) that lets you run DeepSeek Harness and other coding agents like Claude Code, Codex, and Gemini CLI from a single Flutter-based UI, sharing API keys across agents via Model Channels.

**Why now:** The repo hit the number-one spot on Trendshift's all-language daily ranking on 2026-10-30, with 11,263 stars added this week.

**Build with it:** Connect a custom ACP agent by pointing DSH Go's Model Channels config at your own endpoint, then verify your agent receives and responds to prompts from a phone client without any separate DSH installation on the host machine.

## 4. shanraisshan/claude-code-best-practice

https://github.com/shanraisshan/claude-code-best-practice · ★ 77549 (+1685 this week) · agentic-ai, agentic-coding, agentic-engineering, agentic-workflow, ai, ai-agents, anthropic, best-practices, boris, claude, claude-ai, claude-code, claude-code-agents, claude-code-best-practices, claude-code-commands, claude-code-skills, context-engineering, pakistan, pakistani-developer, vibe-coding

**What it does:** A structured reference repo that codifies Claude Code patterns across subagents, commands, skills, hooks, and orchestration workflows, with working implementations alongside each best-practice doc.

**Why now:** The repo hit GitHub Trending number one this week with 77,549 total stars and 1,685 added in the past seven days, reflecting a measurable surge in developers adopting Claude Code for agentic workflows.

**Build with it:** Drop a `.claude/agents/<name>.md` file from the subagents implementation guide into your own project to wire up a purpose-built subagent without touching your main CLAUDE.md.

## 5. BitterSecurity/Decepticon

https://github.com/BitterSecurity/Decepticon · ★ 34061 (+10156 this week) · agent, ai, ai-penetration-testing, aof, autonomous-exploit-testing, cybersecurity, generative-ai, hacking, langchain, langgraph, llm, pentest, pentesting

**What it does:** Decepticon is a Python-based autonomous red team agent that uses LangGraph and LLM reasoning to find and exploit web vulnerabilities without manual guidance.

**Why now:** The repo gained over 10,000 stars this week, making it worth evaluating before the ecosystem of integrations settles around it.

**Build with it:** Point Decepticon at a staging environment and use its published XBOW benchmark results as a baseline to measure how well it covers your specific web attack classes.

## 6. 0x0funky/agent-sprite-forge

https://github.com/0x0funky/agent-sprite-forge · ★ 16650 (+9306 this week) · 2d-game, agent-skills, antigravity, claude-code, claude-skills, codex, game-assets, game-development, gamedev, gemini, godot, grok, grok-build, pixel-art, sprite-animation, sprite-generator, spritesheet, tilemap, unity

**What it does:** Agent Sprite Forge is a set of agent skills for Claude Code, Codex, Grok, and Antigravity that turns natural-language prompts into 2D game assets, including pixel-art characters, spritesheets, tilemaps, and playable browser games, with export to Godot, Unity, and Tiled.

**Why now:** The repo hit number one on GitHub Trending this week, gaining over 9,000 stars in seven days, with a full demo film showing the complete pipeline from prompt to playable game.

**Build with it:** Run `npx skills add 0x0funky/agent-sprite-forge -g --skill "*" -a claude-code codex`, open a Claude Code session, and prompt for a character with named moves to get an exportable spritesheet without an API key.

## 7. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 61772 (+9125 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, offensive-security, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, typescript

**What it does:** ARTEX is a self-hosted, multi-agent penetration testing platform written in Go that runs real offensive tools inside ephemeral Docker or Kubernetes sandboxes, binds every finding to captured HTTP traffic, and exports replayable proof bundles with deterministic verdicts requiring no LLM.

**Why now:** The repo gained over 9,000 stars this week, and the security community's attention makes this a useful moment to evaluate it against active bug-bounty targets.

**Build with it:** Point ARTEX at a staging app, enable the browser extension to sync authenticated sessions into the in-memory vault, and use `AuthMatrix` to replay requests across multiple identities to surface access-control gaps automatically.

## 8. kajisho5/ffmpeg-skill

https://github.com/kajisho5/ffmpeg-skill · ★ 20077 (+1353 this week) · agent-skills, ai-agents, audio-processing, captions, claude-code, codex, coding-agent, cursor, ffmpeg, gemini-cli-extension, loudness-normalization, mcp, mcp-server, model-context-protocol, python, subtitles, transcoding, video, video-editing, whisper

**What it does:** ffmpeg-skill is a local, no-API-key video editing layer for AI agents (Claude Code, Cursor, Codex) that accepts natural-language instructions, executes them in a single FFmpeg encode, and verifies the output file.

**Why now:** The repo gained over 1,300 stars this week and hit repository of the day on Trendshift.

**Build with it:** Run `npx ffmpeg-skill setup` to drop the skill into your agent environment, then add Whisper small via `npx ffmpeg-skill setup speech` to unlock caption generation and filler-word removal in the same workflow.

## 9. unslothai/unsloth

https://github.com/unslothai/unsloth · ★ 86541 (+1336 this week) · agent, ai, chatgpt, deepseek, fine-tuning, gemma, image-generation, llama, llm, llms, openai, python, qwen, reinforcement-learning, self-hosted, stable-diffusion, text-to-speech, tts, ui, unsloth

**What it does:** Unsloth is a desktop app and Python library for running and fine-tuning LLMs, diffusion, audio, and video models locally across NVIDIA, AMD, Intel, and Apple Silicon hardware using formats including GGUF, MLX, NVFP4, and FP8.

**Why now:** The repo gained 1,336 stars this week, coinciding with expanded model support for Qwen4 and DeepSeek-V4.1 with custom MoE offloading kernels that reach 400 tok/s on an RTX 5090.

**Build with it:** Install via `brew install --cask unsloth` or the one-line curl script, then fine-tune a Qwen4 or Gemma 4 model locally using the built-in training UI without writing any orchestration code.

## 10. morluto/rea

https://github.com/morluto/rea · ★ 519353 (+8621 this week) · agent-skills, ai, android, blood, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit (MCP is the Model Context Protocol, a standard for giving AI agents access to external tools) that lets a coding agent inspect compiled binaries, native apps, and websites locally, returning disassembled functions, module relationships, and network traces as structured evidence.

**Why now:** The repo is trending at over 8,600 new stars this week, reflecting growing builder interest in agent-driven reverse engineering workflows.

**Build with it:** Run `npx rea-agents setup`, point it at your agent config, and use the MCP interface to ask your agent to explain a specific binary feature before reimplementing it in your own codebase.
