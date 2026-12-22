# AI Tastemakers — Daily Brief — 2026-12-22

_Ranking: delta_7d · 10 repos · generated 2026-12-22T20:46:29.089Z_


## 1. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 40058 (+28787 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for macOS (with Windows and Linux in preview) that streams your screen and microphone to any model backend, including OpenAI, Anthropic, Gemini, OpenRouter, or a local model, and starts acting on spoken commands while you are still talking.

**Why now:** The project picked up nearly 29,000 stars this week alongside its v0.3.0 release on 17 Dec 2026, which added the Windows and Linux preview builds.

**Build with it:** Clone the repo, run `make app` to build the Python backend and Freefall.app in one step, then swap in a local model endpoint to test voice-driven desktop automation without sending data to a third-party API.

## 2. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 70290 (+14602 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a Flutter-built community client for DeepSeek Harness and other coding agents, including Claude Code, Codex, and Gemini CLI, running on Android, iOS, HarmonyOS, Windows, macOS, and Linux, with a shared Model Channels layer for managing API keys across providers.

**Why now:** The repo hit the top spot on Trendshift's all-language daily ranking on 2026-10-30, adding 14,602 stars this week.

**Build with it:** Register a custom ACP agent endpoint under Model Channels to surface your own coding agent inside the DSH Go UI without forking the client.

## 3. mvanhorn/last30days-skill

https://github.com/mvanhorn/last30days-skill · ★ 86759 (+14139 this week) · agent-skills, ai-agents, artificial-intelligence, automation, claude-code, claude-code-plugin, claude-code-skills, claude-skills, codex, cursor, instagram, llms, mcp-server, openclaw, osint, python3, reddit, tiktok, twitter, youtube

**What it does:** An agent skill, a reusable capability module for tools like Claude Code and Cursor, that queries Reddit, X, YouTube, TikTok, HN, Polymarket, and a dozen other sources in parallel, scores results by real engagement signals, and returns a synthesized brief on any person or topic.

**Why now:** The repo hit GitHub Trending number one this week, gaining over 14,000 stars in seven days as agent-skill ecosystems mature into a real install base.

**Build with it:** Install via `npx skills add mvanhorn/last30days-skill -g` and wire `/last30days` as a pre-meeting research step inside any Cursor or Codex workflow that already has Reddit and HN API keys configured.

## 4. gamedev-skills/awesome-gamedev-agent-skills

https://github.com/gamedev-skills/awesome-gamedev-agent-skills · ★ 17347 (+1949 this week) · agent-skills, awesome-list, bevy, claude-code, codex, cursor, game-dev, game-development, gamedev, gemini-cli, github-copilot, godot, godot-engine, kiro, phaser, roblox, threejs, unity, unity3d, unreal

**What it does:** A collection of 82 engine-specific agent skills covering Godot, Unity, Unreal, Bevy, Phaser, three.js, Roblox, and five other engines, with a router skill that picks the right one automatically and a Game Loop workflow that takes a rough idea to a playable, playtested game.

**Why now:** Version 3.0 shipped recently, introducing the Game Loop feature and pushing the repo to nearly 17,500 stars, with close to 2,000 added this week.

**Build with it:** Run `npx skills add gamedev-skills/awesome-gamedev-agent-skills -y` in your project folder, then add the router instruction line to `AGENTS.md` (or `CLAUDE.md` or `GEMINI.md`) so your agent loads the correct skill on every game-dev task automatically.

## 5. addyosmani/agent-skills

https://github.com/addyosmani/agent-skills · ★ 126268 (+1425 this week) · agent-skills, antigravity, claude-code, codex, cursor, skills

**What it does:** A set of 26 slash-command skills, including spec, plan, build, test, review, and ship, that encode senior-engineer workflows into AI coding agents like Claude Code, Cursor, and Codex.

**Why now:** The repo gained 1,425 stars this week on Trendshift as agent-native coding tools reach daily-driver status for more teams.

**Build with it:** Run `npx skills add addyosmani/agent-skills` to install all 26 skills, then use `/build auto` to let the agent generate a plan and implement every task in a single approved pass.

