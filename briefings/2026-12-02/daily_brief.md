# AI Tastemakers — Daily Brief — 2026-12-02

_Ranking: delta_7d · 10 repos · generated 2026-12-02T13:02:25.637Z_


## 1. emilkowalski/skills

https://github.com/emilkowalski/skills · ★ 62046 (+2751 this week) · agent-skills, animation, claude-code, codex, cursor, design-engineering

**What it does:** A collection of AI agent skills for Claude Code and Cursor that encodes animation and design-engineering rules, so agents pick correct easing curves, durations, and visual details instead of guessing.

**Why now:** The repo gained 2,751 stars this week, a sharp spike that reflects builder appetite for taste-aware coding agents that go beyond generic output.

**Build with it:** Run `npx skills@latest add emilkowalski/skills` in an existing project, then call `/emil:review-animations` to get a strict audit of your animation code against the bundled rules.

## 2. nexu-io/openmotion

https://github.com/nexu-io/openmotion · ★ 18275 (+2261 this week) · agent-skills, ai, ai-agents, animation, claude-code, codex, deepseek-harness, dsh, dsh-plugin, ffmpeg, generative-ai, html, javascript, local-first, mcp, motion-graphics, openmotion, typescript, video-editing, video-generation

**What it does:** OpenMotion is an open-source, local-first video studio that takes a reference video or social link and rebuilds it as editable HTML-coded motion graphics with your own brand kit, then exports an MP4.

**Why now:** The repo gained 2,261 stars this week, with momentum likely tied to Claude Motion's visibility as a comparison target.

**Build with it:** Point your Claude Code or Codex agent at a reference video, let OpenMotion generate a Motion.md shot breakdown, edit timing in Studio, and render to a YouTube Shorts or Reels MP4.

## 3. hugohe3/ppt-master

https://github.com/hugohe3/ppt-master · ★ 81924 (+2042 this week) · ai-agent, aippt, office, powerpoint, powerpoint-generation, ppt, pptx, presentation, slide, slides

**What it does:** PPT Master is a Python tool that converts documents, PDFs, or plain topics into natively editable PPTX files, with real shapes, transitions, animations, charts, tables, and audio narration generated from speaker notes.

**Why now:** The repo crossed 2,000 new stars this week and is trending on Trendshift, reflecting a broader surge of interest in AI-driven office automation.

**Build with it:** Point it at an existing `.pptx` template and a source PDF to generate branded, editable decks without touching PowerPoint directly.

## 4. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 32536 (+11113 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a skill bundle for Claude Code (Anthropic's agentic coding tool) that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, enterprise identity chains, and red-team workflows.

**Why now:** The repo gained over 11,000 stars this week, the largest single-week jump in this batch, signaling real traction around AI-assisted offensive security tooling.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, describe a target surface in plain English to trigger the relevant hunt skill, and use the included Burp MCP integration for live request interception.

## 5. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 29312 (+10080 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph architecture covering asset knowledge and test progression.

**Why now:** The repo gained over 10,000 stars this week, putting it among the fastest-rising autonomous offensive security tools right now.

**Build with it:** Point ARTEX at a staging environment, wire in a local Ollama endpoint via `.env`, and use the built-in scope and approval gates to run a supervised autonomous recon loop without exposing a live LLM API key.

## 6. morluto/rea

https://github.com/morluto/rea · ★ 486807 (+9729 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is a Model Context Protocol (MCP) server, a standard interface for wiring tools into AI agents, that lets those agents reverse engineer binaries, applications, and runtime behavior from high-level app logic down to native binary analysis.

**Why now:** The repo picked up nearly 10,000 new stars this week, tracking closely with broader MCP adoption across Claude Code and similar agent toolchains.

**Build with it:** Run `npx rea-agents setup` to wire REA into your MCP-compatible client, then point it at a native binary to let your agent inspect and explain its behavior directly.

## 7. ItzCrazyKns/Vane <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/ItzCrazyKns/Vane · ★ 38394 (+1449 this week) · ai-agents, ai-search-engine, answering-engine, artificial-intelligence, llm, machine-learning, open-source-ai-search-engine, perplexica, rag, search-engine, searxng, searxng-copilot, self-hosted-ai, vane

**What it does:** Vane is a self-hosted, privacy-focused AI answering engine that combines SearxNG web search with local or cloud LLMs to return cited answers, source filtering, file uploads, and widgets for weather and stock lookups.

**Why now:** The repo gained 1,449 stars this week, worth watching before a few dominant self-hosted search tools lock in the mindshare.

**Build with it:** Deploy the Docker image, point it at a local Ollama instance, and use the domain-scoping feature to restrict searches to a specific documentation site, giving you a private, cited Q&A layer over internal or third-party docs.

## 8. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 86901 (+9505 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, Cursor, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 9,500 stars this week as multi-agent coding workflows move from experimental to everyday use.

**Build with it:** Install the `t3` CLI via the one-liner install script, sign into Claude Code or Codex, and use the ACP provider config to wire a custom agent into T3 Code's unified thread interface.

## 9. elie222/rakazo

https://github.com/elie222/rakazo · ★ 10765 (+1068 this week) · ai-agents, ai-assistant, autonomous-agents, chatgpt, claude, docker, electron, exact, expo, grok, grok-bot, grok-bot-alternative, hermes-agent, llm, mcp, open-source, openclaw-alternative, personal-assistant, self-hosted, typescript

**What it does:** Rakazo is a self-hosted, open-source alternative to Grok Bot that gives each AI agent its own persistent memory, computer, browser, and routines, running on any model via your own API keys.

**Why now:** The repo gained over 1,000 stars this week, tracking demand for self-hosted agent alternatives to closed platforms.

**Build with it:** Deploy Rakazo locally with the one-line Docker Compose installer, then connect it to an MCP server to wire your own tools into an agent that runs on a schedule via its built-in Routines feature.

## 10. CopilotKit/OpenBot

https://github.com/CopilotKit/OpenBot · ★ 14474 (+1059 this week) · ag-ui, agent-governance, ai-agents, browser-automation, copilotkit, generative-ui, mcp

**What it does:** OpenBot is a self-hostable AI coworker workspace that lets you wire in any model, agent, or MCP tool through a modular TypeScript stack, with a built-in browser-automation layer and a human-approval step before actions like sending messages.

**Why now:** The repo hit the GitHub Trending top 3 this week and launched on Product Hunt as a Grok Bot alternative, reaching a large wave of builders looking for self-hosted options.

**Build with it:** Connect an existing agent via the AG-UI protocol by pointing it at your OpenBot instance, then test the human-in-the-loop approval flow before any outbound action fires.
