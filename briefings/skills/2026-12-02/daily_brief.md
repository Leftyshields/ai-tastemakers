# Skill Tastemakers — Daily Brief — 2026-12-02

_Ranking: delta_7d · 10 repos · generated 2026-12-02T13:04:59.386Z_


## 1. affaan-m/ECC

https://github.com/affaan-m/ECC · ★ 314939 (+4736 this week) · ai-agents, anthropic, claude, claude-code, developer-tools, llm, mcp, productivity

**What it does:** ECC is a configuration layer that adds skills, memory, security, and research-first workflows on top of AI coding agents like Claude Code, Codex, Cursor, and Opencode, acting as what its author calls "the operating system for AI harnesses."

**Why now:** The project surfaced on Hacker News this week at a moment when builders are actively hunting for ways to bring structure to agent configuration across multiple tools.

**Build with it:** Install the `ecc-universal` npm package and drop ECC's config into an existing Claude Code project to pick up its memory and instinct layers without touching your current coding workflow.

## 2. emilkowalski/skills

https://github.com/emilkowalski/skills · ★ 62047 (+2751 this week) · agent-skills, animation, claude-code, codex, cursor, design-engineering

**What it does:** A collection of AI agent skills from Emil Kowalski, a designer known for polished UI work, that teach coding agents concrete rules around animation: easing curves, choreography, performance, and when to cut motion entirely.

**Why now:** The repo pulled in roughly 2,751 stars this week, driven by Claude Code's plugin support making these skills installable in one command and a broader builder interest in giving agents better aesthetic judgment.

**Build with it:** Run `npx skills@latest add emilkowalski/skills` in an existing project, then prompt your agent with `/emil:review-animations` to get a strict audit of your animation code against Emil's rules.

## 3. nexu-io/openmotion

https://github.com/nexu-io/openmotion · ★ 18276 (+2262 this week) · agent-skills, ai, ai-agents, animation, claude-code, codex, deepseek-harness, dsh, dsh-plugin, ffmpeg, generative-ai, html, javascript, local-first, mcp, motion-graphics, openmotion, typescript, video-editing, video-generation

**What it does:** OpenMotion is an open-source agentic video studio that takes a reference video and recreates it with your brand kit, using HTML-coded shots and a Markdown-based format called Motion.md to define timing and transitions, then renders an MP4.

**Why now:** The repo gained 2,262 stars this week as developer interest in agentic video tooling spikes and competing closed tools tighten API access.

**Build with it:** Point your Claude Code or Codex setup at a reference social video, let the agent generate a Motion.md breakdown, edit shot timing in the Studio timeline, and export a branded MP4 without opening a separate editing tool.

## 4. stablyai/orca

https://github.com/stablyai/orca · ★ 150800 (+14756 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is a desktop, mobile, and remote IDE for running fleets of AI agents, including Claude Code, Codex, and Grok, across parallel workspaces, with Slack, Linear, and GitHub integrations that can open PRs and surface blockers without human babysitting.

**Why now:** The repo gained roughly 14,700 stars this week, tied to its public launch and the downloadable release going live at orca.dev.

**Build with it:** Connect the Slack bot to a repo, assign it a bug ticket, and let it run Claude Code in an isolated worktree until it posts a pull request back to the channel.

## 5. Panniantong/Agent-Reach

https://github.com/Panniantong/Agent-Reach · ★ 116627 (+2114 this week) · agent-infrastructure, ai-agent, ai-search, automation, bilibili, claude-code, cli, cursor, free-api, llm-tools, mcp, python, reddit-scraper, twitter-scraper, web-scraper, xiaohongshu, youtube-transcript

**What it does:** Agent Reach is a Python CLI that gives AI agents, including Claude Code, Cursor, and Codex, the ability to search and read gated or hard-to-scrape platforms, covering X, Reddit, YouTube, Bilibili, XiaoHongshu, GitHub, and V2EX, without API fees.

**Why now:** The repo hit the Trendshift GitHub Trending number-one slot this week and added over 2,000 stars as developers actively wire it into agent workflows.

**Build with it:** Run `agent-reach channels` to see available sources, then pipe `agent-reach youtube transcript <url>` directly into a Claude Code session to give your agent clean, structured video content without any API key setup.

## 6. DeadInternetStudios/100x-engineer-skill <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/DeadInternetStudios/100x-engineer-skill · ★ 3478 (+1752 this week) · agent-skills, ai-agents, claude-code, codex, cursor, formal-verification

**What it does:** 100x is a JavaScript agent skill for Claude Code, Cursor, and Codex that breaks a prompt into small blocks, formally verifies each block, then checks that the blocks work together before shipping.

**Why now:** The repo gained 1,752 stars this week and hit the number-one trending agent skill slot on Upstar, drawing builder attention at a moment when formal verification in agentic coding workflows is gaining serious interest.

**Build with it:** Point your existing Claude Code or Cursor setup at the skill, give it a single feature prompt, and let it run the formal-verification pass before you open a PR.

## 7. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 32538 (+11113 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, enterprise identity attack matrices, and Burp MCP integration for authorized bug-hunting and red-team work.

**Why now:** The repo gained over 11,000 stars this week as Claude Code's plugin and skills system becomes a real surface for security tooling, with builders packaging entire offensive-security workflows as installable skill sets.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then run the `hunt` engagement scaffolder against a target like OWASP Juice Shop to validate the full skill-load and triage workflow without touching production systems.

## 8. morluto/rea

https://github.com/morluto/rea · ★ 486811 (+9733 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP server, a lightweight protocol for wiring tools into AI agents, that connects agents to reverse engineering tools so you can analyze app behavior down to native binaries across macOS, Windows, and Linux.

**Why now:** The repo gained nearly 10,000 stars this week, reflecting fast-growing community interest in giving agents direct access to low-level binary analysis.

**Build with it:** Run `npx rea-agents setup` to wire REA into your MCP-compatible client, then point it at a binary to start querying its behavior through your agent.

## 9. patch-gg/pixelfx

https://github.com/patch-gg/pixelfx · ★ 10493 (+1440 this week) · agent-skills, animation, canvas, claude-code-plugin, gamedev, pixel-art, sprite-sheet, vfx

**What it does:** pixelfx is a library of 244 self-contained JavaScript pixel art effects, covering fire, lightning, melee, weather, UI, and more, that run on canvas, export sprite sheets, and include a Claude Code skill to generate new effects through an iterative draft-render-refine loop.

**Why now:** The repo gained 1,440 stars this week, coinciding with visible traction around Claude Code skills as a workflow pattern for creative code generation.

**Build with it:** Drop a single effect file from `src/fx/<category>/<name>.js` into a browser canvas game and use the bundled Claude Code skill to iterate on its visuals without leaving your editor.

## 10. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 86902 (+9504 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, Cursor, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 9,500 stars this week, tied to its public launch and app store availability on both iOS and Android.

**Build with it:** Install the `t3` CLI via the one-line curl script, sign into Claude Code or Codex, and use T3's Git worktree support to run agent threads in isolated branches and merge via the built-in diff-and-PR flow.
