# Skill Tastemakers — Daily Brief — 2026-12-17

_Ranking: delta_7d · 10 repos · generated 2026-12-17T19:41:53.056Z_


## 1. walidboulanouar/freefall <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/walidboulanouar/freefall · ★ 24962 (+13669 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source macOS voice and screen agent (Windows MSI and Linux AppImage builds in preview) that streams your screen and voice to any model, including OpenAI, Anthropic, Gemini, OpenRouter, or a local model, and acts on your desktop while you talk.

**Why now:** Version 0.3.0 shipped on 17 Dec 2026, adding Windows and Linux builds alongside the existing macOS release and meaningfully broadening the platform surface in one shot.

**Build with it:** Clone the repo, run `make app` to wire up the Python brain and produce Freefall.app in one step, then swap in a local model via OpenRouter to test voice-driven desktop automation without sending data to external APIs.

## 2. affaan-m/ECC

https://github.com/affaan-m/ECC · ★ 324289 (+3835 this week) · ai-agents, anthropic, claude, claude-code, developer-tools, llm, mcp, productivity

**What it does:** ECC is a harness layer that sits on top of Claude Code, Codex, Cursor, and Opencode and adds skills, persistent memory, instinct configs, and security controls that those agents lack out of the box.

**Why now:** The project hit Hacker News this week at v2.2.3, a signal of active iteration at the same moment the agent-harness tooling category is starting to consolidate.

**Build with it:** Install `ecc-universal` from npm, wire it into your Claude Code workflow, and test whether persistent memory and instinct configs cut down the repeated context setup you currently do at the start of each session.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 191625 (+20854 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of coding bots, including Claude Code, Codex, and Grok, across parallel workspaces, with orchestration, chat or terminal modes, and mobile access using your own existing subscriptions.

**Why now:** A Show HN thread this week pushed Orca past 20,000 new stars in seven days, and the project is already at v1.4.312, suggesting shipping velocity that matches the attention spike.

**Build with it:** Connect an existing Claude Code subscription, trigger a bot from Slack or GitHub to open a pull request, and review the agent's work inside Orca using its built-in coordinator-plus-worker orchestration flow.

## 4. Panniantong/Agent-Reach

https://github.com/Panniantong/Agent-Reach · ★ 121691 (+2526 this week) · agent-infrastructure, ai-agent, ai-search, automation, bilibili, claude-code, cli, cursor, free-api, llm-tools, mcp, python, reddit-scraper, twitter-scraper, web-scraper, xiaohongshu, youtube-transcript

**What it does:** Agent Reach is a Python CLI that gives AI agents structured access to login-walled and Chinese-language platforms, including X, Reddit, YouTube, Bilibili, and XiaoHongShu, with no API fees and support for Claude Code, Cursor, and Codex.

**Why now:** The repo hit GitHub Trending number one this week with over 2,500 new stars, as developers building CLI agents increasingly hit the wall of platforms that block unauthenticated or programmatic access.

**Build with it:** Point an MCP-compatible agent at `agent-reach channels` to list available actions, then call `agent-reach bilibili search` or `agent-reach youtube transcript` as a tool inside your agent's tool-use loop.

## 5. shanraisshan/claude-code-best-practice

https://github.com/shanraisshan/claude-code-best-practice · ★ 72317 (+2519 this week) · agentic-ai, agentic-coding, agentic-engineering, agentic-workflow, ai, ai-agents, anthropic, best-practices, boris, claude, claude-ai, claude-code, claude-code-agents, claude-code-best-practices, claude-code-commands, claude-code-skills, context-engineering, pakistan, pakistani-developer, vibe-coding

**What it does:** A structured reference repo for Claude Code covering subagents, commands, skills, hooks, and orchestration workflows through documented best practices and working implementations.

**Why now:** The repo hit GitHub Trending number one this week, surfacing as community interest in agentic engineering patterns for Claude Code reaches a clear inflection point.

**Build with it:** Drop a `.claude/agents/<name>.md` file into your project following the subagents best-practice guide to delegate scoped tasks to purpose-built agents inside Claude Code.

## 6. emilkowalski/skills

https://github.com/emilkowalski/skills · ★ 66328 (+2082 this week) · agent-skills, animation, claude-code, codex, cursor, design-engineering

**What it does:** A collection of AI agent skills for Claude Code and Cursor that encode animation and design-engineering rules, covering correct easing curves, shadow choices, choreography, and performance fixes, so agents apply them automatically instead of guessing.

**Why now:** The repo gained over 2,000 stars this week as Claude Code plugin adoption grows and builders start caring whether their agents have taste, not just capability.

**Build with it:** Run `npx skills@latest add emilkowalski/skills` in an existing React project, then prompt your agent with `/emil:review-animations` to get a prioritized, rule-based audit of your current animation code.

## 7. doorlessai/explainer-video <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/doorlessai/explainer-video · ★ 3124 (+1790 this week) · agent-skills, claude-code, claude-skills, code-animation, codex, codex-skill, cursor, data-visualization, explainer-video, faceless-youtube, google-antigravity, manim, mcp-server, motion-graphics, product-launch, remotion, threejs, video-generation, webgl, youtube-automation

**What it does:** Explainer Video provides 132 deterministic Three.js, WebGL, and Canvas templates that recreate the motion aesthetics of channels like Kurzgesagt, 3Blue1Brown, and Vox, rendering crisp 1080p MP4s locally at zero API cost.

**Why now:** The repo gained 1,790 stars this week alongside a linked X guide, as developers using AI coding agents look for code-driven alternatives to subscription video tools.

**Build with it:** Point Claude Code at a `STYLE.md` file from the `styles/` directory and prompt it to generate a topic-specific scene using that template's existing scaffolding.

## 8. DeadInternetStudios/100x-engineer-skill

https://github.com/DeadInternetStudios/100x-engineer-skill · ★ 7657 (+1732 this week) · agent-skill, agent-tools, agentic-engineering, ai-agent-skills, ai-code-review, ai-coding-agent, ai-skills, claude-code-plugins, claude-code-skill, codex-cli, codex-skill, cursor-ai, formal-methods, formal-verification, model-checking, openai-codex, property-based-testing, skill-library, verification, windsurf

**What it does:** 100x is a JavaScript skill layer for coding agents, including Cursor, Codex CLI, and Windsurf, that applies formal verification and model-checking to turn agent-generated code into property-tested, production-checked output.

**Why now:** The repo gained 1,732 stars this week alongside a beta release at v0.1.8 that added Claude Code plugin support, pulling in builders who want correctness guarantees on top of agent output.

**Build with it:** Drop the skill into a Codex CLI workflow as a post-generation step to run formal verification checks before any code lands in review.

## 9. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 109552 (+11443 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework by HeyGen that converts HTML, CSS, JavaScript, and media into deterministic MP4 videos, with an optional Studio app and agent-skill integrations for Claude Code, Codex, and Cursor.

**Why now:** The repo gained 11,443 stars this week, coinciding with the Studio app launch and published agent-skill support that makes it directly callable from Claude Code workflows.

**Build with it:** Point a Claude Code skill at a HyperFrames project to generate and render an MP4 by writing HTML templates, with no additional rendering infrastructure needed.

## 10. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 103829 (+8761 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained 8,761 stars this week as multi-agent orchestration becomes a real workflow concern for teams already running Claude Code and Codex in parallel.

**Build with it:** Install the `t3` CLI via the one-liner, connect an already-authenticated Claude Code or Codex instance, and use the phone app to approve agent commands remotely over Tailscale or T3 Connect.
