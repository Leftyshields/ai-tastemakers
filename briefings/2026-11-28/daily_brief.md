# AI Tastemakers — Daily Brief — 2026-11-28

_Ranking: delta_7d · 10 repos · generated 2026-11-28T22:06:08.920Z_


## 1. DietrichGebert/ponytail

https://github.com/DietrichGebert/ponytail · ★ 200746 (+4465 this week) · agent-skills, ai-agents, claude, claude-code, claude-code-plugin, cursor-rules, developer-tools, llm, prompt-engineering, yagni

**What it does:** Ponytail is a JavaScript skill layer for AI coding agents (Claude Code, Cursor, and 20 others) that steers them toward minimal, testable output by encoding a "laziest senior dev" heuristic into the agent's reasoning.

**Why now:** Version 5 shipped as a ground-up rewrite claiming -53% generated code and -45% token usage, benchmarked across 39 real tasks on a FastAPI and React repo.

**Build with it:** Drop the npm package (`@dietrichgebert/ponytail`) into an existing Claude Code project and check whether risky logic paths gain test coverage without additional prompting.

## 2. Usagi-org/ai-goofish-monitor

https://github.com/Usagi-org/ai-goofish-monitor · ★ 21145 (+2743 this week) · ai, ai-assistant, ai-tools, automation, gemini, goofish, open-source, openai, playwright, tool, xian-yu, xianyu, xianyu-bot

**What it does:** ai-goofish-monitor uses Playwright and a multimodal AI model to run concurrent keyword, price, and seller searches against Xianyu (China's dominant secondhand marketplace), then pushes matches via ntfy, Telegram, Bark, or Webhook through a FastAPI web UI.

**Why now:** The repo gained 2,743 stars this week, and a hosted cloud platform announced in issue 547 is entering closed beta, making this the last window to self-host and shape local configuration before the managed version redefines defaults.

**Build with it:** Deploy via Docker Compose, wire in any OpenAI-compatible endpoint through `OPENAI_BASE_URL` and `OPENAI_MODEL_NAME`, and configure a Telegram Webhook to get AI-filtered secondhand listings pushed to a channel without manual polling.

## 3. paperclipai/paperclip

https://github.com/paperclipai/paperclip · ★ 117869 (+2207 this week) · acpx, agent-orchestration, agent-skills, agentic-ai, ai-agents, ai-engineering, ai-governance, ai-tools, autonomous-agents, claude, claude-code, claude-skills, codex, hermes, llm, mcp, multi-agent, openclaw, project-management, workflow-automation

**What it does:** Paperclip is a Node.js server and React UI for coordinating teams of AI agents toward business goals, with org charts, budgets, permissions, and task history managed from one dashboard.

**Why now:** The repo gained over 2,200 stars this week, reflecting a sharp rise in builder interest around multi-agent coordination tooling.

**Build with it:** Connect an existing agent (OpenClaw, Claude Code, or Codex) via the adapter config, assign it a scoped goal, and use the dashboard to track spend and task progress against a set budget.

## 4. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 82892 (+13541 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, Cursor, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 13,500 stars this week, coinciding with the broader wave of agent-orchestration tooling hitting the market in mid-2025.

**Build with it:** Install the `t3` CLI via the one-liner, sign into Claude Code or Codex, then use T3's Git worktree support to run agent threads in isolated branches and ship pull requests from the same interface.

## 5. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 27226 (+11422 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** claude-bughunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands into Claude Code, giving it bug-hunting workflows built from 681 disclosed HackerOne report patterns across 24 vulnerability classes, plus enterprise identity and infrastructure attack chains.

**Why now:** The repo gained over 11,000 stars this week, reflecting a sharp rise in community interest around AI-assisted offensive security tooling.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then use the `hunt` engagement scaffolder to generate scoped folder structures and trigger per-class detection patterns against a target like OWASP Juice Shop.

## 6. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 24577 (+9635 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph audit trail.

**Why now:** The repo gained nearly 10,000 stars this week, reflecting a surge in community attention around autonomous offensive security tooling.

**Build with it:** Point ARTEX at a staging environment, configure an Anthropic or Ollama endpoint in `.env`, use the argv-prefix scope rules to constrain which commands the agent can run, then review findings alongside their bound request and response evidence in the UI.

## 7. DuarteSantos8/openGym

https://github.com/DuarteSantos8/openGym · ★ 24560 (+1427 this week) · apple-watch, bodyweight, docker, fitness, fitness-tracker, gym, health, ios, mcp, nodejs, passkeys, progressive-web-applications, pwa, react, self-hosted, self-hosting, vite, webauthn, weightlifting, workout-tracker

**What it does:** openGym is a self-hosted workout tracker with a library of over 5,600 exercises, routine planning, muscle-group visualization, and import support for Strong, Hevy, and FitNotes, deployable via a single `docker compose up`.

**Why now:** The repo gained 1,427 stars this week and is currently trending on Trendshift for JavaScript repositories.

**Build with it:** Fork the repo, wire your own exercise data into the existing library format, and expose the instance through the MCP integration surface listed in the topics to query workout history from an AI assistant.

## 8. morluto/rea

https://github.com/morluto/rea · ★ 482115 (+9467 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is a Model Context Protocol (MCP) server, a standard interface that lets AI agents call external tools, that connects agents to reverse engineering workflows so they can inspect native binaries, JavaScript and Electron apps, .NET assemblies, and websites without source code.

**Why now:** The repo gained nearly 9,500 stars this week, reflecting fast-growing interest in agent-driven reverse engineering.

**Build with it:** Run `npx rea-agents setup` to wire REA into your MCP-compatible agent (such as Claude Code), then prompt it to analyze a closed binary and extract feature behavior you want to replicate.

## 9. asgeirtj/system_prompts_leaks

https://github.com/asgeirtj/system_prompts_leaks · ★ 73380 (+1063 this week) · ai, ai-agents, ai-prompts, anthropic, chatbot, chatgpt, claude, claude-code, codex, cursor, gemini, generative-ai, google, grok, llm, openai, prompt, prompt-engineering, system-prompt, system-prompts

**What it does:** A daily-updated archive of the full system prompts for every major AI chatbot, including Claude, ChatGPT, Gemini, Grok, Cursor, and 30-plus others, versioned back to May 2025.

**Why now:** The Washington Post cited it as a definitive source in a May 2026 piece on hidden AI rules, and Simon Willison called it "the most thorough leaked system prompt collection I know of" in an August 2026 write-up, both pushing it to trending status this week.

**Build with it:** Diff the versioned prompt files for a target model across releases to detect behavioral constraint changes before updating your app's integration logic.

## 10. apify/apify-mcp-server

https://github.com/apify/apify-mcp-server · ★ 18310 (+1012 this week) · agents, ai, mcp, mcp-server

**What it does:** The Apify MCP server exposes thousands of ready-made web scrapers and automation tools from Apify Store to any MCP-compatible AI agent via a single hosted endpoint at mcp.apify.com.

**Why now:** The repo gained over 1,000 stars this week as agents become a practical build target and developer interest in MCP tooling keeps climbing.

**Build with it:** Point your Claude or Cursor client at the hosted server using the OAuth config from mcp.apify.com and let the agent discover and run Actors like Web Fetch or Google Maps Scraper without installing anything locally.
