# AI Tastemakers — Daily Brief — 2026-11-29

_Ranking: delta_7d · 10 repos · generated 2026-11-29T22:07:16.363Z_


## 1. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 83838 (+12437 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, Cursor, and other ACP-compatible coding agents on your machine and exposes them through a single unified interface across desktop, web, iOS, and Android.

**Why now:** The repo crossed 12,000 stars this week, a sharp spike that reflects growing builder appetite for orchestrating multiple coding agents on personal hardware without fragmenting across separate UIs.

**Build with it:** Install the `t3` CLI via the one-liner install script, sign into Claude Code or Codex, and use T3's Git worktree support to run parallel agent threads against separate branches without manual context switching.

## 2. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 28477 (+10943 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a skill bundle for Claude Code (Anthropic's AI coding tool) that loads 85 skills and 16 slash commands covering 24 vulnerability classes, enterprise identity attack chains, and 681 patterns drawn from disclosed HackerOne reports, turning Claude Code into a scoped bug-hunting and red-team assistant.

**Why now:** Nearly 11,000 stars this week signal that security practitioners are actively adopting Claude Code's skills system as a workflow layer for structured offensive work.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then run the `hunt` engagement scaffolder against an authorized target to test the 7-Question Gate triage flow on a real finding.

## 3. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 25679 (+9578 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted penetration testing platform where an LLM planner breaks goals into intents, worker agents execute them with real tools, and every finding is backed by captured HTTP traffic stored in linked asset and exploration graphs.

**Why now:** Nearly 10,000 stars this week reflect a surge of community attention around autonomous offensive security tooling running entirely on local infrastructure.

**Build with it:** Point ARTEX at a staging environment, configure an Ollama endpoint in `.env`, and use the argv-prefix scope rules to gate which commands run autonomously, giving you a local evidence-backed recon loop without sending data to a cloud LLM.

## 4. morluto/rea

https://github.com/morluto/rea · ★ 483258 (+9314 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is a Model Context Protocol (MCP) server, meaning it plugs AI agents into external tools, and in this case those tools inspect native binaries, JavaScript and Electron apps, .NET assemblies, and websites without requiring source code.

**Why now:** Roughly 9,000 new stars per week point to rapid builder experimentation around agent-driven reverse engineering, a workflow that becomes much more tractable when an agent can query a binary directly rather than waiting for a human to run a disassembler.

**Build with it:** Run `npx rea-agents setup` to wire REA into your agent as an MCP tool, then prompt it to inspect a competitor app's feature and return a working implementation for your own project.

## 5. career-ops-hq/career-ops

https://github.com/career-ops-hq/career-ops · ★ 85527 (+1335 this week) · agent-skills, ai-agent, ai-job-search, ats, career, career-ops, claude-code, claude-code-plugin, claude-plugin, cover-letter, cv, gemini-cli-extension, good-first-issue, interview-preparation, job-application, job-hunting, job-search, latex, open-source, resume

**What it does:** career-ops is a local AI agent that scores job listings against your CV, tailors your resume and cover letter for ATS filters, and tracks applications, stopping short of auto-submitting so you stay in control of what goes out.

**Why now:** The repo picked up 1,335 stars this week and recently shipped Claude Code plugin support alongside Gemini CLI extension support, making it usable inside two newly popular AI terminal workflows at the same time.

**Build with it:** Install it as a Claude Code plugin and point it at a job board URL to test its scoring and CV-tailoring pipeline against your own resume.

## 6. Folkbench/folkbench

https://github.com/Folkbench/folkbench · ★ 4425 (+1076 this week) · ai-coding, aider, api-gateway, api-relay, benchmark, claude, claude-code, codex, data-security, deepseek, developer-tools, gemini, gemini-cli, llm, llm-benchmark, model-evaluation, openai-api, opencode, rust, tauri

**What it does:** Folkbench is a ranking and benchmarking platform for AI API relay stations (third-party gateways that resell access to Claude, GPT, and Gemini) that tracks model quality degradation across providers, paired with a desktop app called Switch for routing Claude Code, Codex, and Gemini CLI requests through the top-ranked endpoints.

