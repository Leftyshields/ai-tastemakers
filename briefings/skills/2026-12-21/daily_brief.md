# Skill Tastemakers — Daily Brief — 2026-12-21

_Ranking: delta_7d · 10 repos · generated 2026-12-21T22:31:24.692Z_


## 1. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 38439 (+27146 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for Mac, Windows, and Linux that streams your screen and voice to any model (OpenAI, Anthropic, Gemini, OpenRouter, or a local model) and takes desktop actions while you are still talking.

**Why now:** Version 0.3.0 landed this week with Windows MSI and Linux AppImage previews, pushing the project past 38k stars as it moves beyond its macOS roots.

**Build with it:** Clone the repo, run `make app` to build the Python backend and Freefall.app together, then swap in a local model via OpenRouter to test voice-driven desktop automation without sending data to a third-party API.

## 2. stablyai/orca

https://github.com/stablyai/orca · ★ 201896 (+20739 this week) · ade, agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that lets you run a fleet of coding bots (Claude Code, Codex, Grok) across local or remote machines, with Slack, Linear, and GitHub triggers and a mobile app for reviewing agent output on the go.

**Why now:** The project hit v1.4.317 this week and surfaced on Hacker News as an open-source alternative to Conductor and Ghostty, picking up over 20,000 new stars in seven days.

**Build with it:** Connect your existing Claude Code subscription to an Orca bot, point it at a GitHub repo, and let it handle bug-fix pull requests triggered directly from Slack messages.

## 3. pbakaus/impeccable

https://github.com/pbakaus/impeccable · ★ 129259 (+2977 this week) · agent-skills, ai, anti-slop, design, slop

**What it does:** Impeccable is a set of agent skills installed via `npx impeccable install` that gives coding agents like Claude Code, Codex, and Copilot 24 named design commands, a slop detector with 63 deterministic rules, and `critique` and `audit` reviewers to catch AI-default UI patterns before they ship.

**Why now:** Impeccable Loop 0.3.2 just released, making this a good moment to adopt it before the API surface shifts again.

**Build with it:** Run `npx impeccable install` in an existing project, then point `/impeccable audit` at one component to get ranked P0-P3 findings on accessibility, performance, and responsive behavior.

## 4. Graphify-Labs/graphify

https://github.com/Graphify-Labs/graphify · ★ 163591 (+2867 this week) · ai-agents, antigravity, ast, claude-code, code-analysis, code-search, codex, cursor, developer-tools, gemini, graphify, graphrag, knowledge-graph, leiden, llm, mcp, openclaw, rag, skills, tree-sitter

**What it does:** Graphify parses a codebase plus its docs, SQL schemas, configs, and PDFs into a queryable knowledge graph using local deterministic AST parsing via Tree-sitter, a tool that reads source code structure without running it, with every graph edge explained and no vector store required.

**Why now:** The repo gained 2,867 stars this week and holds a top-2 slot on the ROSS Index Q3 2026, with builder interest tracking the current wave of MCP-compatible developer tooling.

**Build with it:** Install the `graphifyy` PyPI package and register it as a `/graphify` skill in Claude Code or Cursor to get graph-backed code search over your repo without any embedding pipeline.

## 5. gamedev-skills/awesome-gamedev-agent-skills

https://github.com/gamedev-skills/awesome-gamedev-agent-skills · ★ 17072 (+1898 this week) · agent-skills, awesome-list, bevy, claude-code, codex, cursor, game-dev, game-development, gamedev, gemini-cli, github-copilot, godot, godot-engine, kiro, phaser, roblox, threejs, unity, unity3d, unreal

**What it does:** A collection of 82 game-development skills for AI coding agents (Claude Code, Codex, Cursor, Gemini CLI) covering Godot, Unity, Unreal, Bevy, Phaser, three.js, Roblox, and five more engines, with a router skill that picks the right skill automatically and a Game Loop mode that turns a rough idea into a playable game through iterative playtests.

**Why now:** Version 3.0 shipped recently, introducing Game Loop as a new top-level feature, and the repo gained nearly 1,900 stars this week.

**Build with it:** Run `npx skills add gamedev-skills/awesome-gamedev-agent-skills -y` in your project folder, then add the router instruction to your `AGENTS.md` (or `CLAUDE.md`/`GEMINI.md`) so your agent automatically loads the correct engine skill on any game-dev prompt.

## 6. msitarzewski/agency-agents

https://github.com/msitarzewski/agency-agents · ★ 177172 (+1897 this week) · —

**What it does:** Agency-agents is a collection of AI agent personality files, each with a defined role, communication style, and deliverable focus, installable into Claude Code, Cursor, and Gemini CLI via shell scripts or a native desktop app.

**Why now:** The companion desktop app at agencyagents.app just launched with one-click install support across macOS, Linux, and Windows, replacing the previous manual file-copying workflow.

**Build with it:** Run `./scripts/install.sh --tool cursor` to drop the full agent roster into Cursor and start delegating scoped tasks to role-specific agents immediately.

## 7. doorlessai/stickman-video-director <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/doorlessai/stickman-video-director · ★ 13041 (+1379 this week) · agent-skills, ai-animation-generator, ai-video-production, animation, claude-code, claude-skills, codex-skill, content-creation, creator-tools, explainer-video, faceless-youtube, generative-ai, stick-figure, stickman, storytelling, text-to-video, tiktok, video-generation, youtube-automation, youtube-shorts

**What it does:** Stickman Video Director is a Python agent skill for Claude Code, Codex, and similar tools that converts a text script into a finished animated stickman video with voiceover, captions, and sound effects across 20-plus visual styles.

**Why now:** The repo gained 1,379 stars this week as the project surfaced across YouTube-automation and TikTok communities interested in faceless-channel workflows.

**Build with it:** Point Claude Code at the skill, send a single prompt with your script, and pipe the output into a scheduled GitHub Actions job to publish daily Shorts without manual editing.

## 8. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 111542 (+9182 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework by HeyGen that converts HTML, CSS, JavaScript, and media into deterministic MP4 videos, with an AI editor layer that accepts natural-language edits via Claude Code, Codex, or Cursor.

**Why now:** The repo gained over 9,000 stars this week, reflecting sharp builder interest in HTML-to-video pipelines and agent-driven video generation.

**Build with it:** Point Claude Code at a HyperFrames project using its agent-skills integration, prompt it to generate a short product demo video, then render locally with the CLI to validate the HTML-to-MP4 pipeline.

## 9. mattpocock/skills

https://github.com/mattpocock/skills · ★ 354594 (+7941 this week) · —

**What it does:** A set of small, composable agent skills for Claude Code, Codex, Copilot, and other AI coding agents, built to encode real engineering workflows rather than hand full project control to the agent.

**Why now:** The repo crossed 354,000 stars with nearly 8,000 added this week, as developers look for structured agent workflows beyond open-ended approaches like BMAD and Spec-Kit.

**Build with it:** Install via `claude plugin install mattpocock-skills@claude-plugins-official`, then run `/setup-matt-pocock-skills` in your repo to wire up issue-tracker integration and triage labels for the `/triage` skill.

## 10. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 107688 (+7931 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents (ACP being a standard protocol for agent interoperability) on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained nearly 8,000 stars this week as builder attention around multi-agent orchestration continues to climb.

**Build with it:** Install via `npx t3@latest`, connect an existing Claude Code or Codex login, and use the Git worktree-per-thread feature to run isolated agent experiments without touching your main branch.
