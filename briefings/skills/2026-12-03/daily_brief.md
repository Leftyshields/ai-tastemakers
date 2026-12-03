# Skill Tastemakers — Daily Brief — 2026-12-03

_Ranking: delta_7d · 10 repos · generated 2026-12-03T20:50:44.277Z_


## 1. cathrynlavery/diagram-design

https://github.com/cathrynlavery/diagram-design · ★ 78508 (+5513 this week) · agent-skills, claude-code, codex, data-visualization, diagrams, drawio, mermaid, svg

**What it does:** This agent skill converts plain-language prompts into self-contained HTML+SVG diagrams across 54 types, with no external dependencies and brand-matched styling pulled from your site.

**Why now:** The repo crossed 78,000 stars with 5,500 added this week, and HN threads flagged it as a standout open-source diagram skill for AI coding agents.

**Build with it:** Run `npx skills add cathrynlavery/diagram-design` in a Cursor or Claude Code project, prompt your agent to generate an architecture diagram, and open the output `.html` file directly in a browser.

## 2. yetone/magpie

https://github.com/yetone/magpie · ★ 45316 (+3843 this week) · ai-agents, chatgpt, claude, claude-code, codex, deepseek, gemini-cli, github-copilot, glm, kimi, linux, llm, llm-gateway, macos, windows

**What it does:** Magpie is a local gateway that pools multiple AI subscriptions, including Claude, ChatGPT, Copilot, GLM, and Kimi, into one endpoint so any coding agent can draw from any plan and fall back to the next when one runs out.

**Why now:** The project hit HN this week as builders increasingly juggle overlapping Claude Code and Codex subscriptions and need a single place to manage quota across both.

**Build with it:** Point Claude Code at Magpie's local gateway as its base URL, add your ChatGPT Pro and Kimi Code credentials once, and Claude Code will consume both plans without per-agent config changes.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 154039 (+16106 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE for running a coordinated fleet of AI coding bots, including Claude Code, Codex, and Grok, across local or remote machines, with Slack, Linear, and GitHub triggers and a parallel workspace orchestration layer.

**Why now:** The project surfaced on HN this week as an open-source "Conductor plus Ghostty" combo, drawing early community attention to its terminal-native approach to multi-agent orchestration.

**Build with it:** Connect the Slack bot integration to an existing repo, point it at your Claude Code subscription, and let it field bug-fix requests and open pull requests without leaving your current workflow.

## 4. EL4CTEO/blender-skills

https://github.com/EL4CTEO/blender-skills · ★ 4648 (+1737 this week) · 3d, agent-skills, ai-agents, blender, blender-python, bpy, claude-code, claude-skills, codex, game-assets, gemini-cli, godot, mcp, pbr, rigging, roblox, unity, unreal-engine

**What it does:** EL4CTEO/blender-skills packages 28 tested Blender workflows, covering modeling, rigging, animation, PBR materials, export pipelines, and QA, as agent skills that Claude Code, Codex, Gemini CLI, Copilot, and Cursor can call directly against Blender 5.2 LTS or newer.

**Why now:** The repo gained 1,737 stars this week, coinciding with Blender 5.3 verification and the growing adoption of agent skill registries by Claude Code and Codex as first-class plugin surfaces.

**Build with it:** Run `npx @el4cteo/blender-skills --project . --skills blender-export-pipelines` to drop Roblox, Unity, Unreal, and Godot export logic into your project and let your agent handle format-specific FBX and USD output without manual bpy scripting.

## 5. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 34312 (+11367 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, enterprise identity chains, and red-team workflows directly into Claude Code's context.

**Why now:** The repo gained over 11,000 stars this week, a signal that builders are treating Claude Code's plugin and skills system as a serious surface for security tooling.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then use the `triage-validation` skill's 7-Question Gate on a live bug-bounty target to validate severity and VRT mapping before writing a report.

## 6. citrolabs/ego-lite

https://github.com/citrolabs/ego-lite · ★ 26099 (+1590 this week) · agent-skills, ai-agent, automation, browser, browser-automation, claude-code, codex, hermes-agent, skills, skills-sh

**What it does:** ego lite is a browser that runs AI agent web automation tasks in isolated "Spaces" alongside your own session, sharing your real logins and cookies via the `ego-browser` package without handing over control of the browser.

**Why now:** The repo gained 1,590 stars this week and sits in the GitHub trending charts, with Claude Code and Codex listed as topics, making it a timely integration point for agent-driven browser workflows.

**Build with it:** Point an existing browser-use or Claude Code agent at `ego-browser` instead of a headless Chromium instance to get authenticated sessions without any manual login replay.

## 7. coreyhaines31/marketingskills

https://github.com/coreyhaines31/marketingskills · ★ 64196 (+1555 this week) · agent-skills, ai-agents, ai-seo, claude, claude-code, claude-code-plugin, claude-skills, codex, content-marketing, conversion-rate-optimization, copywriting, cursor, email-marketing, generative-engine-optimization, growth-marketing, marketing, marketing-automation, saas-marketing, seo, skill-md

**What it does:** A collection of skill-md files for AI coding agents, including Claude Code, Cursor, Codex, and Windsurf, covering CRO, copywriting, SEO, analytics, and growth engineering tasks.

**Why now:** The repo pulled over 1,500 stars this week, a sign that technical marketers are moving quickly toward agent-driven workflows and treating skill registries as a shortcut.

**Build with it:** Follow the guided tool connection workflow in `tools/SETUP.md` to wire up scoped credentials and get a first read-only result from your marketing accounts inside a coding agent session.

## 8. morluto/rea

https://github.com/morluto/rea · ★ 488414 (+9979 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP server (a local tool-calling endpoint for AI agents) that connects agents to reverse engineering tools, letting them analyze app behavior, disassemble native binaries, and inspect runtime state across Android, Linux, and other targets.

**Why now:** The repo gained roughly 10,000 stars this week, a sharp enough spike that it is worth evaluating before the ecosystem around agent-driven reverse engineering fragments into competing standards.

**Build with it:** Run `npx rea-agents setup` to wire REA into a Claude Code or MCP-compatible agent, then point it at a binary to extract feature logic you want to replicate.

## 9. get-bb/bb <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/get-bb/bb · ★ 6385 (+1473 this week) · ade, agent-ide, claude-code, codex, devtools, ide

**What it does:** bb is an agentic IDE that can control and automate itself through a desktop app, web app, CLI, and HTTP API, running work in threads you can steer live or hand off to another agent.

**Why now:** The repo gained 1,473 stars this week, reflecting a broader spike in builder interest around self-modifying agentic tooling that can be driven programmatically.

**Build with it:** Install the CLI via Settings and pipe bb into your existing shell scripts to automate code-review threads against your repo without leaving your current workflow.

## 10. dickwu/apple-design-skill <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/dickwu/apple-design-skill · ★ 5250 (+1400 this week) · apple-hig, claude-code, codex, cursor, design-system, electron, flutter, liquid-glass, tauri, ui-ux

**What it does:** apple-design-skill is an agent skill that audits mobile and desktop UI against 123 scraped Apple HIG pages, translating Apple design conventions into framework-specific guidance for Flutter, React Native, Tauri, Electron, SwiftUI, UIKit, and AppKit.

**Why now:** The skill explicitly covers Liquid Glass and Apple's eight design principles reintroduced in June 2026, making it directly relevant to builders catching up with Apple's current design language before App Review.

**Build with it:** Run `npx skills add dickwu/apple-design-skill` in your project, then ask your agent to audit your checkout flow against App Review requirements before submission.
