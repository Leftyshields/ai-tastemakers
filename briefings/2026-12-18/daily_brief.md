# AI Tastemakers — Daily Brief — 2026-12-18

_Ranking: delta_7d · 10 repos · generated 2026-12-18T19:39:34.444Z_


## 1. yihui-dev/awesome-opus5-5-videos

https://github.com/yihui-dev/awesome-opus5-5-videos · ★ 17964 (+3066 this week) · ai-video, awesome, awesome-list, claude, claude-opus, creative-coding, motion-graphics, prompts, threejs

**What it does:** A curated collection of 703 prompts used to generate viral Claude Opus 5.5 animation videos, each producing runnable HTML, Canvas, SVG, or Three.js code, with 418 entries linked to live remakes on Skillry.

**Why now:** On 2026-10-12 the repo added 285 prompts plus 10 new explainer videos and 3 new 3D scene videos, the largest single batch update since launch.

**Build with it:** Grab any prompt from the `prompts/` directory, drop it into Claude Opus 5.5, and use the output animation as a starting point for a motion graphics workflow.

## 2. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 30055 (+18784 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for Mac, Windows, and Linux that streams your screen, listens to voice input, and drives any app through OpenAI, Anthropic, Gemini, OpenRouter, or a local model.

**Why now:** Version 0.3.0 shipped December 17, 2026, adding Windows MSI and Linux AppImage builds alongside the stable macOS release, and the repo picked up nearly 19,000 stars this week.

**Build with it:** Clone the repo, run `make app`, wire in your model endpoint through the provider config, and use Freefall as the voice-control front end for a local LLM workflow you already have running.

## 3. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 63459 (+18173 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a community-built mobile and desktop client (Android, iOS, HarmonyOS, Windows) for DeepSeek Harness and other coding agents including Claude Code, Codex, and Gemini CLI, with a shared Model Channels API key surface and SSH-based remote agent control.

**Why now:** The repo gained 18,173 stars this week and hit the number-one spot on Trendshift's all-language daily ranking on 2026-10-30.

**Build with it:** Register a custom ACP agent endpoint under Model Channels to expose your own tool or LLM wrapper inside the DSH Go UI without modifying the client.

## 4. lemomo-ai/lemo-opuscar

https://github.com/lemomo-ai/lemo-opuscar · ★ 30835 (+2717 this week) · agent-skills, ai-agents, ai-short-film, ai-video, animation, canvas, claude, claude-code, claude-code-plugin, claude-code-skill, creative-coding, ffmpeg, filmmaking, motion-graphics, opus-5-5, prompt-library, text-to-speech, threejs, video-production, webgl

**What it does:** Lemo-Opuscar is a Claude Code plugin that gives your coding agent 99 film-style prompts, each paired with a demo short film built entirely in code using Three.js, WebGL, canvas, and ffmpeg, with no video model involved.

**Why now:** The repo added 33 new styles and a full gallery this month, bringing the total to 99 across 15 categories, and crossed 30,000 stars with continued growth this week.

**Build with it:** Install with `claude plugin marketplace add lemomo-ai/lemo-opuscar`, then run a one-sentence prompt like "Make a 45-second film in the LiDAR Survey style about our warehouse facility" and Claude Code will generate a complete coded film from the matching `STYLE.md`.

## 5. wrong-nebula/sculta

https://github.com/wrong-nebula/sculta · ★ 32180 (+14385 this week) · 3d, 3mf, ai-agents, cad, gltf, mcp, rust, step

**What it does:** Sculta is a pure-Rust headless 3D polyhedral modeling engine built as a drop-in replacement for headless Blender in AI agent pipelines, offering a declarative pipe language, manifold CSG boolean operations, zero-GPU rendering, and an MCP server in a roughly 1.7 MB binary.

**Why now:** The repo gained over 14,000 stars this week, reflecting fast-growing interest in lightweight, agent-native CAD tooling.

**Build with it:** Connect an LLM agent to Sculta's MCP server and use the 4-tool `eval+out[]` interface to generate and export `.glb` models in a single turn, replacing any headless Blender step in your existing pipeline.

## 6. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 110067 (+11567 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework by HeyGen that converts HTML, CSS, JavaScript, and media into deterministic MP4 videos, with an AI editor layer for creating and remaking footage via Claude Code, Codex, or a desktop Studio app.

**Why now:** The repo gained over 11,500 stars this week as builder interest in HTML-to-video rendering as an agentic primitive spiked sharply.

**Build with it:** Wire the CLI into a Claude Code skill to let an agent generate and render an MP4 from an HTML template in a single tool call.

## 7. khoj-ai/khoj <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/khoj-ai/khoj · ★ 38485 (+1651 this week) · agent, ai, assistant, chat, chatgpt, emacs, image-generation, llama3, llamacpp, llm, obsidian, obsidian-md, offline-llm, productivity, rag, research, self-hosted, semantic-search, stt, whatsapp-ai

**What it does:** Khoj is a self-hostable AI assistant that lets you chat with local or cloud LLMs against your own documents (PDF, Markdown, Notion, Word, org-mode), search them semantically, build custom agents, and schedule automated research digests.

**Why now:** The repo gained 1,651 stars this week alongside the launch of Pipali, an open-source AI coworker built on Khoj that runs locally on your machine.

**Build with it:** Point Khoj at a local Ollama model and a folder of Markdown notes using the self-hosted setup docs, then use the agent config surface to create a domain-specific assistant that answers questions over your own knowledge base.

## 8. BitterSecurity/Decepticon

https://github.com/BitterSecurity/Decepticon · ★ 19867 (+9088 this week) · agent, ai, ai-penetration-testing, autonomous-exploit-testing, cybersecurity, generative-ai, hacking, langchain, langgraph, llm, pentest, pentesting

**What it does:** Decepticon is an autonomous red-team agent that runs end-to-end penetration testing workflows using LangGraph and LLM reasoning, planning, exploiting, and reporting on its own rather than wrapping scripted nmap calls.

**Why now:** The repo gained over 9,000 stars this week, making it a credible integration target for practitioners evaluating agent-driven offensive tooling right now.

**Build with it:** Pull the Docker Compose stack from the latest OSS release, point it at a lab target, and test how well LangGraph-driven agent loops handle autonomous recon and exploitation chains in your environment.

## 9. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 45997 (+8824 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner breaks goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual graph structure.

**Why now:** The repo gained over 8,800 stars this week as community attention around autonomous offensive security tooling picked up sharply.

**Build with it:** Point ARTEX at a staging environment, wire in a local Ollama endpoint via `.env`, and use the built-in scope and approval gates to run a supervised autonomous recon loop against your own infrastructure.

## 10. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 104768 (+8489 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your own machine and surfaces them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,000 stars this week as builders showed sharp interest in running and orchestrating multiple coding agents on personal hardware.

**Build with it:** Install the `t3` CLI via the one-liner, connect an existing Claude Code or Codex login, and use the ACP provider config to route tasks between agents mid-thread without touching your token billing.
