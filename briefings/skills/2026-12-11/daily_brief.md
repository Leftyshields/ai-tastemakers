# Skill Tastemakers — Daily Brief — 2026-12-11

_Ranking: delta_7d · 10 repos · generated 2026-12-11T08:09:15.136Z_


## 1. cloudflare/security-audit-skill

https://github.com/cloudflare/security-audit-skill · ★ 84323 (+55079 this week) · —

**What it does:** A coding-agent skill (compatible with OpenCode, Claude Code, Codex, and similar tools) that runs a six-phase, multi-agent security audit across a codebase, produces independently verified findings with attack paths and fixes, and can review each CI branch diff against a prior audit baseline.

**Why now:** Cloudflare open-sourced this as the origin of their internal fleet-wide vulnerability discovery harness, and it landed on Hacker News this week with 213 points.

**Build with it:** Copy the `skills/security-audit` directory into your harness skills folder (for example, `~/.config/opencode/skills/`) and prompt your agent with "security audit this codebase" to get a full findings report with per-defect fix guidance.

## 2. janestreet/agent_skills

https://github.com/janestreet/agent_skills · ★ 18252 (+3091 this week) · —

**What it does:** A collection of `SKILL.md` files for AI agents and chatbots, starting with a Socratic tutor that runs a diagnostic, builds a 0-5 skill map, and delivers one question at a time with spaced review.

**Why now:** The `socratic-tutor/SKILL.md` file hit 728 points and 172 comments on Hacker News this week, drawing clear practitioner interest in prompt-based tutoring workflows.

**Build with it:** Paste `socratic-tutor/SKILL.md` into a custom system prompt in any chatbot, then send a topic to get a structured tutoring session with no code changes required.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 174129 (+20090 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of coding bots (Claude Code, Codex, Grok, and others) across parallel workspaces, with orchestration, chat and terminal modes, and mobile access for async check-ins.

**Why now:** A "Show HN: Open Source 'Conductor + Ghostty'" thread surfaced this week, pulling early community attention to its orchestration and terminal integration approach.

**Build with it:** Connect your existing Claude Code subscription, trigger a bot from Slack via Orca Bots, and have it open a pull request while you monitor progress from the mobile app.

## 4. Leonxlnx/taste-skill

https://github.com/Leonxlnx/taste-skill · ★ 128102 (+2953 this week) · agent-skills, ai-agents, anti-slop, claude-code, codex, cursor, design-system, frontend, landing-page, ui-design, web-design

**What it does:** Taste Skill is a set of agent skills for coding agents (Cursor, Codex, Claude Code) that inject art direction, reference images, and a browser-based visual check into the workflow to replace generic AI-generated UI output.

**Why now:** The repo gained nearly 3,000 stars this week as agent-driven frontend workflows shift from experiment to default starting point for many builders.

**Build with it:** Drop the skill files into your Cursor or Claude Code project config and let the agent run a browser check against your landing page before shipping, using the built-in anti-slop reference pipeline.

## 5. HKUDS/CLI-Anything

https://github.com/HKUDS/CLI-Anything · ★ 72617 (+2155 this week) · —

**What it does:** CLI-Anything wraps existing desktop and CLI software (FreeCAD, Blender, FFmpeg, and others) in structured, agent-callable interfaces through auto-generated harnesses that return JSON output, so AI agents can operate them like any other tool.

**Why now:** The repo hit GitHub trending this week alongside a live community registry at clianything.cc where pre-built harnesses are already installable.

**Build with it:** Run `pip install cli-anything-hub` and `cli-hub install <name>` to pull a community harness, then wire it into your agent's tool-calling loop as a subprocess with structured JSON responses.

## 6. google/elephant-goldfish-model

https://github.com/google/elephant-goldfish-model · ★ 26665 (+1954 this week) · agent-skills, ai-agents, antigravity, claude-code, claude-code-plugin, claude-skills, codex, codex-plugin, coding-agents, context-engineering, developer-tools, gemini, llm, multi-agent, prompt-engineering, spec-driven-development

**What it does:** EGM (Elephant Goldfish Model) is an open-source plugin for Claude Code, Codex CLI, and similar coding agents that separates design drafting (with full project context) from structured review (with fresh context), surfacing unstated assumptions before implementation begins.

**Why now:** The repo gained nearly 2,000 stars this week, likely tied to growing adoption of spec-driven workflows in agentic coding.

**Build with it:** Install via `claude plugin marketplace add google/elephant-goldfish-model`, then run `/egm-review-loop` on an existing design doc to get multi-reviewer findings against your codebase without any manual prompt setup.

## 7. kaomei/stickman-video-director

https://github.com/kaomei/stickman-video-director · ★ 11160 (+1415 this week) · agent-skills, ai-animation-generator, ai-video-production, animation, claude-code, claude-skills, codex-skill, content-creation, creator-tools, explainer-video, faceless-youtube, generative-ai, stick-figure, stickman, storytelling, text-to-video, tiktok, video-generation, youtube-automation, youtube-shorts

**What it does:** Stickman Video Director is a Python-based AI agent skill for Claude Code, Codex, and similar tools that converts a script prompt into a finished animated stickman video with voiceover, captions, and sound effects across 20-plus visual styles.

**Why now:** The repo gained 1,415 stars this week at a moment when faceless YouTube and Shorts automation workflows are actively being wired into AI coding agents like Claude Code.

**Build with it:** Point Claude Code at the skill, send it a one-line topic, approve the generated script, and get a rendered video file ready to upload with no external SaaS dependency.

## 8. mksglu/context-mode

https://github.com/mksglu/context-mode · ★ 36024 (+1301 this week) · antigravity, claude, claude-code, claude-code-hooks, claude-code-plugins, claude-code-skill, codex, codex-cli, context-mode, copilot, cursor-plugin, kiro, mcp, mcp-server, mcp-tools, openclaw, opencode, pi-agent, skills, zed-extension

**What it does:** Context Mode is a free, local plugin for 11 coding agents (Claude Code, Codex, Cursor, and others) that runs tool calls in a sandboxed SQLite index on your machine and returns compressed summaries to the agent, cutting median context bytes by 99.4% on outputs over 10 KB.

**Why now:** The repo hit the Hacker News front page and GitHub Trending this week, adding 1,301 new stars and crossing 1.1 million cumulative npm downloads as of late 2026.

**Build with it:** Install the npm package and wire it into Claude Code via its hooks config to shrink tool-output bloat in long debugging sessions without changing your existing agent workflow.

## 9. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 96281 (+7893 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained nearly 8,000 stars this week as tools like Claude Code and Codex mature into daily workflows and builders look for unified ways to manage them.

**Build with it:** Install the `t3` CLI via the one-liner curl script, connect an existing Claude Code or Codex session, and use the per-thread Git worktree feature to let an agent open a pull request without touching your main branch.

## 10. morluto/rea

https://github.com/morluto/rea · ★ 496061 (+7647 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit (MCP is a standard protocol for wiring tools into AI agents) that connects coding agents to inspectors for native binaries, JavaScript and Electron apps, .NET assemblies, and websites, all without source code, returning evidence-backed explanations a builder can act on.

**Why now:** The repo is pulling roughly 7,600 new stars this week, making this a live conversation worth joining early.

**Build with it:** Point Claude Code at an Electron app you want to replicate, install the `rea-agents` npm package, and let the agent trace the feature down to its decompiled call sites before writing your own implementation.
