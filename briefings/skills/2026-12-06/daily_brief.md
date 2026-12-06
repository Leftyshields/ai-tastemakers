# Skill Tastemakers — Daily Brief — 2026-12-06

_Ranking: delta_7d · 10 repos · generated 2026-12-06T22:22:00.963Z_


## 1. pbakaus/impeccable

https://github.com/pbakaus/impeccable · ★ 122987 (+4039 this week) · agent-skills, ai, anti-slop, design, slop

**What it does:** Impeccable is a set of agent skills for coding tools like Claude Code, Cursor, and Codex that steers AI-generated UI away from generic defaults using 24 named commands (`bolder`, `quieter`, `critique`, `audit`) and a 62-rule deterministic slop detector.

**Why now:** The repo crossed 122,000 stars with 4,000 added this week, a clear signal that developer frustration with AI-generated visual slop reaching shipped products has hit a tipping point.

**Build with it:** Run `npx impeccable install` from your project root, reload your coding tool, then run `/impeccable critique` on a single existing component to get ranked, heuristic-scored design findings before your next PR.

## 2. Graphify-Labs/graphify

https://github.com/Graphify-Labs/graphify · ★ 157790 (+2828 this week) · ai-agents, antigravity, ast, claude-code, code-analysis, code-search, codex, cursor, developer-tools, gemini, graphify, graphrag, knowledge-graph, leiden, llm, mcp, openclaw, rag, skills, tree-sitter

**What it does:** Graphify parses a codebase, along with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph using local deterministic AST parsing via tree-sitter, with no vector store required.

**Why now:** The project is trending on Hacker News this week across multiple threads framing it as a token-reduction tool for Claude Code, landing squarely in a live conversation among builders trying to cut LLM context costs.

**Build with it:** Install the `graphifyy` pip package and register the `/graphify` skill in your Claude Code or Cursor config to get graph-backed code search over your repo without touching a vector database.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 160059 (+15051 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of coding bots (Claude Code, Codex, Grok, and others using your own subscriptions) across parallel workspaces, with orchestration, chat or terminal modes, and mobile access for async review.

**Why now:** A "Show HN" thread this week highlighted Orca's Conductor and Ghostty integration, drawing early builder attention to its orchestration layer.

**Build with it:** Connect Orca's Slack bot to an existing repo, trigger a bug-fix task from Slack, and review the resulting pull request inside Orca without leaving the tool.

## 4. msitarzewski/agency-agents

https://github.com/msitarzewski/agency-agents · ★ 173390 (+1701 this week) · —

**What it does:** Agency-agents is a collection of specialized AI agent personality files, each with defined workflows and deliverables, installable into Claude Code, Cursor, Codex, Gemini CLI, and other coding tools via shell scripts or a native desktop app.

**Why now:** The repo crossed 173,000 stars with 1,700 added this week, coinciding with the launch of a companion native app that removes the clone-and-script setup step entirely.

**Build with it:** Run `./scripts/install.sh --tool cursor` to drop the full agent roster into Cursor and activate domain-specific agents (frontend, QA, community, and others) by name in your existing sessions.

## 5. gamedev-skills/awesome-gamedev-agent-skills

https://github.com/gamedev-skills/awesome-gamedev-agent-skills · ★ 13658 (+1375 this week) · agent-skills, ai-agents, awesome-list, bevy, claude-code, codex, cursor, game-dev, game-development, gamedev, gemini-cli, github-copilot, godot, kiro, phaser, roblox, skills, threejs, unity, unreal

**What it does:** A collection of 79 agent skill files plus a router that detects your engine and task, then loads the right 2-3 skills before your AI coding agent writes game code, covering Godot, Unity, Unreal, Phaser, three.js, Bevy, Roblox, and 5 more engines.

**Why now:** The repo gained 1,375 stars this week as agent-native coding tools like Cursor, Claude Code, and Gemini CLI become daily drivers, pulling more game developers into AI-assisted workflows.

**Build with it:** Run `npx skills add gamedev-skills/awesome-gamedev-agent-skills` in your project, then describe what you are building to your agent and let the router select the matching engine and task skills automatically.

## 6. thedotmack/claude-mem

https://github.com/thedotmack/claude-mem · ★ 122002 (+1355 this week) · ai, ai-agents, ai-memory, anthropic, artificial-intelligence, chromadb, claude, claude-agent-sdk, claude-agents, claude-code, claude-code-plugin, claude-skills, embeddings, long-term-memory, mem0, memory-engine, openmemory, rag, sqlite, supermemory

**What it does:** Claude-Mem is a TypeScript plugin that captures everything a coding agent does during a session, compresses it with AI, and injects relevant context back into future sessions across Claude Code, Codex, Gemini, Copilot, and other agents.

**Why now:** The repo gained over 1,300 stars this week, reflecting growing frustration with stateless agent workflows as multi-session agentic coding becomes a mainstream pattern.

**Build with it:** Drop Claude-Mem into an existing Claude Code project as a plugin and get persistent RAG-backed context retrieval across sessions without changing your agent prompts.

## 7. morluto/rea

https://github.com/morluto/rea · ★ 491374 (+8116 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that lets a coding agent inspect native binaries, Electron apps, .NET assemblies, and websites without source code, then explain how a feature works and reproduce it in your project.

**Why now:** The repo pulled over 8,000 new stars this week, making it a live target for early integration before the ecosystem around it hardens.

**Build with it:** Point Claude Code at a closed-source desktop app using REA's MCP server config, then ask it to reverse a specific UI behavior and generate a matching implementation in your codebase.

## 8. ethanplusai/sellbird

https://github.com/ethanplusai/sellbird · ★ 8754 (+1136 this week) · ai-agent, autonomous-agent, claude, claude-code, codex, cold-email, email-verification, grok, grok-bot, harvey, lead-generation, outreach, prospecting, python, sales-agent, sales-automation, sellbird

**What it does:** Sellbird is an open-source Python outreach agent that finds companies and decision-makers, verifies emails, writes personalized cold emails, sends them, and handles replies, running locally with an approval gate before anything goes out.

**Why now:** The project gained over 1,100 stars this week and shipped version 0.5, which adds a `sellbird connect` command that surfaces campaign status and pending approvals directly inside Claude Code, Claude desktop, and Codex via chat cards.

**Build with it:** Run `sellbird connect` inside Claude Code, then query your agent with "What needs me?" to manage outreach approvals without leaving your coding environment.

## 9. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 35862 (+7383 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 security skills and 16 slash commands into Claude Code, covering 681 disclosed HackerOne report patterns across 24 vulnerability classes plus enterprise platform attack chains for M365, Okta, and cloud IAM.

**Why now:** The repo gained 7,383 stars this week as Claude Code's plugin and skills system attracts specialized security tooling at a noticeable pace.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, point it at a scoped target, and trigger the `triage-validation` skill to run the 7-Question Gate on any finding before writing a report.

## 10. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 91093 (+7254 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 7,000 stars this week shortly after launch, with builder interest centered on running multiple agents without juggling separate tools.

**Build with it:** Install the `t3` CLI via the one-line curl script, sign into an existing Claude Code or Codex session, and use the ACP provider config to route tasks between agents mid-thread without touching each tool separately.
