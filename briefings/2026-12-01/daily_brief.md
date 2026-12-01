# AI Tastemakers — Daily Brief — 2026-12-01

_Ranking: delta_7d · 10 repos · generated 2026-12-01T08:26:23.784Z_


## 1. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 93622 (+5392 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework (Apache 2.0) that takes HTML, CSS, JavaScript, and media as input and renders them into deterministic MP4 videos, accessible via CLI, MCP skills, or a hosted Studio app.

**Why now:** The repo crossed 5,000 stars this week alongside the Studio app launch and published skill integrations for Claude Code, Codex, and Cursor.

**Build with it:** Point a Claude Code agent at your project using the published HyperFrames skill to generate and iterate on MP4 renders directly from HTML templates.

## 2. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 85460 (+14059 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, Cursor, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 14,000 stars this week, timed to its public launch and the broader availability of Codex CLI and Claude Code hitting more users at once.

**Build with it:** Install the `t3` CLI via the one-liner curl script, connect an existing Claude Code or Codex session, and use the ACP provider config to route tasks between agents mid-thread without re-authenticating.

## 3. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 30663 (+13129 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, plus enterprise identity attack chains for M365/Entra, Okta, and cloud IAM targets.

**Why now:** The repo gained over 13,000 stars this week as builder interest in AI-assisted offensive security tooling spikes.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code and point it at a Burp MCP session to get automatic skill-loading against your active target scope.

## 4. JuliusBrussee/caveman

https://github.com/JuliusBrussee/caveman · ★ 124072 (+1915 this week) · ai, anthropic, caveman, claude, claude-code, llm, meme, prompt-engineering, skill, tokens

**What it does:** Caveman is a local proxy and prompt-engineering layer for coding agents, including Claude Code, Codex, and 30-plus others, that compresses model output and tool reads to cut token costs while keeping every original response recoverable.

**Why now:** The project hit number one on Hacker News this week at the same time Caveman Code launched as a free Mac app, benchmarked at 21% lower cost per solved task than Codex on Terminal-Bench 4 using the same underlying model.

**Build with it:** Install the `@caveman-ai/cli` npm package, point your existing Claude Code or Codex setup at the local proxy, and measure session cost before and after using the built-in benchmark settings.

## 5. harry0703/MoneyPrinterTurbo

https://github.com/harry0703/MoneyPrinterTurbo · ★ 146974 (+1889 this week) · ai-video-generator, content-creation, ffmpeg, instagram-reels, llm, python, short-video, subtitles, text-to-speech, tiktok, video-automation, video-workflow, workflow-automation, youtube-shorts

**What it does:** MoneyPrinterTurbo is a Python pipeline that takes a topic or keyword and automatically generates a video script, matches stock footage, adds subtitles, and produces a finished short-form video with background music.

**Why now:** The repo gained nearly 1,900 stars this week and recently added Kimi K3.1 Pro as a sponsor-integrated LLM option, making it a practical test bed for evaluating new models in video generation workflows.

**Build with it:** Set your LLM API key in the config file, run the WebUI locally, and use the subtitle and footage-matching pipeline to produce TikTok or YouTube Shorts content from a single keyword in one pass.

## 6. morluto/rea

https://github.com/morluto/rea · ★ 485266 (+11322 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP server (MCP is a standard protocol for giving AI agents access to external tools) that connects agents to reverse engineering tools, letting you analyze app behavior, binaries, and native code from a single interface via `npx rea-agents setup`.

**Why now:** The repo gained over 11,000 stars this week, tracking closely with broader MCP toolchain adoption across Claude Code and similar agent workflows.

**Build with it:** Point an MCP-compatible client like Claude Code at the REA server to inspect an unfamiliar binary or native library directly inside your existing chat workflow.

## 7. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 27418 (+11317 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner breaks goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph audit trail.

**Why now:** The repo gained over 11,000 stars this week as community attention around autonomous offensive security tooling rises sharply.

**Build with it:** Point ARTEX at a staging environment, wire in a local Ollama endpoint via `.env`, and use the argv-prefix scope rules to control which commands the agent can run autonomously.

## 8. Ebony-Vinyl/dsh-our-free-model

https://github.com/Ebony-Vinyl/dsh-our-free-model · ★ 91741 (+7822 this week) · ai-agents, deepseek, deepseek-harness, developer-tools, dsh, dsh-plugin, free-model, llm, model-provider, openai-compatible

**What it does:** dsh-our-free-model is a zero-dependency plugin for DeepSeek Harness (an LLM API orchestration tool) that adds a free-lane model selector giving access to frontier models like DeepSeek V4.1 Flash and Kimi K3 with no login, account, or API key required.

**Why now:** The repo hit number one on both GitHub Trending daily and the JavaScript weekly chart for October 5-11, 2026, putting it in front of a large builder audience at peak visibility.

**Build with it:** Install the `.tgz` plugin package into an existing dsh instance, then point any OpenAI-compatible local tool at the built-in Chat Completions gateway to get free-lane model access without touching your own API keys.

## 9. NVIDIA/SkillSpector

https://github.com/NVIDIA/SkillSpector · ★ 28361 (+1072 this week) · agent-security, agent-skills, agentic-ai, ai-security, claude-code, mcp, prompt-injection, security-scanner, security-tools, security-workflow, supply-chain-security

**What it does:** SkillSpector is a Python security scanner that checks AI agent skills (Claude Code, Codex CLI, Gemini CLI, MCP) for 71 vulnerability patterns across 17 categories, including prompt injection, data exfiltration, and supply-chain risks, before you install them.

**Why now:** The repo is gaining over 1,000 stars this week as agent skill ecosystems expand rapidly. NVIDIA's own research found 26.1% of a 31,000-skill dataset contains vulnerabilities and 5.2% shows likely malicious intent.

**Build with it:** Add SkillSpector as a Pi or OpenCode tool using the documented extension configs to gate skill installs from inside active agent sessions.

## 10. firecrawl/firecrawl

https://github.com/firecrawl/firecrawl · ★ 214005 (+7095 this week) · ai, ai-agents, ai-crawler, ai-scraping, ai-search, crawler, data-extraction, html-to-markdown, llm, markdown, scraper, scraping, web-crawler, web-data, web-data-extraction, web-scraper, web-scraping, web-search, webscraping

**What it does:** Firecrawl gives AI agents a single API to scrape and search the web, returning clean Markdown or structured data from JavaScript-heavy pages, plus structured records from data providers such as company filings, court records, and research papers through its Alexandria library.

**Why now:** The repo gained over 7,000 stars this week, and the recent Firecrawl Keyless launch lets builders hit the API and MCP server with no signup or API key, reducing first-use friction to a single `npx` command.

**Build with it:** Point an MCP-compatible agent at the local MCP server via `npx -y firecrawl-cli@latest scrape <url>` to feed it live web content without writing any custom scraping logic.
