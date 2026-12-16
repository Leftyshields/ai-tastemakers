# Skill Tastemakers — Daily Brief — 2026-12-16

_Ranking: delta_7d · 10 repos · generated 2026-12-16T08:27:38.908Z_


## 1. cloudflare/security-audit-skill

https://github.com/cloudflare/security-audit-skill · ★ 88110 (+58866 this week) · —

**What it does:** A coding-agent skill (compatible with OpenCode, Claude Code, Codex, and others) that runs a multi-phase security audit of a codebase, reviews each CI change against a prior audit, and delivers independently verified findings with attack paths, impact, and suggested fixes.

**Why now:** Cloudflare open-sourced this skill and published a blog post tracing how it became the foundation of their fleet-wide vulnerability discovery harness, sparking a 213-point Hacker News thread.

**Build with it:** Copy the `skill/` directory into your harness skills folder (for example, `~/.config/opencode/skills/`) and point your agent at a repository to get a full audit report without writing any additional tooling.

## 2. mattpocock/skills

https://github.com/mattpocock/skills · ★ 348776 (+6436 this week) · —

**What it does:** A collection of small, composable agent skills for Claude Code, Codex, Copilot, and Gemini CLI that guide real engineering workflows like issue triage and domain modeling without handing over process control to the agent.

**Why now:** A third-party review published this week at Scott Logic covers the framework honestly, giving builders a useful outside perspective before committing to it on a real project.

**Build with it:** Run `npx skills@latest add mattpocock/skills -a cursor` in an existing repo, then trigger `/setup-matt-pocock-skills` once to wire in your issue tracker and label conventions.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 187263 (+22596 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of bots (Claude Code, Codex, Grok, and others using your own subscriptions) across parallel workspaces, with orchestration, chat or terminal modes, and triggers from Slack, Linear, or GitHub.

**Why now:** The project hit v1.4.310 this week and is trending sharply, with an HN thread calling out its "Conductor plus Ghostty" terminal integration as a concrete differentiator worth evaluating.

**Build with it:** Connect a Slack bot trigger via Orca Bots, point it at your existing Claude Code subscription, and have it open pull requests autonomously while you monitor or step in through the desktop app.

## 4. lemomo-ai/lemo-opuscar

https://github.com/lemomo-ai/lemo-opuscar · ★ 30144 (+3275 this week) · agent-skills, ai-agents, ai-short-film, ai-video, animation, canvas, claude, claude-code, claude-code-plugin, claude-code-skill, creative-coding, ffmpeg, filmmaking, motion-graphics, opus-5-5, prompt-library, text-to-speech, threejs, video-production, webgl

**What it does:** A Claude Code plugin that gives your coding agent 99 film-style prompts, each paired with a demo short film built entirely in code using Three.js, WebGL, canvas, and ffmpeg, with no video model involved.

**Why now:** The repo gained 3,275 stars this week and crossed 30,000 total, reflecting a surge in builder interest around code-driven video production as a practical alternative to generative video models.

**Build with it:** Install the plugin with `claude plugin marketplace add lemomo-ai/lemo-opuscar`, then prompt Claude Code with a single sentence naming a style and your subject to get a rendered film dropped into your project folder.

## 5. mvanhorn/last30days-skill

https://github.com/mvanhorn/last30days-skill · ★ 84887 (+2786 this week) · agent-skills, artificial-intelligence, automation, bot, codex, command-line, data-science, dsh, dsh-plugin, golang, instagram, llms, nlp, osint, python3, reddit, terminal, tiktok, twitter, youtube

**What it does:** An agent skill that queries Reddit, X, YouTube, TikTok, HN, Polymarket, and a dozen other sources in parallel, then scores results by real engagement signals like upvotes, likes, and prediction-market odds to produce a single synthesized brief on any person or topic.

**Why now:** The repo hit GitHub Trending number one this week with 2,786 stars added, timing with agent skill ecosystems maturing around Claude Code, Codex, Cursor, and Gemini CLI as first-class plugin hosts.

**Build with it:** Install into Claude Code with `/plugin marketplace add mvanhorn/last30days-skill` and wire `/last30days <company name>` into a pre-meeting research workflow to pull live Reddit threads, X posts, and GitHub commit activity that standard web search misses.

## 6. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 107483 (+10221 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework by HeyGen that converts HTML, CSS, JavaScript, and media into deterministic MP4 videos, with an optional AI editor layer for creating or remaking footage using natural language.

**Why now:** The repo gained over 10,000 stars this week as builders increasingly look for HTML-to-video pipelines that fit cleanly into agent-driven workflows.

**Build with it:** Wire HyperFrames into a Claude Code skill to let an agent generate and render an MP4 directly from an HTML template, using the CLI as the render step.

## 7. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 102220 (+9425 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo crossed 102,000 stars with over 9,400 added this week, a signal that agent-orchestration tooling is moving from early adopters into mainstream builder workflows.

**Build with it:** Install the `t3` CLI via the one-liner curl script, connect an existing Claude Code or Codex session, and use the per-thread Git worktree workflow to review diffs and open pull requests without leaving the interface.

## 8. hindsightai/hindsight

https://github.com/hindsightai/hindsight · ★ 73833 (+8405 this week) · agentic-ai, agents, ai-memory, memory

**What it does:** Hindsight is a Python agent memory system that extracts observations from conversations, builds persistent mental models per user, and recalls relevant context at query time, outperforming RAG and knowledge graphs on the LongMemEval benchmark.

**Why now:** The company behind it rebranded from Vectorize to Hindsight AI this week, moved the project to a new GitHub org, and published updated benchmark results, making this a clean entry point for builders tracking the work.

**Build with it:** Wrap an existing LLM call with Hindsight's two-line LLM Wrapper integration to add persistent, learning memory to any Python agent without running a separate server, using the embedded mode.

## 9. ai-job-search-dev/ai-job-search

https://github.com/ai-job-search-dev/ai-job-search · ★ 76235 (+1222 this week) · ai, ai-agents, career, claude-code, cover-letter, cv, interview-preparation, job-application, job-hunting, job-search, latex, resume

**What it does:** A Claude Code-based framework with six slash commands (`/setup`, `/scrape`, `/rank`, `/apply`, `/interview`, `/outcome`) that evaluates job postings, generates tailored LaTeX CVs and cover letters, and tracks application outcomes, all running locally on your machine.

**Why now:** The repo is trending at 76,235 stars with 1,222 added this week, driven by the author's public account of using it to land an AI engineering role after 69 applications and 20 first interviews.

**Build with it:** Fork the repo, fill in your profile under `/setup`, and wire `/scrape` to a target job board URL to validate the posting-to-application pipeline end to end.

## 10. morluto/rea

https://github.com/morluto/rea · ★ 501031 (+8111 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit (MCP is the Model Context Protocol, a standard for giving AI agents access to external tools) that connects coding agents to tools for inspecting native binaries, JavaScript and Electron apps, .NET assemblies, and websites without source code, then explains findings with evidence.

**Why now:** The repo is gaining over 8,000 stars this week as builders look for agent-driven workflows that can investigate closed-source software and produce actionable output.

**Build with it:** Install the `rea-agents` npm package and wire it into a Claude Code or MCP-compatible agent to let it investigate a closed app feature and generate a reimplementation for your project.
