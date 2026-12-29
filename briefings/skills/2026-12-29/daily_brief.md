# Skill Tastemakers — Daily Brief — 2026-12-29

_Ranking: delta_7d · 10 repos · generated 2026-12-29T21:49:17.307Z_


## 1. stablyai/orca

https://github.com/stablyai/orca · ★ 222824 (+18155 this week) · ade, agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of AI bots powered by your own Claude Code, Codex, or Grok subscriptions across desktop, mobile, and remote runtimes, with orchestration, Slack/Linear/GitHub triggers, and git worktree-based parallel workspaces.

**Why now:** An HN "Show HN" thread this week framed it as an open-source alternative combining agent orchestration with terminal-style UX, putting it in front of builders evaluating self-hosted stacks.

**Build with it:** Connect a Slack bot trigger to an existing repo and let Orca dispatch Claude Code workers in isolated worktrees to handle inbound bug-fix requests, then review the resulting diff in the Orca desktop UI.

## 2. anthropics/skills

https://github.com/anthropics/skills · ★ 213487 (+2607 this week) · agent-skills

**What it does:** Anthropic's skills repo is a collection of self-contained folders, each with a SKILL.md file, that Claude loads dynamically to handle specialized tasks like document creation, web app testing, and MCP server generation.

**Why now:** A PromptArmor writeup this week exposed backdoored skills defeating Anthropic's skill scanner, making this the right moment to study the official reference implementations before shipping any custom skills of your own.

**Build with it:** Run `/plugin marketplace add anthropics/skills` in Claude Code, then install `document-skills` to get the production `docx`, `pdf`, `pptx`, and `xlsx` skill implementations as a concrete reference for authoring your own SKILL.md files.

## 3. career-ops-hq/career-ops

https://github.com/career-ops-hq/career-ops · ★ 91582 (+1492 this week) · agent-skills, ai-agent, ai-job-search, ats, career-ops, claude-code, claude-code-plugin, claude-plugin, cover-letter, gemini-cli-extension, good-first-issue, interview-preparation, job-application, job-board, job-hunting, job-search, job-search-tools, mcp, open-source, resume

**What it does:** career-ops is a local AI job search agent that scores job listings 1-5 against your CV, tailors an ATS-friendly resume and cover letter, and tracks applications, with a shared map of millions of postings from tens of thousands of companies.

**Why now:** Version 2.0 just shipped with the career-ops Map feature, and the team has an open discussion thread actively soliciting bug reports, so this is a good moment to test edge cases and influence the roadmap.

**Build with it:** Wire it into Claude Code as a plugin using the existing claude-code-plugin integration, then point it at your own employer registry entries to run scored scans against a filtered company list.

## 4. Vincentwei1021/video-shotcraft

https://github.com/Vincentwei1021/video-shotcraft · ★ 29829 (+1399 this week) · agent-skills, ai-agents, ai-video, claude-code, claude-code-skills, claude-skills, codex, motion-design, motion-graphics, product-video, promo-video, remotion, video-generation, video-production

**What it does:** video-shotcraft is a Claude Code and Codex agent skill that screenshots your real product pages, picks from 124 shot recipe cards, animates everything with Remotion (a code-driven video library), syncs to a beat, and renders a finished MP4 with sound design.

**Why now:** The 2026-10 shot library refresh just landed, trimming 216 demos down to 150 curated shots with new Gallery previews and updated branding.

**Build with it:** Point the agent at your product URL and use the SKILL.md config to generate a Remotion-animated promo, then open the delivered draft in Motion Workbench to trim shots in the browser.

## 5. nextlevelbuilder/ui-ux-pro-max-skill

https://github.com/nextlevelbuilder/ui-ux-pro-max-skill · ★ 175724 (+8572 this week) · ai-skills, antigravity, claude, claude-code, codex, command-line, copilot, cursor-ai, html5, kiro, landing-page, mobile-ui, qoder, react, tailwindcss, trae, ui-design, uikit, windsurf-ai

