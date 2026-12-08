# Skill Tastemakers — Daily Brief — 2026-12-07

_Ranking: delta_7d · 10 repos · generated 2026-12-08T04:15:51.614Z_


## 1. DietrichGebert/ponytail

https://github.com/DietrichGebert/ponytail · ★ 206734 (+5329 this week) · agent-skills, ai-agents, claude, claude-code, claude-code-plugin, cursor-rules, developer-tools, llm, prompt-engineering, yagni

**What it does:** Ponytail is an npm package that steers AI coding agents (Claude Code, Cursor, and others) toward YAGNI habits, cutting generated code by 53% and token usage by 45% while pushing test coverage of risky logic from 68% to 98%.

**Why now:** The project hit Hacker News this week and is gaining roughly 5,000 stars per week, putting it in active discussion among teams already running Claude Code in production.

**Build with it:** Drop `@dietrichgebert/ponytail` into an existing Claude Code project and benchmark it against your own task set to measure real code-reduction gains on your codebase.

## 2. obra/superpowers

https://github.com/obra/superpowers · ★ 334540 (+4714 this week) · ai, brainstorming, coding, obra, sdlc, skills, subagent-driven-development, superpowers

**What it does:** Superpowers is a shell-based plugin for coding agents (Claude Code, Codex, Cursor, and others) that enforces a spec-first, TDD, subagent-driven development workflow without manual prompting.

**Why now:** Competing skill-suite projects like JDS and Arxitect are landing on Hacker News this week, a signal that structured AI coding behavior is becoming a real category builders are evaluating.

**Build with it:** Install the plugin into Claude Code via `/plugin install superpowers@claude-plugins-official` and let the spec-capture and subagent loop run autonomously on your next feature branch.

## 3. erkamyaman/rust-anything

https://github.com/erkamyaman/rust-anything · ★ 15001 (+3465 this week) · agent-skills, claude-code, cli, code-migration, codex, ffi, golang, java, javascript, mcp, migration, napi, performance, porting, pyo3, python, rewrite, ruby, rust, typescript

**What it does:** Rust Anything records every input and output of a function in your existing TypeScript, Python, Go, or other supported codebase, hands the recorded behavior to a coding agent that rewrites it in Rust, then blocks the port from merging until every recorded case matches byte-for-byte.

**Why now:** The project hit Hacker News this week alongside a 3,465-star spike, surfacing it as the top Rust repository of the day and week in a thread specifically about porting codebases to Rust with AI agents.

**Build with it:** Run `rust-anything go` on a single function in an existing Node.js or Python project, let Claude Code or Codex write the Rust replacement, then run `gate` to verify behavioral parity before merging.

## 4. google-labs-code/stitch-skills

https://github.com/google-labs-code/stitch-skills · ★ 17223 (+2973 this week) · —

**What it does:** `stitch-skills` is a TypeScript library of agent skills and plugins for Google Stitch, following the Agent Skills open standard, and it works with Claude Code, Cursor, Codex, and GitHub Copilot through the Stitch MCP server, which is a protocol layer that lets agents call external tools.

**Why now:** The repo gained nearly 3,000 stars this week, a sharp spike tied to builder interest in Google Stitch's MCP integration surface.

**Build with it:** Add the Stitch MCP server to your Claude Code config with `claude mcp add --transport http stitch https://stitch.googleapis.com/mcp --header "X-Goog-Api-Key: YOUR_KEY" --scope user`, then paste the quick-start prompt to auto-install all skills globally.

## 5. stablyai/orca

https://github.com/stablyai/orca · ★ 163949 (+18941 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is a desktop, mobile, and remote IDE that runs fleets of AI coding bots (Claude Code, Codex, Grok) across parallel workspaces, with orchestration, Slack/Linear/GitHub triggers, and a chat-or-terminal interface.

**Why now:** The repo gained nearly 19,000 stars this week, the fastest growth among projects in this space right now, which makes this a good moment to evaluate it before the ecosystem around it solidifies.

**Build with it:** Connect the Slack bot integration to an existing repo, point it at your Claude Code subscription, and run a scoped bug fix end-to-end to test the full bots-to-pull-request workflow.

## 6. paperclipai/paperclip

https://github.com/paperclipai/paperclip · ★ 120290 (+2098 this week) · acpx, agent-orchestration, agent-skills, agentic-ai, ai-agents, ai-engineering, ai-governance, ai-tools, autonomous-agents, claude, claude-code, claude-skills, codex, hermes, llm, mcp, multi-agent, openclaw, project-management, workflow-automation

**What it does:** Paperclip is an open-source Node.js server with a React UI that lets you assemble a team of AI agents (CEO, engineers, marketers, any provider), assign a business goal, set budgets, and monitor tasks and costs from one dashboard.

**Why now:** The repo gained over 2,000 stars this week as multi-agent orchestration tools converge on similar workflows, and Paperclip is positioning itself as a provider-agnostic control layer across Claude Code, Codex, and others.

**Build with it:** Register an existing Claude Code or Codex agent in Paperclip's agent roster, assign it a scoped goal, and use the dashboard's budget controls to cap spend before running your first autonomous task.

## 7. morluto/rea

https://github.com/morluto/rea · ★ 492700 (+9442 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit, where MCP is a protocol that lets AI agents call external tools, that connects coding agents to inspection tools for native binaries, JavaScript and Electron apps, .NET assemblies, and websites without source code, returning findings with supporting evidence.

**Why now:** The repo is gaining roughly 9,400 stars this week, the sharpest growth spike in the reverse-engineering tooling space right now.

**Build with it:** Install the `rea-agents` npm package and wire it into your Claude Code or MCP-compatible agent to let it call REA's inspection tools directly during a session.

## 8. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 92588 (+8749 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane from the team behind T3 Stack that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained nearly 9,000 stars this week, tied to its public launch and multi-agent support landing in the same release.

**Build with it:** Install the `t3` CLI via the one-liner, sign into an existing Claude Code or Codex session, and use the ACP provider config to route agent tasks to your own custom agent endpoint.

## 9. xikhar/papercraft <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/xikhar/papercraft · ★ 3765 (+1237 this week) · —

**What it does:** Papercraft is an agent skill that gives Claude Code, Cursor, and similar tools a complete method and library for building three.js scenes, web pages, and animations in a tilt-shift pop-up papercraft style, including structure types, hinge motion, layered print shaders, and a `capture.py` pipeline for rendering stills and MP4 clips at standard sizes.

**Why now:** The repo gained 1,237 stars this week, a sharp spike that puts it in active builder discussion right now.

**Build with it:** Run `npx skills add xikhar/papercraft`, prompt your agent to convert an existing landing page into a pop-up storybook scene, then use `capture.py --size reel` to export a 9:16 vertical clip ready for posting.

## 10. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 36423 (+7944 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** claude-bughunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, enterprise identity chains, and engagement scaffolding for authorized bug-hunting and red-team work.

**Why now:** The repo gained nearly 8,000 stars this week as Claude Code's plugin and skills system is seeing real traction as a surface for security tooling.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then run `/hunt` to scaffold an engagement folder and start testing against a target like OWASP Juice Shop with auto-loading vulnerability skills.
