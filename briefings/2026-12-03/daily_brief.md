# AI Tastemakers — Daily Brief — 2026-12-03

_Ranking: delta_7d · 10 repos · generated 2026-12-03T20:48:40.290Z_


## 1. lemomo-ai/lemo-opuscar

https://github.com/lemomo-ai/lemo-opuscar · ★ 24858 (+3759 this week) · agent-skills, ai-agents, ai-short-film, ai-video, animation, canvas, claude, claude-code, claude-code-plugin, claude-code-skill, creative-coding, ffmpeg, filmmaking, motion-graphics, opus-5-5, prompt-library, text-to-speech, threejs, video-production, webgl

**What it does:** Lemo-Opuscar is a Claude Code plugin that ships 99 prompt-driven film style templates, each paired with a demo short film generated entirely in code using Three.js, WebGL, canvas, and FFmpeg, with no video model involved.

**Why now:** The repo crossed 24,000 total stars, gaining 3,759 this week alone, after a November 2026 update expanded the library from 66 to 99 styles across 15 categories and added a bilingual gallery with per-style pages and stills.

**Build with it:** Install via `claude plugin marketplace add lemomo-ai/lemo-opuscar` and `claude plugin install lemo-opuscar@lemolab`, then give Claude Code a single sentence naming a style and a subject to generate a finished video project locally.

## 2. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 34307 (+11362 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, plus enterprise identity and infrastructure attack chains for authorized bug-bounty and red-team work.

**Why now:** The repo gained over 11,000 stars this week, the fastest growth signal yet around AI-assisted offensive security tooling built on Claude Code.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then describe a target surface in plain English to trigger the relevant hunt skill automatically, without naming skills by hand.

## 3. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 31045 (+10324 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic across two linked graphs covering asset knowledge and test progress.

**Why now:** The repo gained over 10,000 stars this week, tracking a broader surge in community interest around autonomous offensive security tooling.

**Build with it:** Point ARTEX at a staging environment, configure an Anthropic or Ollama endpoint in `.env`, and use the argv-prefix scope rules to gate which commands run autonomously, giving you a concrete baseline for how LLM-driven recon behaves against your own infrastructure.

## 4. morluto/rea

https://github.com/morluto/rea · ★ 488414 (+9982 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is a Model Context Protocol (MCP) server, a standard for giving AI agents access to external tools, that lets those agents reverse engineer binaries, applications, and runtime behavior down to the native instruction level.

**Why now:** The repo is gaining roughly 10,000 stars per week, spreading quickly through security and AI-agent communities right now.

**Build with it:** Run `npx rea-agents setup` to wire REA into your MCP-compatible agent such as Claude Code and immediately start querying native binary behavior as a tool call.

## 5. dickwu/apple-design-skill <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/dickwu/apple-design-skill · ★ 5250 (+1400 this week) · apple-hig, claude-code, codex, cursor, design-system, electron, flutter, liquid-glass, tauri, ui-ux

**What it does:** `apple-design-skill` is an agent skill that audits mobile and desktop UI against 123 scraped Apple Human Interface Guidelines (HIG) pages, translating Apple conventions into Flutter, React Native, Tauri, Electron, SwiftUI, UIKit, and AppKit terms.

**Why now:** The skill covers Apple's eight design principles reintroduced in June 2026, including Liquid Glass, making it directly relevant for teams updating apps to match the current HIG revision.

**Build with it:** Run `npx skills add dickwu/apple-design-skill` in your project, then ask your agent to audit a specific screen or checkout flow against HIG before submitting to App Review.

## 6. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 88388 (+8999 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained nearly 9,000 stars this week, tracking sharp builder interest in orchestrating multiple coding agents from one place.

**Build with it:** Install the `t3` CLI via the one-liner, connect an already-authenticated Claude Code or Codex session, and use the phone app to approve agent commands remotely over Tailscale or T3 Connect.

## 7. heartleo/zlib <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/heartleo/zlib · ★ 5095 (+1128 this week) · annas-archive, book, calibre, calibre-web, claude, cli, codex, command-line, ebook, gemini, go, golang, kindle, koreader, libgen, libgenesis, tui, weread, z-library, zlibrary

**What it does:** A Go CLI and TUI for Z-Library that handles search, download, metadata editing, Kindle and WeRead delivery, and AI agent integration via Claude Code and Codex plugins.

**Why now:** The repo gained 1,128 stars this week, a spike likely tied to builders looking for programmatic book access pipelines they can wire into coding agents.

**Build with it:** Wire the agent plugin into Claude Code using the provided agent setup config to let your coding assistant fetch and download reference books mid-session without leaving the terminal.

## 8. thesysdev/openui

https://github.com/thesysdev/openui · ★ 16588 (+1085 this week) · ag-ui, agent, agents, ai, generative-ui, javascript, langchain, llm, mastra, react

**What it does:** OpenUI is a full-stack, framework-agnostic generative UI framework built around OpenUI Lang, a streaming-first language that lets models output structured component trees for React, Vue, Svelte, or Angular renderers using up to 67% fewer tokens than JSON.

**Why now:** The repo gained over 1,000 stars this week alongside growing builder interest in agent UI standards tied to projects like ag-ui and Mastra.

**Build with it:** Scaffold a streaming chat app with `npx @openuidev/cli@latest create --name genui-chat-app`, then swap in your own component library to constrain what the model can render via the prompt-generation step.

## 9. trycua/cua

https://github.com/trycua/cua · ★ 34004 (+1079 this week) · agent, ai-agent, apple, computer-use, computer-use-agent, containerization, cua, desktop-automation, hacktoberfest, lume, macos, manus, operator, swift, virtualization, virtualization-framework, windows, windows-sandbox

**What it does:** Cua is an open-source toolkit for computer-use agents, programs that control a desktop like a human would, bundling Cua Driver (cross-OS desktop automation), Lume (local macOS and Linux VMs on Apple Silicon), and Cua Bench (task creation and agent evaluation) into a single SDK and CLI.

**Why now:** The repo gained over 1,000 stars this week, tracking demand for local, self-hosted alternatives to cloud-based computer-use sandboxes.

**Build with it:** Install the `cua` CLI, spin up a local macOS VM with Lume, and point your existing agent at it via Cua Driver to run and benchmark desktop automation tasks without sending traffic to a third-party sandbox.

## 10. K-Dense-AI/scientific-agent-skills

https://github.com/K-Dense-AI/scientific-agent-skills · ★ 59454 (+990 this week) · agent-skills, ai-scientist, bioinformatics, chemoinformatics, claude, claude-skills, claudecode, clinical-research, computational-biology, data-analysis, drug-discovery, genomics, materials-science, metabolomics, proteomics, scientific-computing, scientific-visualization

**What it does:** Scientific Agent Skills is a Python library of 177 validated, procedural skills that give AI agents (Cursor, Claude Code, Codex, and others supporting the open Agent Skills standard) structured access to 100+ scientific databases across biology, chemistry, medicine, and drug discovery.

**Why now:** The repo gained roughly 990 stars this week and recently rebranded from Claude-specific to the open Agent Skills standard, making the full skill set compatible with any conforming agent runtime.

**Build with it:** Drop the skills into a Cursor or Claude Code project via the Agent Skills config surface and wire a genomics or drug-discovery workflow directly to one of the 100+ built-in database connectors.
