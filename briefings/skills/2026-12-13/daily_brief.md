# Skill Tastemakers — Daily Brief — 2026-12-13

_Ranking: delta_7d · 10 repos · generated 2026-12-13T08:21:54.125Z_


## 1. cloudflare/security-audit-skill

https://github.com/cloudflare/security-audit-skill · ★ 86487 (+57243 this week) · —

**What it does:** A coding-agent skill (a reusable instruction package for AI agents like Claude Code) that runs a six-phase, multi-agent security audit across a codebase, produces independently verified findings with attack paths and fixes, and reviews each CI branch diff against a prior audit baseline.

**Why now:** Cloudflare open-sourced it this week to 213 points and 38 comments on Hacker News, revealing it as the internal tool behind their fleet-wide vulnerability harness.

**Build with it:** Install the skill into Claude Code's `~/.claude/skills/` directory and ask your agent to run a full audit on an existing repo to get a prioritized findings report without writing any new tooling.

## 2. ersinkoc/phonebox

https://github.com/ersinkoc/phonebox · ★ 15740 (+3316 this week) · android, claude-code, codex, dashboard, desk-panel, dotnet, home-assistant, linux, macos, old-phone, smart-stack, stream-deck, system-monitor, tailscale, webhooks, widgets, windows

**What it does:** PhoneBox pairs an Android app with a small desktop agent to turn an old phone into a touch control panel showing PC stats, AI coding session quotas, media controls, and Home Assistant dashboards over USB or Wi-Fi, with no cloud account required.

**Why now:** The project surfaced on Hacker News this week and is gaining rapid traction, making it a good moment to evaluate it before the community shapes its conventions.

