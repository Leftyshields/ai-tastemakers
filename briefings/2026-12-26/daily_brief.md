# AI Tastemakers — Daily Brief — 2026-12-26

_Ranking: delta_7d · 10 repos · generated 2026-12-26T19:22:09.186Z_


## 1. ruvnet/RuView

https://github.com/ruvnet/RuView · ★ 110505 (+2718 this week) · claude, claude-code, esp32, firmware, home-assistant, home-automation, iot, mcp, monitoring, networking, pose-estimation, react, rf, self-learning, spatial-intelligence, typescript, webassembly, wifi, wifi-security

**What it does:** RuView turns commodity WiFi hardware into a camera-free sensor system: ESP32 nodes collect channel-state information (the signal distortions caused by moving bodies), and a Rust/WebAssembly pipeline converts that data into real-time presence detection, breathing rate, heart rate, and pose estimation with no cameras or wearables involved.

**Why now:** The repo picked up over 2,700 stars this week, a sharp spike that tracks the broader builder push toward privacy-conscious home automation where camera-based sensing is a nonstarter.

**Build with it:** Flash the ESP32 firmware, start the pipeline with the `--mqtt` flag, and RuView auto-discovers in Home Assistant as 21 entities per node, covering raw CSI signals and inferred states like `someone-sleeping` and `fall-risk-elevated`.

## 2. Graphify-Labs/graphify

https://github.com/Graphify-Labs/graphify · ★ 165210 (+2470 this week) · ai-agents, antigravity, ast, claude-code, code-analysis, code-search, codex, cursor, developer-tools, gemini, graphify, graphrag, knowledge-graph, leiden, llm, mcp, openclaw, rag, skills, tree-sitter

**What it does:** Graphify parses a codebase along with its docs, SQL schemas, configs, and PDFs into a queryable knowledge graph using deterministic AST parsing via tree-sitter, a tool that reads code structure directly rather than guessing from text, with every graph edge explained and no vector store required.

**Why now:** The repo gained 2,470 stars this week, holds the number-two spot on the ROSS Index Q3 2026, and is seeing active adoption inside Claude Code, Cursor, Codex, and Gemini CLI workflows.

**Build with it:** Install the `graphifyy` PyPI package and register it as a `/graphify` skill in Claude Code to get structured, graph-backed code-search answers inside your existing AI coding session.

## 3. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 79795 (+14438 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a single Flutter-based UI for Android, iOS, HarmonyOS, Windows, macOS, and Linux that runs DeepSeek Harness and other coding agents, including Claude Code, Codex, and Gemini CLI, with shared API keys managed through Model Channels and SSH access to remote machines.

**Why now:** The repo gained 14,438 stars this week and hit the number-one spot on Trendshift's all-language daily ranking on 2026-10-30.

**Build with it:** Register a custom ACP agent endpoint under Model Channels to surface your own coding tool inside the shared UI without building a separate front end.

## 4. mksglu/context-mode

https://github.com/mksglu/context-mode · ★ 44655 (+1846 this week) · antigravity, claude, claude-code, claude-code-hooks, claude-code-plugins, claude-code-skill, codex, codex-cli, context-mode, copilot, cursor-plugin, kiro, mcp, mcp-server, mcp-tools, openclaw, opencode, pi-agent, skills, zed-extension

**What it does:** Context Mode is a free, local MCP plugin for 11 coding agents, including Claude Code, Codex, and Copilot CLI, that routes tool output through a local SQLite sandbox and returns compressed summaries to the agent's context window instead of raw bytes, with a reported median reduction of 99.4% on large outputs.

**Why now:** The repo gained 1,846 stars this week and landed on both GitHub Trending and the Hacker News front page, tracking a live pain point: agentic tool calls bloating context windows with file reads and shell output.

**Build with it:** Run `npm install context-mode`, point your agent at the MCP server config in `install.md`, and measure context size reduction on your existing file-read and shell-command tools without changing any agent code.

## 5. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 44324 (+10970 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for Mac, Windows, and Linux that streams your screen and microphone to any model, including OpenAI, Anthropic, Gemini, OpenRouter, or a local model, and begins acting on a spoken request before you finish talking.

