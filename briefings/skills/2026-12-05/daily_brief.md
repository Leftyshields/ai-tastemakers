# Skill Tastemakers — Daily Brief — 2026-12-05

_Ranking: delta_7d · 10 repos · generated 2026-12-05T22:17:01.766Z_


## 1. heydamir/unslop

https://github.com/heydamir/unslop · ★ 26536 (+3453 this week) · —

**What it does:** unslop is a Claude Code/Codex plugin that audits AI-generated UI for common visual slop (gradients, emoji labels, uneven spacing) and rewrites it pass by pass into a cleaner designed interface, working across Next.js, React, Vue, Svelte, Tailwind, and plain HTML.

**Why now:** The repo picked up 3,453 stars this week, tracking closely with the Unslopping series Damir Sokolovsky launched on X, which surfaced concrete demand for automated UI cleanup as vibe-coded projects multiply.

**Build with it:** Install via `claude plugin install unslop --marketplace heydamir/unslop`, point it at a live URL with `/unslop the hero of https://yoursite.com`, and review a direction proposal before any edits land.

## 2. tt-a1i/archify

https://github.com/tt-a1i/archify · ★ 103657 (+2446 this week) · agent-skills, ai-agents, architecture-diagram, claude-code, claude-skills, code-analysis, codex, coding-agents, deepseek-harness, developer-tools, diagrams, diagrams-as-code, dsh-plugin, flowchart, llm, mermaid, opencode, software-architecture, system-design, visualization

**What it does:** Archify is a JavaScript agent skill that takes any idea, codebase, or plan and converts it into interactive HTML diagrams across 10 diagram types, including architecture overviews, PR walkthroughs, and story videos with 1080p export.

**Why now:** The project surfaced on Hacker News this week while crossing 103K GitHub stars, and 130K+ installs on skills.sh show it spreading fast across Claude Code, Codex, and Cursor workflows.

**Build with it:** Install Archify as an agent skill in Claude Code and invoke it on a pull request to get an interactive HTML walkthrough of the diff.

## 3. JuneYaooo/rea-video

https://github.com/JuneYaooo/rea-video · ★ 16444 (+2221 this week) · agent-skills, ai-video, aigc-detection, claude-code, codex, ffmpeg, prompt-engineering, remotion, reverse-engineering, short-video, shot-detection, subtitles, video-analysis, video-breakdown, video-editing, video-generation, videomd, vlm

**What it does:** rea-video is a Python CLI that breaks any video down shot by shot, classifies each shot as filmed, AI-generated, or code-rendered, and outputs a layered VIDEO.md breakdown plus a human-readable HTML report.

**Why now:** The project hit Hacker News this week and gained over 2,000 stars in a single week, coinciding with rising builder interest in detecting AI-generated video content.

**Build with it:** Install it as a Claude Code plugin via `claude plugin install rea-video@rea-video`, then point it at a local video file to get a structured VIDEO.md your agent can query shot by shot.

## 4. stablyai/orca

https://github.com/stablyai/orca · ★ 158159 (+14481 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE for running a fleet of coding bots (Claude Code, Codex, Grok) across local or remote machines, with orchestration, parallel workspaces, and Slack, Linear, and GitHub triggers built in.

**Why now:** The repo gained over 14,000 stars this week, a signal that builder interest in multi-agent orchestration workflows is accelerating fast.

**Build with it:** Connect a Slack bot integration via Orca Bots, point it at your existing Claude Code subscription, and have it file tested pull requests on GitHub without touching your local machine.

## 5. TauricResearch/TradingAgents <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/TauricResearch/TradingAgents · ★ 125450 (+1417 this week) · agent, finance, llm, multiagent, trading

**What it does:** TradingAgents is a CLI tool that runs multi-agent LLM workflows to answer finance research questions, citing every figure back to filings, financial statements, or news sources.

**Why now:** The repo gained over 1,400 stars this week, worth evaluating now before the ecosystem fragments into competing forks.

**Build with it:** Install via `npm i -g @tauric/tradingagents`, point it at your existing OpenAI or Anthropic key with `/model`, and pipe a specific earnings or macro question through it to validate sourced output quality against your own data.

## 6. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 35567 (+8339 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** claude-bughunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, plus enterprise identity and infrastructure attack chains for authorized red-team and bug-bounty work.

**Why now:** The repo gained 8,339 stars this week, reflecting a sharp rise in interest around AI-augmented offensive security tooling.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then describe a target surface in plain English to trigger the relevant hunt skill against a practice target like DVWA or OWASP Juice Shop.

## 7. morluto/rea

https://github.com/morluto/rea · ★ 490447 (+8332 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit (MCP is a standard protocol for connecting AI agents to external tools) that lets coding agents inspect native binaries, JavaScript and Electron apps, .NET assemblies, and websites without source code, then returns evidence-backed explanations of how features work.

**Why now:** The repo gained over 8,000 stars this week as builder interest in agent-driven reverse engineering workflows picks up.

**Build with it:** Install the `rea-agents` npm package into your Claude Code or MCP-compatible agent and point it at a closed binary to extract and replicate a specific feature in your own codebase.

## 8. ChromeDevTools/chrome-devtools-mcp

https://github.com/ChromeDevTools/chrome-devtools-mcp · ★ 60948 (+1240 this week) · browser, chrome, chrome-devtools, debugging, devtools, mcp, mcp-server, puppeteer

**What it does:** `chrome-devtools-mcp` is an MCP server that lets coding agents (Claude, Cursor, Copilot) control a live Chrome browser to run Puppeteer automation, capture network requests, take screenshots, and record performance traces with source-mapped stack traces.

**Why now:** The repo crossed 1,200 new stars this week, coinciding with broad adoption of MCP tooling across AI coding assistants.

**Build with it:** Drop the `npx -y chrome-devtools-mcp@latest` config into your MCP client's `mcpServers` block and prompt your agent to record a performance trace on a slow page, then read back the insights it surfaces.

## 9. qybaihe/bla

https://github.com/qybaihe/bla · ★ 8330 (+1179 this week) · adversarial-ai, ai-security, android-security, binary-protection, claude-code, codex, cursor, electron-security, gguf, ghidra, llm-security, mcp, mcp-server, obfuscation, python-security, reverse-engineering, safetensors, software-protection, webassembly

**What it does:** BLA (Blind LLM Agents) is an open-source MCP server and CLI that injects adversarial noise into your own software artifacts (JS/TS, Electron ASAR, WASM, Python, SQLite, GGUF/Safetensors, Android DEX) to poison, exhaust, and mislead AI reverse-engineering agents before they can extract meaningful structure from your code.

**Why now:** The repo is trending at number 5 on GitHub daily with 1,179 stars added this week, as autonomous coding agents like Claude Code, Codex, and Cursor increasingly double as capable reverse-engineering pipelines.

**Build with it:** Add BLA as an MCP server to your existing Claude Code or Cursor workspace and run its 31 defense tools against your release artifacts before shipping, using `npm i bla-agents` as the entry point.

## 10. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 90237 (+7344 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs coding agents (Claude Code, Codex, Grok Build, and others) on your local machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 7,000 stars this week, tied to its public launch and a cross-platform mobile approval workflow that lets you review and merge agent work from your phone.

**Build with it:** Install the `t3` CLI, wire it to an existing Claude Code or Codex login, and use the ACP provider config to route agent tasks from your phone mid-session without touching your desk.