**Build with it:** Wire up the webhook widget to an existing HTTP endpoint in your stack to surface live values on the phone panel without touching the agent code.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 178363 (+20204 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that lets you run a fleet of coding bots (Claude Code, Codex, Grok, and others) across parallel workspaces, with orchestration, chat or terminal modes, and mobile access via your own API subscriptions.

**Why now:** A Hacker News Show HN thread surfaced this week, drawing early builder attention to its Conductor-plus-Ghostty terminal architecture, where Conductor handles orchestration and Ghostty provides the terminal layer.

**Build with it:** Connect a Slack or Linear bot using the Orca Bots integration so it autonomously opens pull requests against your repo when triggered by a message.

## 4. rohitg00/ai-engineering-from-scratch

https://github.com/rohitg00/ai-engineering-from-scratch · ★ 83128 (+1386 this week) · agents, ai, ai-agents, ai-engineering, computer-vision, course, deep-learning, dsh, from-scratch, generative-ai, llm, machine-learning, mcp, python, rea, reinforcement-learning, rust, transformers, tutorial, typescript

**What it does:** A free, MIT-licensed curriculum of 542 lessons across 20 phases teaching AI engineering by having you implement model internals, retrieval pipelines, and agent runtimes in Python, TypeScript, Rust, Julia, and Go.

**Why now:** The repo gained over 1,300 stars this week, making it an actively watched resource rather than a static archive.

**Build with it:** Run `npx skills add rohitg00/ai-engineering-from-scratch` to load the curriculum into your coding agent and work through retrieval pipeline or agent runtime labs with inline tutoring.

## 5. HKUDS/DeepTutor

https://github.com/HKUDS/DeepTutor · ★ 67119 (+1352 this week) · ai-agents, ai-tutor, clawbot, cli-tool, deepresearch, interactive-learning, learning, multi-agent-systems, rag

**What it does:** DeepTutor is an open-source personalized tutoring system that uses multi-agent RAG pipelines (retrieval-augmented generation, meaning it grounds answers in documents you provide) to answer questions against uploaded files, with desktop apps for macOS and Windows.

**Why now:** The repo hit GitHub Trending this week, gaining over 1,300 stars in seven days.

**Build with it:** Upload a technical PDF and wire DeepTutor's RAG agent backend to your own API key to prototype a domain-specific Q&A tutor without writing retrieval code from scratch.

## 6. genspark-ai/genoffice

https://github.com/genspark-ai/genoffice · ★ 14670 (+1293 this week) · ai, ai-agent, claude-code, cli, codex, cursor, docx, excel, libreoffice-alternative, local-first, markdown-editor, microsoft-office-alternative, office-suite, pdf-editor, pdf-to-word, powerpoint, pptx, skills, spreadsheet, xlsx

**What it does:** GenOffice is an open-source, local-first office suite for macOS, Windows, and Linux that opens and saves native `.docx`, `.xlsx`, and `.pptx` files with a built-in AI agent that applies edits as tracked changes, plus a `genoffice` CLI so tools like Claude Code, Codex, and Cursor can create and edit real Office files programmatically.

**Why now:** The repo gained over 1,200 stars this week, tracking a sharp spike in builder interest around agentic document workflows.

**Build with it:** Point Claude Code or Cursor at the `genoffice` CLI to have your coding agent generate or edit `.pptx` and `.xlsx` files directly from a prompt, without any manual export step.

## 7. milind-soni/OpenMausBot

https://github.com/milind-soni/OpenMausBot · ★ 32117 (+1290 this week) · ai-agents, claude-code, codex, computer-use, docker, electron, grok, grok-bot, grok-bot-alternative, self-hosted, typescript

**What it does:** OpenMausBot is a local-first Electron app that gives each AI agent (Claude or Codex) its own chat contact, personality, model config, and sandboxed cloud computer, so you can assign tasks and approve actions through a messaging-style interface.

**Why now:** The repo gained 1,290 stars this week, coinciding with fresh competitive positioning against newly launched products like Meta Muse, OpenAI dots, and Cue by Manus in the bring-your-own-agent space.

**Build with it:** Download the signed .dmg or .exe, wire in your existing Claude or Codex API key, and test multi-agent task delegation through the sidebar bot contacts to validate the approval-gating workflow.

## 8. arjun988/blender-skills

https://github.com/arjun988/blender-skills · ★ 7278 (+1251 this week) · 3d-models, agent, agent-skills, blender, blender-addon, blender-mcp, claude-code, claude-skills, cursor-ai, game-development, mcp

**What it does:** Blender Skills is a pack of 95 specialist skill files for Cursor, Claude Code, Kiro, and Codex that route AI agents through a full Blender 3D production pipeline, from initial blockout to engine export, via Blender MCP (a protocol bridge that lets agents control Blender directly).

**Why now:** The repo gained 1,251 stars this week while its Anthropic marketplace listing is still under review, making direct GitHub install the only current path.

**Build with it:** Clone the repo and copy `.claude/skills/` into your project's `.claude/` directory, then prompt Claude Code with a game-asset brief to trigger the `blender-director` routing chain.

## 9. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 98476 (+8239 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents (ACP is an open protocol for agent communication) on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,000 stars this week, a sharp spike in builder attention around multi-agent orchestration.

**Build with it:** Install the `t3` CLI via the one-liner, wire in an existing Claude Code or Codex login, and use the ACP provider config to route tasks between agents mid-thread without touching each tool's own interface.

## 10. garrytan/gstack

https://github.com/garrytan/gstack · ★ 143816 (+1213 this week) · agent-skills, ai-agents, claude-code, code-review, codex

**What it does:** gstack adds slash-command roles (`/review`, `/qa`, `/gstack-ship`) inside Claude Code and Codex CLI to catch blocking bugs, block destructive agent commands, and open pull requests with embedded evidence.

**Why now:** The repo crossed 143,000 stars with 1,213 added this week, coinciding with published eval results showing the `/gstack-ship` review panel catching 78.9% of planted bugs versus 42.2% for a plain single-model read on Claude Opus 5.5.

**Build with it:** Drop `/review` into your Claude Code session on any local diff to run the multi-specialist review panel before merging agent-written changes.
