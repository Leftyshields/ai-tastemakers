# AI Tastemakers — Daily Brief — 2026-12-05

_Ranking: delta_7d · 10 repos · generated 2026-12-05T22:15:12.594Z_


## 1. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 38863 (+4947 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a Flutter-based Android app (iOS in progress) that runs DeepSeek Harness, a coding agent framework, on a phone, letting you chat with and control it locally or trigger it against a remote desktop session.

**Why now:** The repo hit the Trendshift all-language daily top spot and gained nearly 5,000 stars this week, reflecting a sharp surge in interest around running AI coding agents from a mobile device.

**Build with it:** Sideload the arm64 APK from GitHub Releases, connect it to an existing DSH plugin or DSH-TUI instance on your machine, and use it as a remote trigger for your local coding-agent workflow.

## 2. zhouxiaoka/autoclip

https://github.com/zhouxiaoka/autoclip · ★ 22331 (+4240 this week) · ai-agent, ai-video-editor, claude-code, content-repurposing, desktop-app, douyin, instagram-reels, local-first, mcp, mcp-server, open-source, opusclip-alternative, podcast, subtitles, tiktok, video-clipping, video-editing-software, whisper, xiaohongshu, youtube-shorts

**What it does:** AutoClip is a local-first desktop app that takes a video, URL, or live stream and automatically cuts it into short-form clips with captions, covers, and titles sized for TikTok, Reels, and YouTube Shorts, no subscription required.

**Why now:** The repo gained over 4,000 stars this week, with much of the builder interest pointing at its built-in MCP server, a standardized interface that lets AI agents call AutoClip like a tool.

**Build with it:** Connect AutoClip's MCP server to a Claude-based agent to trigger clip generation programmatically and pipe finished clips into a publishing workflow without touching the GUI.

## 3. google/elephant-goldfish-model

https://github.com/google/elephant-goldfish-model · ★ 25259 (+1613 this week) · agent-skills, ai-agents, antigravity, claude-code, claude-code-plugin, claude-skills, codex, codex-plugin, coding-agents, context-engineering, developer-tools, gemini, llm, multi-agent, prompt-engineering, spec-driven-development

**What it does:** EGM is an open-source plugin for coding agents like Claude Code and Codex that splits spec work between a context-rich "Elephant" drafting agent and stateless "Goldfish" reviewer subagents that check the draft for unstated assumptions.

**Why now:** The repo gained over 1,600 stars this week as spec-driven development and context engineering have become active areas of experimentation for teams running multi-step agentic workflows.

**Build with it:** Install via `claude plugin install egm@egm`, then run `/egm:egm-review your-design.md` to get a staged, file-based review report checked against your live codebase.

## 4. citrolabs/ego-lite

https://github.com/citrolabs/ego-lite · ★ 26381 (+1523 this week) · agent-skills, ai-agent, automation, browser, browser-automation, claude-code, codex, hermes-agent, skills, skills-sh

**What it does:** ego lite is a browser that runs AI agents in isolated "Spaces" alongside your own session, letting tools like Codex or Claude Code access your real logins and tabs via the `ego-browser` package without interrupting your browsing.

**Why now:** The repo gained 1,523 stars this week as Codex and Claude Code adoption has pushed developers to find ways to give those agents a live browser context without building fragile Playwright automation around exported cookies.

**Build with it:** Point an existing Claude Code or Codex workflow at `ego-browser` to let the agent reuse your authenticated tabs, skipping any manual cookie or session export step.

## 5. thedotmack/claude-mem

https://github.com/thedotmack/claude-mem · ★ 121869 (+1466 this week) · ai, ai-agents, ai-memory, anthropic, artificial-intelligence, chromadb, claude, claude-agent-sdk, claude-agents, claude-code, claude-code-plugin, claude-skills, embeddings, long-term-memory, mem0, memory-engine, openmemory, rag, sqlite, supermemory

**What it does:** Claude-Mem is a TypeScript plugin that captures everything a coding agent does during a session, compresses it with AI, and injects relevant context back into future sessions across Claude Code, Codex, Copilot, and other agents.

**Why now:** The repo gained over 1,400 stars this week as multi-session agentic workflows shift from demos to daily use, and the lack of persistent memory across sessions has become a real friction point.

**Build with it:** Drop Claude-Mem into an existing Claude Code project as a plugin and verify that project-specific decisions from one session surface automatically as injected context in the next.

## 6. TauricResearch/TradingAgents

https://github.com/TauricResearch/TradingAgents · ★ 125450 (+1417 this week) · agent, finance, llm, multiagent, trading

**What it does:** TradingAgents is a CLI tool that runs multi-agent LLM workflows to answer finance research questions, citing every figure with a source from filings, financial statements, and news.

**Why now:** The repo gained over 1,400 stars this week, worth tracking before tooling and conventions around it solidify into a de facto standard for LLM-driven equity research.

**Build with it:** Point it at a self-hosted Ollama model using `/model` to run sourced equity research queries without sending data to a third-party provider.

## 7. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 35567 (+8341 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code plugin that loads 85 skills and 681 disclosed HackerOne report patterns across 24 vulnerability classes, turning Claude Code into a bug-hunting assistant that handles detection, payload selection, chain templating, and VRT-mapped reporting.

**Why now:** The repo gained over 8,000 stars this week from the overlap between the security research and AI-tooling communities, making it one of the fastest-moving security-focused agent projects right now.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then describe a target surface in plain English to trigger the relevant `hunt-*` skill and get technique chains with Burp MCP wired in.

## 8. morluto/rea

https://github.com/morluto/rea · ★ 490447 (+8332 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit, MCP being a standard interface for connecting AI agents to external tools, that lets coding agents inspect native binaries, JavaScript and Electron apps, .NET assemblies, and websites without access to source code.

**Why now:** The repo is trending at 490k stars with 8,332 added this week, suggesting a large coordinated discovery or viral spread among reverse-engineering and security-focused developers.

**Build with it:** Install the `rea-agents` npm package, point your Claude Code or MCP-compatible agent at a closed-source app, and ask it to explain a specific feature down to the underlying instructions.

## 9. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 32816 (+8239 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP evidence across two linked graphs tracking assets and test progress.

**Why now:** The repo gained over 8,000 stars this week as autonomous offensive security tooling has moved from theoretical to something teams are actively prototyping against real staging environments.

**Build with it:** Point ARTEX at a staging environment, wire in a local Ollama endpoint via the `.env` config, and use the approval gates to step through autonomous recon while inspecting the asset graph for discovered hosts and services.

## 10. e2b-dev/awesome-ai-agents <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/e2b-dev/awesome-ai-agents · ★ 31209 (+1125 this week) · agent, ai, artificial-intelligence, autogpt, autonomous-agents, awesome, babyagi, copilot, gpt, gpt-4, gpt-engineer, openai, python

**What it does:** A curated, categorized list of AI autonomous agents split into open-source projects and closed-source products, browsable via a web UI at e2b.dev/ai-agents.

**Why now:** The repo gained 1,125 stars this week, a useful signal that more developers are actively evaluating agent frameworks rather than just reading about them.

**Build with it:** Use the open-source section as a shortlist to pick an agent framework, then wire in E2B's Code Interpreter SDK for sandboxed code execution inside your chosen agent.
