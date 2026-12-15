# AI Tastemakers — Daily Brief — 2026-12-15

_Ranking: delta_7d · 10 repos · generated 2026-12-15T11:57:05.173Z_


## 1. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 55688 (+15181 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a Flutter-based mobile client for DeepSeek Harness, an AI coding agent platform, that runs on Android, iOS, and HarmonyOS and includes an overlay pet widget that stays visible outside the app.

**Why now:** The repo hit number one on Trendshift's all-language daily chart on 2026-10-30, picking up 15,000+ new stars this week.

**Build with it:** Install the Android APK from GitHub Releases, connect it to your existing DSH setup via the remote-control workflow, and test agent task delegation from your phone as a lightweight alternative to a desktop terminal.

## 2. wrong-nebula/sculta

https://github.com/wrong-nebula/sculta · ★ 27365 (+14178 this week) · 3d, 3mf, ai-agents, cad, gltf, mcp, rust, step

**What it does:** Sculta is a pure-Rust headless 3D polyhedral modeling engine built as a drop-in replacement for headless Blender in AI agent pipelines, offering a declarative pipe language, CSG booleans, and a zero-GPU renderer in a roughly 1.7 MB binary.

**Why now:** The repo gained over 14,000 stars this week, a sharp signal of builder interest in lightweight, agent-compatible 3D tooling.

**Build with it:** Point an MCP client at Sculta's built-in MCP server and use the four-tool `eval+out[]` schema to let an LLM agent generate, boolean, and export `.glb` meshes in a single turn.

## 3. kajisho5/ffmpeg-skill

https://github.com/kajisho5/ffmpeg-skill · ★ 16867 (+1795 this week) · agent-skills, ai-agents, audio-processing, captions, claude-code, codex, coding-agent, cursor, ffmpeg, gemini-cli-extension, loudness-normalization, mcp, mcp-server, model-context-protocol, python, subtitles, transcoding, video, video-editing, whisper

**What it does:** ffmpeg-skill is a local MCP server that gives coding agents like Claude Code, Cursor, and Codex 41 FFmpeg-backed tools for cutting, captioning, reframing, loudness normalization, and platform exports, with no cloud dependency or API keys required.

**Why now:** The repo hit GitHub Trending this week with nearly 1,800 new stars, as builders increasingly experiment with agent-driven video workflows.

**Build with it:** Point your MCP client at the server via `npx ffmpeg-skill setup`, then prompt your agent to cut a clip and verify output loudness using the built-in measurement tools.

## 4. clipy-recorder/clipy <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/clipy-recorder/clipy · ★ 3933 (+1789 this week) · agent-readable, ai-agents, ai-screen-recorder, arec, claude-code, claude-code-plugin, codex, cursor, local-first, macos, mcp-server, privacy, rust, screen-recorder, screen-recording, tauri, transcription, typescript, video-to-markdown, windows

**What it does:** Clipy is an open-source, AI-native screen recorder that makes video content readable by AI agents, delivering transcripts, key moments, and screenshots from local videos or live screen captures to agents like Claude Code, Codex, and Cursor.

**Why now:** The repo gained nearly 1,800 stars this week alongside its Claude Code plugin landing in the marketplace with a two-command install path that requires no account or login.

**Build with it:** Add the plugin to Claude Code with `/plugin marketplace add clipy-recorder/clipy` and `/plugin install watch@clipy`, then point it at a local video file to validate the transcript-to-agent pipeline on your own content.

## 5. datawhalechina/happy-llm <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/datawhalechina/happy-llm · ★ 35323 (+1786 this week) · agent, llm, rag

**What it does:** Happy-LLM is a Chinese-language open curriculum covering LLM fundamentals from NLP basics and Transformer architecture through hands-on implementation of a LLaMA2 model, including pretraining, SFT, and LoRA/QLoRA fine-tuning.

**Why now:** The repo gained 1,786 stars this week, making it a timely reference for builders ramping up on LLM internals.

**Build with it:** Follow Chapter 5 to implement and pretrain a small LLaMA2 model locally using the provided Jupyter notebooks, then layer on the Chapter 6 LoRA fine-tuning workflow.

## 6. obsidianmd/obsidian-skills

https://github.com/obsidianmd/obsidian-skills · ★ 58891 (+1646 this week) · agents, agentskills, bases, chatgpt, claude, claude-code, claude-skills, cli, codex, defuddle, grok-bot, hermes, jsoncanvas, knap, markdown, md, obsidian, openclaw, opencode, skills

**What it does:** obsidian-skills is an Agent Skills-compatible plugin that lets agents like Claude Code, ChatGPT, and Cursor read, write, and search an Obsidian vault, including Markdown, Bases, and JSON Canvas files.

**Why now:** The repo gained over 1,600 stars this week, reflecting a spike in builder interest around agent-native knowledge-base workflows.

**Build with it:** Run `claude plugin marketplace add obsidianmd/obsidian-skills` to give a Claude Code session direct read-write access to a local Obsidian vault as a live project knowledge base.

## 7. AlexsJones/llmfit

https://github.com/AlexsJones/llmfit · ★ 41027 (+1362 this week) · gguf, llm, localai, mlx, skill, unsloth

**What it does:** `llmfit` is a hardware-to-model matching tool that inspects your CPU, RAM, GPU, and VRAM and recommends which open-source LLMs your setup can actually run, mapping model families across quantization formats like GGUF, AWQ, and GPTQ to projected memory use and tokens-per-second estimates.

**Why now:** The repo gained over 1,300 stars this week, likely tied to its newly shipped cluster mode and benchmark-sharing workflow.

**Build with it:** Point `llmfit cluster init --kubernetes` at an existing cluster, then run `llmfit cluster place -w <model> -w <model>` to validate GPU fit before committing to a vLLM deployment.

## 8. ahujasid/mcp-for-blender

https://github.com/ahujasid/mcp-for-blender · ★ 39148 (+1324 this week) · 3d-modeling, ai, blender, blender-addon, blender-mcp, claude, generative-ai, llm, mcp, model-context-protocol, python

**What it does:** mcp-for-blender is a community Blender addon that connects Blender to any LLM via the Model Context Protocol, enabling prompt-driven 3D modeling, scene creation, and object manipulation directly inside Blender.

**Why now:** The repo gained over 1,300 stars this week and recently completed a package rename from `blender-mcp` to `mcp-for-blender`, with a one-command installer that now auto-detects Claude Desktop, Cursor, VS Code, Codex, and several other MCP clients.

**Build with it:** Run `uvx mcp-for-blender setup`, pick your MCP client, and start issuing natural-language prompts inside Blender to generate and modify 3D scenes directly from your AI app.

## 9. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 105749 (+8488 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework by HeyGen that renders HTML, CSS, JavaScript, and media into deterministic MP4 videos, paired with a hosted Studio app and CLI for agent-driven video creation and editing.

**Why now:** The repo gained 8,488 stars this week alongside the launch of HyperFrames Studio, a downloadable app for Mac, Windows, and Linux that exposes the same rendering core to non-code workflows.

**Build with it:** Wire HyperFrames into Claude Code or Codex as an agent skill to let an LLM generate and iterate on HTML templates that render directly to MP4.

## 10. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 101253 (+8458 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,000 stars this week, reflecting sharp builder interest in multi-agent orchestration workflows.

**Build with it:** Install the `t3` CLI via the one-liner curl script, connect an existing Claude Code or Codex session, and use the worktree-per-thread Git integration to review diffs and open pull requests without leaving the interface.
