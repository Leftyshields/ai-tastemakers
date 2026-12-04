# AI Tastemakers — Daily Brief — 2026-12-04

_Ranking: delta_7d · 10 repos · generated 2026-12-04T10:59:01.225Z_


## 1. nextlevelbuilder/ui-ux-pro-max-skill

https://github.com/nextlevelbuilder/ui-ux-pro-max-skill · ★ 158514 (+3889 this week) · ai-skills, antigravity, claude, claude-code, codex, command-line, copilot, cursor-ai, html5, kiro, landing-page, mobile-ui, qoder, react, tailwindcss, trae, ui-design, uikit, windsurf-ai

**What it does:** UI UX Pro Max is a Python-based skill for AI coding agents (Cursor, Copilot, Claude Code, Windsurf, and others) that loads 194 reasoning rules and 80 searchable UI styles to push generated interfaces toward production-quality output across React, HTML5, TailwindCSS, and mobile targets.

**Why now:** The repo picked up nearly 4,000 stars this week before the ecosystem has converged on a standard skill format, making it worth evaluating now rather than after a winner is locked in.

**Build with it:** Install the `ui-ux-pro-max-cli` npm package, attach the skill to your existing Cursor or Claude Code project, and let the 194 reasoning rules guide component styling decisions inline.

## 2. n8n-io/nod

https://github.com/n8n-io/nod · ★ 6671 (+2674 this week) · agents, ai-agent, ai-assistant, anthropic, automation, browser-automation, computer-use, electron, llm, local-first, mcp, n8n, openai, personal-agent, personal-assistant, privacy, self-hosted, telegram-bot, typescript, whatsapp-bot

**What it does:** Nod is an open-source desktop agent from n8n that controls a real browser to handle tasks like chasing invoices, canceling trials, and prepping calls using whichever LLM you configure, and it asks for confirmation before taking action.

**Why now:** The repo launched as a public research preview this week and gained 2,674 stars, so the codebase is freshly shipped and actively maintained rather than speculative.

**Build with it:** Connect Nod to your own OpenAI or Anthropic key via its model config, write a task prompt targeting a specific website workflow you currently handle manually, and test its browser-automation loop against a real case.

## 3. tt-a1i/archify

https://github.com/tt-a1i/archify · ★ 103189 (+2634 this week) · agent-skills, ai-agents, architecture-diagram, claude-code, claude-skills, code-analysis, codex, coding-agents, deepseek-harness, developer-tools, diagrams, diagrams-as-code, dsh-plugin, flowchart, llm, mermaid, opencode, software-architecture, system-design, visualization

**What it does:** Archify is a JavaScript agent skill that converts ideas, plans, or codebases into interactive HTML diagrams across 10 types, including flowcharts, architecture views, and PR walkthroughs, running inside Claude Code, Codex, Cursor, and OpenCode.

**Why now:** The repo sits at 103K stars with 2,634 added this week and has crossed 130K installs on skills.sh, reflecting rapid uptake across the AI coding-agent ecosystem.

**Build with it:** Install Archify as a Claude Code skill, point it at a pull request, and get an interactive HTML walkthrough you can share directly with reviewers.

## 4. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 34996 (+10480 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle, a plugin format for extending the Claude Code coding agent, that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes to turn the agent into a scoped bug-hunting and red-team assistant.

**Why now:** The repo crossed 10,000 stars this week, tracking a sharp surge in builder interest around Claude Code's plugin and skills ecosystem.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then use the `hunt` engagement scaffolder to wire Burp MCP into an authorized target workflow.

## 5. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 31766 (+9519 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph audit trail.

**Why now:** The repo gained over 9,500 stars this week following its listing as a community continuation of an earlier project under AGPL-3.0.

**Build with it:** Point ARTEX at a local Ollama endpoint via `.env`, run the three-command Docker setup, and use the argv-prefix scope rules to gate which commands the autonomous workers can execute against your target.

## 6. morluto/rea

https://github.com/morluto/rea · ★ 489020 (+9279 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is a Model Context Protocol (MCP) server, a standard interface for giving AI agents access to external tools, that lets those agents reverse engineer binaries, applications, and runtime behavior down to the native instruction level.

**Why now:** The repo is gaining roughly 9,000 stars per week, reflecting fast-growing builder interest in AI-assisted reverse engineering workflows.

**Build with it:** Run `npx rea-agents setup` to wire REA into your MCP-compatible agent such as Claude Code, then point it at a closed binary for a feature you want to replicate.

## 7. tangency-labs/solidcraft

https://github.com/tangency-labs/solidcraft · ★ 19777 (+1236 this week) · 3d-modeling, brep, cad, egui, mcp, parametric-cad, rust, step, wasm

**What it does:** SolidCraft is an open-source parametric 3D CAD app written in pure Rust that lets you sketch, constrain, and extrude solids with a feature timeline, then run the same model on desktop, in a browser via WASM, or drive it programmatically through a built-in MCP server.

**Why now:** The repo gained 1,236 stars this week and landed among the top trending Rust repositories on Trendshift, a meaningful signal for a CAD tool in an ecosystem that rarely sees this kind of traction.

**Build with it:** Connect an AI agent to SolidCraft's built-in MCP server and script parametric dimension changes to auto-generate model variants without touching the GUI.

## 8. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 88983 (+8067 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, Cursor, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,000 stars this week, tracking the broader push in mid-2025 toward tools that orchestrate multiple coding agents from one place.

**Build with it:** Install the `t3` CLI via the one-liner, sign into Claude Code or Codex, then use T3's Git worktree feature to run agent threads in isolated branches and merge via the built-in diff-and-push workflow.

## 9. microsoft/markitdown

https://github.com/microsoft/markitdown · ★ 199738 (+1129 this week) · autogen, autogen-extension, langchain, markdown, microsoft-office, openai, pdf

**What it does:** MarkItDown is a Python utility from Microsoft that converts PDFs, Office documents, images, audio, HTML, and other formats into Markdown optimized for LLM ingestion, preserving headings, tables, and links in the output.

**Why now:** The repo is adding roughly 1,129 stars per week, reflecting sustained demand for reliable document-to-LLM pipelines as retrieval-augmented generation (RAG) workflows become routine practice.

**Build with it:** Run `markitdown path-to-file.pdf` on any PDF or Word file and pipe the output directly into an OpenAI or LangChain prompt to test structured document extraction in one command.

## 10. qybaihe/bla

https://github.com/qybaihe/bla · ★ 7986 (+990 this week) · adversarial-ai, ai-security, android-security, binary-protection, claude-code, codex, cursor, electron-security, gguf, ghidra, llm-security, mcp, mcp-server, obfuscation, python-security, reverse-engineering, safetensors, software-protection, webassembly

**What it does:** BLA is a Node.js CLI and MCP server that injects seeded, format-specific decoys into 26 artifact types, including JS/TS, WASM, Python, Android DEX, and GGUF, to raise the cost of AI-driven reverse engineering against your build output.

**Why now:** The repo gained roughly 990 stars this week, tracking growing developer interest in protecting client-side business logic from LLM-based analysis tools.

**Build with it:** Run `npx bla-agents@3.8.0 harden . --dry-run` against your existing build output to preview which artifacts BLA would process before committing to a hardened release.
