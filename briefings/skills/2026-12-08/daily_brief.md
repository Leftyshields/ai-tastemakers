# Skill Tastemakers — Daily Brief — 2026-12-08

_Ranking: delta_7d · 10 repos · generated 2026-12-08T08:09:52.079Z_


## 1. firecrawl/firecrawl

https://github.com/firecrawl/firecrawl · ★ 218111 (+5199 this week) · ai, ai-agents, ai-crawler, ai-scraping, ai-search, crawler, data-extraction, html-to-markdown, llm, markdown, scraper, scraping, web-crawler, web-data, web-data-extraction, web-scraper, web-scraping, web-search, webscraping

**What it does:** Firecrawl converts any webpage into clean Markdown or structured data, and ships a local MCP server plus REST API so agents can search, scrape, and interact with the web through a single key.

**Why now:** The team released an llms.txt generator that collapses full websites into one LLM-ready text file, which surfaced on Hacker News this week and shows active tooling being built on top of the core scraping layer.

**Build with it:** Point an MCP-compatible agent at the local server via `npx -y firecrawl-cli@latest`, feed it a target URL, and verify clean Markdown extraction with no API key or signup required.

## 2. stablyai/orca

https://github.com/stablyai/orca · ★ 164667 (+19659 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source IDE for running a fleet of coding agents, including Claude Code, Codex, and Grok using your own subscriptions, across parallel workspaces with orchestration, chat or terminal modes, and mobile access for async review.

**Why now:** A "Show HN: Open Source 'Conductor + Ghostty'" thread landed this week, pulling early community attention to its orchestration and terminal integration approach.

**Build with it:** Connect your existing Claude Code subscription, trigger a bot from Slack via Orca Bots, and have it open a pull request while you track progress from the mobile app.

## 3. EL4CTEO/fast-anything

https://github.com/EL4CTEO/fast-anything · ★ 6990 (+2104 this week) · agent-skills, ai-agents, claude-code, claude-code-plugin, codex, developer-tools, ffi, mcp, mcp-server, napi-rs, nodejs, optimization, performance, profiler, pyo3, python, rewrite-it-in-rust, ruby, rust, typescript

**What it does:** fast-anything profiles your app, finds the slowest functions, uses a coding agent (Claude or Codex) to port only those functions to Rust, then verifies correctness by replaying recorded real calls before swapping the Rust implementation in.

**Why now:** The project hit Hacker News this week with 215 points and 175 comments, pushing it past 2,100 stars in a week and making it an active discussion worth watching for performance tooling decisions.

**Build with it:** Run `fast-anything go --agent claude -- python app.py` against a compute-heavy Python script to get a ranked hotspot list, a generated Rust crate, and a verified drop-in replacement, all from one command.

## 4. addyosmani/agent-skills

https://github.com/addyosmani/agent-skills · ★ 123408 (+2074 this week) · agent-skills, antigravity, claude-code, codex, cursor, skills

**What it does:** agent-skills packages 26 slash-command-driven workflows, including `/spec`, `/plan`, `/build`, `/test`, `/review`, and `/ship`, that encode senior-engineering practices into AI coding agents across Claude Code, Cursor, Codex, and 70 or more other tools.

**Why now:** The repo gained over 2,000 stars this week on Trendshift as Claude Code's plugin ecosystem matures and teams look for reusable ways to standardize agent behavior.

**Build with it:** Run `npx skills add addyosmani/agent-skills` in any supported agent to install all 26 skills, then trigger `/build auto` to have the agent plan and implement a feature with per-task commits and test gates.

## 5. earendil-works/pi

https://github.com/earendil-works/pi · ★ 126155 (+1458 this week) · —

**What it does:** Pi is a minimal coding agent CLI and TypeScript SDK built around a unified LLM API and agent loop, extended through skills, prompt templates, and themes that ship as ordinary npm packages.

**Why now:** The repo gained roughly 1,458 stars this week, a sharp spike that tracks growing builder interest in self-hosted, composable agent tooling as an alternative to opinionated coding assistants.

**Build with it:** Write a Pi extension in TypeScript, publish it to npm as a Pi package, and load it into the agent loop with `pi` to add custom skills to your project workflow.

## 6. morluto/rea

https://github.com/morluto/rea · ★ 492920 (+9662 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that connects AI coding agents to static analysis tools for inspecting native binaries, Electron apps, .NET assemblies, and websites without access to source code.

**Why now:** The repo is gaining roughly 9,662 stars this week, a sharp spike in interest around using agents to drive reverse-engineering workflows rather than doing manual disassembly.

**Build with it:** Point your Claude Code or MCP-compatible agent at an app binary using the `rea-agents` npm package and prompt it to explain a specific feature, getting back disassembly evidence alongside a reusable implementation.

## 7. D4Vinci/Scrapling

https://github.com/D4Vinci/Scrapling · ★ 108472 (+1422 this week) · ai, ai-scraping, automation, crawler, crawling, crawling-python, data, data-extraction, mcp, mcp-server, playwright, python, scraping, selectors, stealth, web-scraper, web-scraping, web-scraping-python, webscraping, xpath

**What it does:** Scrapling is a Python web scraping framework covering static requests, full browser automation via Playwright, stealth crawling, and adaptive element re-location when page layouts change.

**Why now:** The repo gained over 1,400 stars this week and recently added MCP server support, making it directly usable as a tool inside AI agent workflows rather than just a standalone scraping library.

**Build with it:** Point an AI agent at Scrapling's published MCP server skill to give it live web scraping access without writing custom fetch or parse logic.

## 8. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 92795 (+8956 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained nearly 9,000 stars this week, coinciding with the broader push to orchestrate multiple competing coding agents from one surface without juggling separate terminals.

**Build with it:** Install the `t3` CLI via the one-liner, point it at an already-authenticated Claude Code or Codex install, and use the ACP provider config to route tasks between agents mid-thread without switching terminals.

## 9. pierridotite/mobile-agent-testers <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/pierridotite/mobile-agent-testers · ★ 4022 (+1209 this week) · accessibility-testing, ai-agents, ai-testing, android, android-emulator, claude, claude-code, e2e-testing, exploratory-testing, expo, flutter, github-actions, ios, ios-simulator, llm, mobile-testing, qa, react-native, test-automation, ui-testing

**What it does:** Runs up to 20 Claude Code agents in parallel on iOS Simulators and Android emulators via GitHub Actions, each playing a distinct persona covering locale, font size, and device type, to find broken flows, translation bugs, layout issues, and accessibility regressions with no test scripts required.

**Why now:** The repo gained over 1,200 stars this week and sits on the Python daily trending chart, so builder interest is spiking right now.

**Build with it:** Fork the repo, add your app's repo URL and a Claude API key to GitHub secrets, then trigger the included `tests.yml` workflow to get bug reports with screenshots across 20 devices for roughly $0.15 to $0.55 per device.

## 10. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 36497 (+8018 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, turning Claude Code into a bug-hunting and red-team operator that stays in scope.

**Why now:** The repo gained over 8,000 stars this week, tracking a sharp rise in interest around AI-augmented offensive security workflows.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then describe a target surface in plain English to trigger the relevant `hunt-*` skill and get detection patterns, payloads, and chain templates without manual invocation.
