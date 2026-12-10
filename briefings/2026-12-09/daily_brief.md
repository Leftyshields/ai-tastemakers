# AI Tastemakers — Daily Brief — 2026-12-09

_Ranking: delta_7d · 10 repos · generated 2026-12-10T05:37:57.690Z_


## 1. mukul975/Anthropic-Cybersecurity-Skills

https://github.com/mukul975/Anthropic-Cybersecurity-Skills · ★ 37344 (+3777 this week) · ai-agents, claude-code, cloud-security, cybersecurity, devsecops, ethical-hacking, incident-response, infosec, llm, malware-analysis, mcp, mitre-attack, nist-csf, osint, penetration-testing, red-team, security, security-automation, threat-hunting, threat-intelligence

**What it does:** This repo packages 818 structured cybersecurity skills across 34 domains, each following the agentskills.io standard and mapped to MITRE ATT&CK, NIST CSF 2.0, MITRE ATLAS, D3FEND, NIST AI RMF, and MITRE F3, giving AI agents a reference base for security reasoning at a senior-analyst level.

**Why now:** The repo picked up roughly 3,777 stars this week, a sharp jump that reflects growing builder interest in agent-native security tooling.

**Build with it:** Point Claude Code or Cursor at the skill library as a context source so your agent can pull domain-specific guidance, like the correct Volatility3 plugin or relevant Sigma rules, mid-investigation.

## 2. wrong-nebula/sculta <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/wrong-nebula/sculta · ★ 16218 (+3031 this week) · 3d, 3mf, ai-agents, cad, gltf, mcp, rust, step

**What it does:** Sculta is a pure-Rust headless 3D polyhedral modeling engine built for AI agent pipelines, shipping a declarative pipe language, CSG boolean operations, zero-GPU rendering, and an MCP server in a roughly 1.7 MB binary, as a lightweight alternative to running headless Blender.

**Why now:** The repo gained over 3,000 stars this week, a signal that builders are actively looking for Blender replacements that fit inside agent workflows without the overhead.

**Build with it:** Point an MCP-compatible agent at Sculta's four-tool MCP server and use the `eval+out[]` fused call to generate and export a `.glb` mesh in a single agent turn.

## 3. farion1231/cc-switch

https://github.com/farion1231/cc-switch · ★ 160226 (+1519 this week) · ai-tools, claude-code, codex, deepseek-harness, desktop-app, grok, grokbuild, hermes, kimi-code, mcp, open-source, opencode, pi, provider-management, rust, skills, skills-management, tauri, wsl-support

**What it does:** CC Switch is a cross-platform Tauri desktop app that lets developers switch between AI coding API providers, including Claude Code, Codex, Gemini CLI, and Grok Build, and manage MCP servers, Skills, and Prompts through a GUI instead of hand-editing JSON, TOML, or YAML config files.

**Why now:** Active competition across Claude, Gemini CLI, and Grok Build has made juggling per-provider configs a real friction point, and the repo reflects that with 160k total stars and 1,519 added this week.

**Build with it:** Point CC Switch at your existing Claude Code config and use its MCP manager to add or swap MCP servers across providers without touching the underlying JSON files directly.

## 4. langbot-app/LangBot <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/langbot-app/LangBot · ★ 20835 (+1509 this week) · agent, coze, deepseek, dify, dingtalk, discord, feishu, kook, langbot, lark, line, llm, n8n, ollama, openai, plugins, qq, rag, telegram, wechat

**What it does:** LangBot is an open-source Python platform for deploying LLM-powered bots across Discord, Telegram, Slack, WeChat, QQ, and nine other messaging platforms, with a visual workflow editor, built-in RAG (retrieval-augmented generation), and a plugin system.

**Why now:** The repo gained 1,509 stars this week and recently launched as a featured project on Product Hunt, putting it in front of a large builder audience at once.

**Build with it:** Connect a Dify knowledge base to a Telegram bot by configuring a pipeline in the web management panel, no YAML required, to validate retrieval-augmented responses against real user messages.

## 5. rohitg00/ai-engineering-from-scratch

