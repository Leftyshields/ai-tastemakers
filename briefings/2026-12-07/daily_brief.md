# AI Tastemakers — Daily Brief — 2026-12-07

_Ranking: delta_7d · 10 repos · generated 2026-12-08T04:13:47.662Z_


## 1. erkamyaman/rust-anything

https://github.com/erkamyaman/rust-anything · ★ 15000 (+3464 this week) · agent-skills, claude-code, cli, code-migration, codex, ffi, golang, java, javascript, mcp, migration, napi, performance, porting, pyo3, python, rewrite, ruby, rust, typescript

**What it does:** Rust Anything records the runtime behavior of an existing app written in TypeScript, JavaScript, Python, Go, Ruby, Java, C, or other supported languages, then blocks a Rust port from being declared complete until every recorded case produces byte-identical output.

**Why now:** The repo hit 15,000 stars with 3,464 added this week and ranked number one among Rust repositories on Trendshift for both the day and the week.

**Build with it:** Point `rust-anything go` at a single Python or TypeScript function, let your coding agent write the Rust replacement, and run `gate` to verify all recorded cases pass before swapping the caller.

## 2. addyosmani/agent-skills

https://github.com/addyosmani/agent-skills · ★ 123361 (+2027 this week) · agent-skills, antigravity, claude-code, codex, cursor, skills

**What it does:** `agent-skills` packages 26 slash-command-driven workflows, including spec, plan, build, test, review, and ship, so AI coding agents follow senior-engineer practices consistently across the full development lifecycle.

**Why now:** The repo gained over 2,000 stars this week as teams move to standardize how agents handle real engineering workflows.

**Build with it:** Run `npx skills add addyosmani/agent-skills` to install all 26 skills into Claude Code, Cursor, or Codex, then trigger `/build auto` to let the agent generate a plan and implement every task autonomously with per-task commits.

## 3. BitterSecurity/Decepticon <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/BitterSecurity/Decepticon · ★ 8644 (+1672 this week) · agent, ai, ai-penetration-testing, autonomous-exploit-testing, cybersecurity, generative-ai, hacking, langchain, langgraph, llm, pentest, pentesting

**What it does:** Decepticon is an autonomous red-team agent that runs a full CLI/TUI stack via Docker Compose, orchestrating LiteLLM, LangGraph, Neo4j, and sandboxed tooling to plan and execute penetration-testing workflows without manual step-by-step direction.

**Why now:** The repo gained 1,672 stars this week alongside an announced full Rust port and an upcoming desktop app for Windows, Linux, and macOS, making it worth tracking before patterns solidify.

**Build with it:** Run `decepticon onboard` to configure your LLM provider and API key, then point the agent at a CTF target or internal lab host to see how far autonomous recon and exploitation chains progress without human prompting.

## 4. Tracer-Cloud/opensre

https://github.com/Tracer-Cloud/opensre · ★ 18313 (+1629 this week) · alerting, ci-cd, cli, datadog, devops, gitlab-ci, grafana, incident-management, llm, observability, ollama, remediation, root-cause-analysis, site-reliability-engineering, slack

**What it does:** OpenSRE is a self-hosted CLI agent that reads a failed CI/CD run, traces the root cause, and opens a fix for review using your own LLM.

**Why now:** The repo gained over 1,600 stars this week as builder interest in AI-driven CI failure triage picks up sharply.

**Build with it:** Point OpenSRE at a failing GitHub Actions or GitLab CI run and let it generate a patch branch you can review before merging.

## 5. gamedev-skills/awesome-gamedev-agent-skills

https://github.com/gamedev-skills/awesome-gamedev-agent-skills · ★ 13842 (+1559 this week) · agent-skills, ai-agents, awesome-list, bevy, claude-code, codex, cursor, game-dev, game-development, gamedev, gemini-cli, github-copilot, godot, kiro, phaser, roblox, skills, threejs, unity, unreal

**What it does:** This repo provides 79 game-dev skills and a router that loads the right 2-3 skills automatically when you describe what you're building, covering Godot, Unity, Unreal, Roblox, three.js, Phaser, and 6 more engines.

**Why now:** The repo gained 1,559 stars this week as developers move to standardize AI coding agent workflows for game development.

**Build with it:** Run `npx skills add gamedev-skills/awesome-gamedev-agent-skills` in your project, describe your game task in natural language, and the router selects the matching engine and task skills before your agent writes code.

## 6. morluto/rea

https://github.com/morluto/rea · ★ 492698 (+9440 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit (MCP is a standard protocol for connecting AI agents to external tools) that lets AI coding agents inspect native binaries, JavaScript and Electron apps, .NET assemblies, and websites without source code, then returns evidence-backed explanations of how features work.

**Why now:** The repo is gaining roughly 9,440 stars this week, making it a live target for early integration before usage patterns solidify.

**Build with it:** Point your Claude Code or MCP-compatible agent at an Electron app you want to replicate a feature from, and use REA's npm package (`rea-agents`) to let the agent inspect, explain, and scaffold an implementation directly into your project.

## 7. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 92586 (+8748 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your local machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained nearly 9,000 stars this week, tied to the current surge in multi-agent coding workflows.

**Build with it:** Install the `t3` CLI via the one-liner, point it at an already-authenticated Claude Code or Codex install, and use the phone app to approve agent commands remotely over Tailscale or T3 Connect.

## 8. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 34272 (+8593 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is bound to captured HTTP traffic through a recording MITM proxy.

**Why now:** The repo gained over 8,500 stars this week as community interest in autonomous offensive security tooling accelerates.

**Build with it:** Point ARTEX at a staging environment, configure an Ollama endpoint in `.env` for a fully local setup, and use the approval-gate workflow to audit which tool invocations the planner dispatches before they execute.

## 9. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 36421 (+7944 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, plus enterprise identity attack chains for platforms like M365/Entra, Okta, and vCenter.

**Why now:** The repo gained nearly 8,000 stars this week as Claude Code's plugin and skills system becomes a serious surface for security tooling.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then use the `hunt` engagement scaffolder to generate scoped folder structures and trigger per-class detection patterns against a target like OWASP Juice Shop.

## 10. pierridotite/mobile-agent-testers <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/pierridotite/mobile-agent-testers · ★ 4001 (+1188 this week) · accessibility-testing, ai-agents, ai-testing, android, android-emulator, claude, claude-code, e2e-testing, exploratory-testing, expo, flutter, github-actions, ios, ios-simulator, llm, mobile-testing, qa, react-native, test-automation, ui-testing

**What it does:** Runs up to 20 Claude Code agents in parallel, each with its own iOS Simulator or Android emulator on GitHub Actions, to explore your mobile app as a persona and file bug reports with screenshots across Flutter, React Native, Expo, and native iOS/Android.

**Why now:** The repo gained 1,188 stars this week and ships a full recorded demo of 20 phones testing LocalSend simultaneously across 14 languages, giving builders a concrete reference run to compare against.

**Build with it:** Fork the repo, drop your app's repo URL into the workflow config, and let the included `personas.json` drive 20 locale- and accessibility-varied testers against your next pull request at roughly $0.15-$0.55 per device.