## 6. AtomicBot-ai/Atomic-Chat <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/AtomicBot-ai/Atomic-Chat · ★ 4268 (+1320 this week) · ai-chat, ai-tools, apple-silicon, chatgpt, deepseek, desktop-app, gemma, gguf, gpt-oss, llamacpp, llm, llm-inference, local-ai, local-first, local-llm, mcp, mlx, open-source, qwen, self-hosted

**What it does:** Atomic Chat is a Tauri-based desktop and mobile app that runs open-weight LLMs locally via llama.cpp and MLX, with a built-in inference engine for agents and MCP (Model Context Protocol) support for wiring custom tools.

**Why now:** The repo gained 1,320 stars this week, tracking sustained builder interest in fully offline LLM tooling across macOS, Windows, Linux, iOS, and Android.

**Build with it:** Download the app, point it at a local GGUF model from Hugging Face, and use the MCP integration surface to wire a custom agent tool against a fully offline inference backend.

## 7. wrong-nebula/sculta

https://github.com/wrong-nebula/sculta · ★ 36001 (+8636 this week) · 3d, 3mf, ai-agents, cad, gltf, mcp, rust, step

**What it does:** Sculta is a headless 3D polyhedral modeling engine written in pure Rust, targeting AI agents that need to generate and export 3D models programmatically. It offers a declarative pipe language, manifold CSG boolean operations, and a zero-GPU renderer packed into a roughly 1.7 MB native binary.

**Why now:** The repo gained over 8,600 stars this week, a sharp jump tied to growing demand for lightweight, agent-compatible 3D tooling that skips the 953 MB Blender dependency.

**Build with it:** Point an MCP client at Sculta's built-in MCP server and use the four-tool `eval+out[]` schema to let an LLM agent generate, validate, and export GLB models in a single turn without spawning Blender.

## 8. erkamyaman/rust-anything

https://github.com/erkamyaman/rust-anything · ★ 18046 (+1205 this week) · agent-skills, claude-code, cli, code-migration, codex, ffi, golang, java, javascript, mcp, migration, napi, performance, porting, pyo3, python, rea, rewrite, rust, typescript

**What it does:** Rust Anything records real runs of an existing program, replays the same inputs against a Rust port, and shows exactly where the two diverge, supporting TypeScript, Python, Go, Java, and nine other languages.

**Why now:** The repo gained over 1,200 stars this week, reflecting a noticeable spike in interest around incremental Rust migration tooling.

**Build with it:** Run `rust-anything worth-it . -- python3 bench.py` against an existing Python project to get a concrete speedup ceiling and token-cost estimate before committing any porting work to a coding agent.

## 9. BitterSecurity/Decepticon

https://github.com/BitterSecurity/Decepticon · ★ 22547 (+7898 this week) · agent, ai, ai-penetration-testing, aof, autonomous-exploit-testing, cybersecurity, generative-ai, hacking, langchain, langgraph, llm, pentest, pentesting

**What it does:** Decepticon is an autonomous red-team agent that orchestrates real penetration-testing workflows using LangGraph and LLMs, executing multi-step exploit chains from a terminal CLI and Docker Compose stack rather than just generating scan reports.

**Why now:** The repo gained nearly 8,000 stars this week, making it worth evaluating before the ecosystem fragments into forks.

**Build with it:** Point the Docker Compose stack at a lab target and use the CLI's autonomous mode to validate whether your detection pipeline catches LLM-driven recon and lateral movement before a human attacker does.

## 10. morluto/rea

https://github.com/morluto/rea · ★ 507778 (+7723 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-based toolkit that lets a coding agent inspect compiled apps, games, and websites locally, returning disassembled functions, module relationships, and captured network requests through reverse-engineering tools like Hopper, Ghidra, and IDA.

**Why now:** The repo is picking up roughly 7,700 stars this week, a sharp spike worth catching early.

**Build with it:** Run `npx rea-agents setup`, point it at your agent config, and wire REA as an MCP server so your agent can call reverse-engineering tools directly on a binary target.