https://github.com/rohitg00/ai-engineering-from-scratch · ★ 82849 (+1432 this week) · agents, ai, ai-agents, ai-engineering, computer-vision, course, deep-learning, dsh, from-scratch, generative-ai, llm, machine-learning, mcp, python, rea, reinforcement-learning, rust, transformers, tutorial, typescript

**What it does:** A free, MIT-licensed curriculum of 542 lessons across 20 phases that teaches AI engineering by having you implement model internals, retrieval pipelines, and agent runtimes in Python, TypeScript, Rust, Julia, and Go.

**Why now:** The repo gained over 1,400 stars this week, making it an active community resource rather than a static reference, with other builders working through the same material in parallel.

**Build with it:** Run `npx skills add rohitg00/ai-engineering-from-scratch` to load the curriculum into your coding agent and work through retrieval pipeline labs with inline tutoring.

## 6. ZhuLinsen/daily_stock_analysis

https://github.com/ZhuLinsen/daily_stock_analysis · ★ 77063 (+1368 this week) · a-stock, ai-agent, aigc, llm, quant, quantitative-finance, quantitative-trading

**What it does:** A Python system that pulls daily stock data across A-share, HK, US, JP, KR, TW, and AU markets, runs LLM analysis to produce scored decision dashboards, and pushes results to WeChat Work, Feishu, Telegram, Discord, Slack, or email via GitHub Actions at zero infrastructure cost.

**Why now:** The repo gained 1,368 stars this week, reflecting sharp builder interest in automated retail stock analysis pipelines that run entirely on free CI infrastructure.

**Build with it:** Fork the repo, drop your stock watchlist and an OpenAI-compatible API key into GitHub Actions secrets, and let the scheduled workflow deliver daily AI decision reports to a Telegram channel without running any local infrastructure.

## 7. morluto/rea

https://github.com/morluto/rea · ★ 494968 (+8161 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that connects AI coding agents to tools for inspecting native binaries, JavaScript and Electron apps, .NET assemblies, and websites without access to source code.

**Why now:** The repo pulled in over 8,000 new stars this week, making it one of the faster-moving agent tooling projects in the current cycle.

**Build with it:** Install the `rea-agents` npm package into your Claude Code or MCP-compatible agent and point it at a closed app to extract and replicate a specific feature in your own project.

## 8. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 94930 (+8029 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane for running Claude Code, Codex, and other ACP-compatible coding agents locally and accessing them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,000 stars this week, driven by builder interest in orchestrating multiple coding agents without switching between separate tools.

**Build with it:** Install the `t3` CLI via the one-liner, sign into Claude Code or Codex, and use T3's Git worktree support to run agent threads in isolated branches with diff review and one-button PR creation built in.

## 9. D4Vinci/Scrapling

https://github.com/D4Vinci/Scrapling · ★ 108753 (+1147 this week) · ai, ai-scraping, automation, crawler, crawling, crawling-python, data, data-extraction, mcp, mcp-server, playwright, python, scraping, selectors, stealth, web-scraper, web-scraping, web-scraping-python, webscraping, xpath

**What it does:** Scrapling is a Python web scraping framework covering single requests through full-scale crawls, with built-in stealth features, Playwright integration, adaptive element tracking across page changes, and an MCP server interface for agent use.

**Why now:** The repo gained over 1,100 stars this week after adding MCP server support and a published AI agent skill, pulling it into active agentic toolchain discussions.

**Build with it:** Point an AI agent at Scrapling's published agent skill endpoint to add authenticated, stealth-capable scraping as a native tool call inside your existing agent workflow.

## 10. jundot/omlx <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/jundot/omlx · ★ 25305 (+1146 this week) · apple-silicon, inference-server, llm, macos, mlx, openai-api

**What it does:** oMLX is a macOS menu-bar-managed LLM inference server for Apple Silicon that uses continuous batching with a two-tier KV cache (hot in-memory plus cold SSD) to keep past context reusable across requests, and exposes an OpenAI-compatible API.

**Why now:** The repo gained over 1,100 stars this week, with particular attention on the tiered KV cache design that reduces re-prefill overhead in tool-heavy workflows like Claude Code.

**Build with it:** Point Claude Code's API base URL at the local oMLX server and run `omlx start` to pin a coding model in memory, so context from earlier tool calls persists across requests without re-prefilling.