**What it does:** UI UX Pro Max is a Python-based AI skill that injects 194 reasoning rules and 80 searchable UI styles into coding assistants like Cursor, Claude Code, and Windsurf to steer them toward professional UI/UX output.

**Why now:** The repo gained over 8,500 stars this week, a sharp signal that developers are actively looking for ways to get better frontend design output from AI coding tools.

**Build with it:** Install the `ui-ux-pro-max-cli` npm package and wire the skill into your Cursor or Windsurf project config to get structured UI style guidance on every generation call.

## 6. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 116957 (+8270 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,000 stars this week as Claude Code and Codex mature into daily workflows and builders start wanting one place to coordinate multiple agents instead of juggling separate tools.

**Build with it:** Install the `t3` CLI via the one-liner, wire in an existing Claude Code or Codex session, then use the ACP provider config to route tasks between agents mid-thread without touching each tool's own interface.

## 7. morluto/rea

https://github.com/morluto/rea · ★ 515517 (+7737 this week) · agent-skills, ai, android, blood, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that lets coding agents inspect compiled software locally, returning disassembly, module relationships, and network traces from native binaries, APKs, or web recordings via Hopper, Ghidra, or IDA.

**Why now:** The repo crossed 515k stars with nearly 8k added this week, and evaluating it now makes sense before the ecosystem fragments into competing wrappers.

**Build with it:** Run `npx rea-agents setup`, point it at your agent's MCP config, and have the agent reverse engineer a closed binary to extract replicable logic for your own implementation.

## 8. EL4CTEO/blender-skills

https://github.com/EL4CTEO/blender-skills · ★ 8258 (+1154 this week) · 3d, agent-skills, ai-agents, blender, blender-python, bpy, claude-code, claude-skills, codex, game-assets, gemini-cli, godot, mcp, pbr, rigging, roblox, unity, unreal-engine

**What it does:** blender-skills packages 28 agent skills and 45 headless tools that let coding agents including Claude Code, Codex, Gemini CLI, and Cursor build scenes, rig characters, bake PBR materials, and verify GLB exports inside Blender 5.2/5.3 LTS without manual intervention.

**Why now:** The repo gained 1,154 stars this week, coinciding with Blender 5.3 LTS availability and native Gaussian splat support landing as a listed requirement in the README.

**Build with it:** Run `npx @el4cteo/blender-skills --project . --agent cursor --skills blender-core,blender-asset-qa` to drop game-asset modeling and QA workflows directly into a Cursor project.

## 9. shinyobjectz/raea <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/shinyobjectz/raea · ★ 7638 (+1127 this week) · 3d, agent-skills, ai-agents, ai-video, bevy, claude-code, game-engine, gpu, linux, macos, motion-design, motion-graphics, react, rust, typescript, video-editing, video-rendering, wgpu, windows

**What it does:** raea is a desktop rendering engine that takes React and TypeScript code written by an AI agent and renders videos, motion graphics, 3D scenes, and games on your local GPU using a Rust and Bevy backend.

**Why now:** The 0.1.6 release, out this week, added a Review tab with agent-connected comments, one-window export, and a 34% CPU reduction at rest, making it meaningfully more usable for iterative AI-driven production.

**Build with it:** Run the installer to drop agent skills into `~/.claude/skills`, then use Claude Code to write and render a raea scene directly from your terminal with no manual code setup.

## 10. Panniantong/Agent-Reach

https://github.com/Panniantong/Agent-Reach · ★ 130141 (+7177 this week) · agent-infrastructure, ai-agent, ai-search, automation, bilibili, claude-code, cli, cursor, free-api, llm-tools, mcp, python, reddit-scraper, twitter-scraper, web-scraper, xiaohongshu, youtube-transcript

**What it does:** Agent-Reach is a Python CLI and MCP server that lets AI agents read and search Twitter, Reddit, YouTube, GitHub, Bilibili, and XiaoHongShu without API fees.

**Why now:** The repo hit GitHub Trending number one this week, gaining over 7,000 stars in seven days across the agent tooling space.

**Build with it:** Wire it into Claude Code or Cursor as an MCP server to give your coding agent live access to Reddit threads and YouTube transcripts during research tasks.
