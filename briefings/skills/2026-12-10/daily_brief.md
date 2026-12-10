# Skill Tastemakers — Daily Brief — 2026-12-10

_Ranking: delta_7d · 10 repos · generated 2026-12-10T08:06:46.367Z_


## 1. cloudflare/security-audit-skill

https://github.com/cloudflare/security-audit-skill · ★ 83850 (+54606 this week) · —

**What it does:** A coding-agent skill that audits a full codebase for security defects using a six-phase workflow of isolated sub-agents, with each finding independently verified and paired with an attack path, impact assessment, and suggested fix.

**Why now:** The repo hit the Hacker News front page this week with 213 points and 38 comments, exposing it as the single-repo origin of Cloudflare's fleet-wide vulnerability discovery harness.

**Build with it:** Copy the `skills/security-audit` directory into your OpenCode or Claude Code skills folder and run `security audit this codebase` to get a prioritized findings report against your own repo.

## 2. stablyai/orca

https://github.com/stablyai/orca · ★ 170771 (+19971 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of coding bots (Claude Code, Codex, Grok) across parallel workspaces, with orchestration, chat/terminal switching, and mobile access built in.

**Why now:** A "Show HN" thread this week surfaced Orca's Conductor and Ghostty integration, drawing early builder attention to its multi-agent orchestration model.

**Build with it:** Connect your existing Claude Code subscription, trigger a bot from Slack or Linear via Orca Bots, and get a tested pull request back without leaving those tools.

## 3. remotion-dev/remotion

https://github.com/remotion-dev/remotion · ★ 78724 (+1520 this week) · javascript, react, video

**What it does:** Remotion is a TypeScript/React framework for creating videos programmatically, with rendering options spanning Node.js, AWS Lambda, Vercel, and client-side, plus a visual Studio for interactive editing.

**Why now:** The repo gained 1,520 stars this week, coinciding with community momentum around agentic video creation using the new Agent Skills API.

**Build with it:** Run `npx create-video@latest`, wire your data into a React composition, and render a batch of personalized videos via the Node.js `renderMedia` API.

## 4. cheaper-inference/OmniRoute

https://github.com/cheaper-inference/OmniRoute · ★ 93281 (+1518 this week) · a2a, ai-agents, ai-gateway, anthropic, claude, claude-code, cline, codex, copilot, cursor, deepseek, free-ai, gemini, kimi, llm-gateway, mcp, openai, openai-proxy, qwen, token-saver

**What it does:** OmniRoute exposes a single OpenAI-compatible `/v1` endpoint that routes requests across 423 AI providers, with quota-aware fallback across 66 free tiers and RTK-plus-Caveman prompt compression that cuts token usage by 15-95%.

**Why now:** The repo gained over 1,500 stars this week, likely from developers hunting free alternatives as Claude Code and Codex usage costs accumulate.

**Build with it:** Point your Cursor or Cline base URL at the local OmniRoute endpoint and add your free-tier API keys to let it auto-rotate across providers when any single quota runs out.

## 5. public-apis/public-apis

https://github.com/public-apis/public-apis · ★ 504049 (+1482 this week) · api, apis, dataset, development, free, list, lists, open-source, public, public-api, public-apis, resources, software

**What it does:** public-apis/public-apis is a community-curated directory of free public APIs spanning domains like weather, finance, aviation, and geolocation, organized as a browsable list with auth and HTTPS metadata for each entry.

**Why now:** The repo gained roughly 1,482 stars this week, signaling a fresh wave of builders actively sourcing APIs for new projects.

**Build with it:** Pick an API category from the list, grab the endpoint directly, and wire it into a weekend prototype without registering for multiple services upfront.

## 6. Minglink/dsh-jailbreak-workflow <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/Minglink/dsh-jailbreak-workflow · ★ 2619 (+1281 this week) · ai-agents, ai-safety, arxiv-research, deepseek, deepseek-harness, dsh-plugin, dsh-workflow-lite, llm-evaluation, llm-security, mcp-security, open-source, openorigin, prompt-engineering, react-flow, red-teaming, soft-orchestration, typescript, visual-workflow

**What it does:** A TypeScript visual canvas plugin for DeepSeek Harness, a red-teaming toolkit for LLMs, that lets you orchestrate jailbreak research workflows as drag-and-drop node graphs, shareable as `.jbwf.zip` files, with built-in support for Claude Code, OpenAI Codex, Google Antigravity, and Grok via a standard MCP server.

**Why now:** The repo gained 1,281 stars this week, coinciding with active community sharing of `.jbwf.zip` workflow packs and 90-plus reproduced arXiv (2024-2026) red-teaming papers through the linked `dsh-workflows` companion repo.

**Build with it:** Install the plugin into DeepSeek Harness with `dsh plugin --profile web add` using the v1.1.0 release tarball, then load the bundled "破甲制作 v4" preset to run a pre-wired jailbreak research canvas against any supported AI host without additional configuration.

## 7. morluto/rea

https://github.com/morluto/rea · ★ 495076 (+8265 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit, MCP being a standard protocol for connecting AI agents to external tools, that lets coding agents inspect native binaries, JavaScript and Electron apps, .NET assemblies, and websites without source code, then returns findings with supporting evidence.

**Why now:** The repo is gaining roughly 8,000 stars per week, a sharp surge driven by developer interest in agent-driven reverse engineering workflows.

**Build with it:** Install the `rea-agents` npm package and wire it into your Claude Code or MCP-compatible agent to let it autonomously investigate a closed-source app feature and scaffold a reimplementation in your codebase.

## 8. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 95068 (+8166 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your local machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,000 stars this week as Claude Code and Codex mature into daily workflows and builders look for a unified way to manage them.

**Build with it:** Install the `t3` CLI via the one-liner, sign in to an existing Claude Code or Codex session, and use the phone app to approve agent commands remotely over Tailscale or T3 Connect.

## 9. AgriciDaniel/claude-seo

https://github.com/AgriciDaniel/claude-seo · ★ 35317 (+1200 this week) · ai, ai-seo, claude-code, claude-code-skill, marketing-automation, open-source, seo

**What it does:** A free, open-source Claude Code plugin that runs a full SEO audit in 10-15 minutes using 20 parallel specialist agents covering technical SEO, E-E-A-T, Schema.org markup, and AI citation readiness (GEO) for Google, ChatGPT, Perplexity, and Gemini.

**Why now:** The repo hit GitHub Trending at position 12 this week and added 1,200 stars, coinciding with growing builder interest in GEO and AI Mode optimization as Google's AI Overviews expand.

**Build with it:** Point the plugin at a client site inside Claude Code and pipe the prioritized HTML or PDF report directly into your existing content sprint workflow as the audit input.

## 10. ruvnet/ruflo

https://github.com/ruvnet/ruflo · ★ 83926 (+1152 this week) · agent-memory, agent-orchestration, agentic-ai, agentic-workflow, ai-agents, autonomous-agents, claude, claude-code, codex, hnsw, mcp, mcp-server, multi-agent, multi-agent-systems, plugins, rvf, swarm, swarm-intelligence, typescript, vector-search

**What it does:** Ruflo is an agent meta-harness for Claude Code and Codex that coordinates multi-agent swarms with adaptive memory, vector RAG via HNSW index search, and federation across providers.

**Why now:** The repo gained over 1,100 stars this week after landing in the Claude plugin directory and releasing a ChatGPT plugin simultaneously, making it a live integration target across both ecosystems at once.

**Build with it:** Run `npx ruflo` to bootstrap an agent workflow and wire it to Claude Code using the published Claude Code plugin as the coordination layer.