**Why now:** The repo crossed 1,000 stars this week alongside active relay-station sponsor onboarding and a public degradation-monitoring feed, reflecting developer frustration with unverifiable response quality from third-party API gateways.

**Build with it:** Point Claude Code or Gemini CLI at a top-ranked relay endpoint from the Folkbench rankings page, then use the Switch app to toggle between providers and confirm response quality against the platform's live probe results.

## 7. haydenschmitty/floorplan

https://github.com/haydenschmitty/floorplan · ★ 7247 (+1039 this week) · ai-coding, architecture-diagram, claude, claude-code, claude-code-plugin, codebase-visualization, codex, codex-plugin, developer-tools, onboarding, openai, vibe-coding

**What it does:** Floorplan is a Claude Code and Codex plugin that reads your codebase and generates an interactive, zoomable map where every file, component, and HTTP endpoint gets a plain-English label with connections drawn between them.

**Why now:** The repo crossed 1,000 stars this week and is trending on Trendshift, driven by builders who need a quick way to understand codebases that AI agents wrote or heavily modified.

**Build with it:** Install it as a Claude Code plugin and run it against an existing vibe-coded project to get a browsable map that shows which parts Claude touched after each session.

## 8. Ebony-Vinyl/dsh-our-free-model

https://github.com/Ebony-Vinyl/dsh-our-free-model · ★ 90615 (+6696 this week) · ai-agents, deepseek, deepseek-harness, developer-tools, dsh, dsh-plugin, free-model, llm, model-provider, openai-compatible

**What it does:** dsh-our-free-model is a zero-dependency plugin for DeepSeek Harness (dsh, a local LLM runner) that adds free-lane model access, including DeepSeek V4.1 Flash and Kimi K3, with no login, account, or API key required.

**Why now:** The repo hit number one on GitHub Trending for JavaScript the week of 2026-10-05 to 2026-10-11, picking up nearly 6,700 stars in seven days.

**Build with it:** Point any OpenAI-compatible local tool at the plugin's built-in Chat Completions gateway to route requests through the free lane without touching your own API quota.

## 9. ChromeDevTools/chrome-devtools-mcp

https://github.com/ChromeDevTools/chrome-devtools-mcp · ★ 59823 (+1000 this week) · browser, chrome, chrome-devtools, debugging, devtools, mcp, mcp-server, puppeteer

**What it does:** `chrome-devtools-mcp` is an MCP server that gives coding agents (Claude, Cursor, Copilot, and others) direct control over a live Chrome browser, covering Puppeteer-based automation alongside Chrome DevTools network inspection, screenshots, console logging, and performance tracing.

**Why now:** Roughly 1,000 new stars per week reflect MCP tooling becoming a standard layer in AI coding workflows, and browser control is one of the more immediately useful capabilities agents can gain through it.

**Build with it:** Add the one-line `npx -y chrome-devtools-mcp@latest` MCP server config to your Cursor or Claude setup and let your agent capture DevTools performance traces directly from a running page.

## 10. INK-Q/agy-fast <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/INK-Q/agy-fast · ★ 2694 (+986 this week) · ai-agent, ai-coding, antigravity, antigravity-cli, antigravity-ide, antigravity-plugins, coding-agent, context-optimization, developer-productivity, developer-tools, gemini, google-antigravity, latency-optimization, mcp, mcp-plugin, mcp-server, model-context-protocol, performance, plugin, token-optimization

**What it does:** `agy-fast` is a zero-dependency MCP plugin for Google Antigravity (an AI coding tool available as CLI, desktop app, and IDE extension) that batches searches, multi-file edits, and build checks into local calls, cutting LLM turns by 34%, billable token quota by 31%, and upload traffic by 40% without touching native diffs or UI.

**Why now:** Nearly 1,000 stars this week suggest developers adopting Google Antigravity are hitting latency and token-cost friction in multi-file agent workflows almost immediately and are looking for a drop-in fix.

**Build with it:** Run the one-command installer (`curl -fsSL .../install.sh | sh`) to place `agy-fast` into `~/.gemini/config/plugins/agy-fast` and measure turn-count reduction on your existing Antigravity coding sessions.