**Why now:** The repo picked up nearly 11,000 stars this week, timed directly to OpenAI's Skydive launch, positioning Freefall as the open-source alternative to that product.

**Build with it:** Point Freefall at a local model via OpenRouter or Ollama using the model-picker in setup, then script a repeatable voice-triggered workflow to benchmark latency and accuracy against your own data.

## 6. OpenMontageInc/OpenMontage

https://github.com/OpenMontageInc/OpenMontage · ★ 91199 (+1489 this week) · agent, agentic-ai, ai, claude, copilot, cursor, elevenlabs, ffmpeg, flux, image-generation, open-source, openai, python, remotion, stable-diffusion, text-to-speech, text-to-video, video-generation, video-production

**What it does:** OpenMontage is an open-source agentic video production system that takes a plain-language prompt and handles scripting, asset generation, voiceovers, editing, and final rendering through an AI agent pipeline built in Python with FFmpeg and Remotion.

**Why now:** The repo hit number one on GitHub Trending this week and pulled in nearly 1,500 stars in seven days.

**Build with it:** Point your Cursor or Claude coding session at the self-hosted quick-start, write a prompt describing a short brand promo, and let the agent pipeline output a finished video to validate the end-to-end rendering flow.

## 7. NVlabs/nanolize <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/NVlabs/nanolize · ★ 3552 (+1485 this week) · ai-agents, claude-code, code2video, codex, coding-agents, harness-engineering, llm, mcp, token-efficiency

**What it does:** Nanolize is a Python framework from NVIDIA Labs that lets coding agents operate on minimal, token-efficient slices of a repository rather than the full codebase, and includes a Code2Video harness that converts a written brief such as `apollo_11.md` into a rendered film at `apollo_11.mp4` using agents coordinated through Blender and MCP.

**Why now:** The repo gained 1,485 stars this week, coinciding with rising builder interest in harness-engineering patterns for Claude Code and Codex workflows.

**Build with it:** Point the `nano-skill` entry point at an existing repository to strip it to a nano-slice, then run a Code2Video brief to validate the full agent-to-render pipeline end to end.

## 8. mlflow/mlflow <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/mlflow/mlflow · ★ 30511 (+1214 this week) · agentops, agents, ai, ai-governance, apache-spark, evaluation, langchain, llm-evaluation, llm-observability, llmops, machine-learning, mlflow, mlops, model-management, observability, open-source, openai, prompt-engineering, self-hosted, tracing

**What it does:** MLflow is an open-source platform for debugging, evaluating, monitoring, and optimizing AI agents and LLM applications, with built-in tracing, prompt management, and an AI gateway for cost and access control.

**Why now:** The repo gained over 1,200 stars this week, coinciding with a new setup wizard that lets coding agents like Claude Code or Codex auto-instrument tracing directly from a project repo.

**Build with it:** Point `mlflow.set_tracking_uri` at a local MLflow server, call `mlflow.openai.autolog()`, and get traces and metrics for every OpenAI call surfaced immediately in the MLflow UI.

## 9. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 113162 (+7534 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 7,500 stars this week, a sharp spike that tracks growing builder interest in running and coordinating multiple coding agents from one place.

**Build with it:** Install the `t3` CLI via the one-liner, connect an existing Claude Code or Codex session, and use the worktree-per-thread Git integration to review diffs and open pull requests without leaving the interface.

## 10. arjun988/blender-skills <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/arjun988/blender-skills · ★ 9760 (+1098 this week) · 3d-models, agent, agent-skills, blender, blender-addon, blender-mcp, claude-code, claude-skills, cursor-ai, game-development, mcp

**What it does:** Blender Skills is a pack of 95 specialist skill files for AI coding tools including Cursor, Claude Code, Kiro, and Codex that routes Blender production tasks, from hard-surface modeling to engine export, through a Blender MCP connection rather than generating tutorial text.

**Why now:** The repo gained over 1,000 stars this week as Blender MCP matures and AI coding agents add structured skill and tool support across multiple platforms.

**Build with it:** Clone the repo, copy the `.claude/skills/` folder into your project's `.cursor/skills/` directory, and prompt Cursor with a game-asset brief to trigger the `blender-director` routing chain directly.
