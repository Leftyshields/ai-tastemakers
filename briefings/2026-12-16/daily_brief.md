# AI Tastemakers — Daily Brief — 2026-12-16

_Ranking: delta_7d · 10 repos · generated 2026-12-16T08:25:16.674Z_


## 1. Ebony-Vinyl/dsh-our-free-model

https://github.com/Ebony-Vinyl/dsh-our-free-model · ★ 98858 (+3026 this week) · ai-agents, deepseek, deepseek-harness, developer-tools, dsh, dsh-plugin, free-model, llm, model-provider, openai-compatible

**What it does:** OFM is a local gateway that exposes an OpenAI-compatible API backed by free, no-login access to frontier models including DeepSeek V4.1 Flash and Kimi K3, deployable as a Windows/macOS desktop app, a standalone Node service, or a DSH plugin.

**Why now:** The repo topped Trendshift's JavaScript weekly chart for October 5-11, 2026, reflecting a real spike in developer adoption.

**Build with it:** Point any OpenAI-compatible client, such as Codex or Gemini CLI, at the local gateway URL printed on startup and get free model inference without touching an API key or config file.

## 2. firecrawl/firecrawl

https://github.com/firecrawl/firecrawl · ★ 220870 (+2759 this week) · ai, ai-agents, ai-crawler, ai-scraping, ai-search, crawler, data-extraction, html-to-markdown, llm, markdown, scraper, scraping, web-crawler, web-data, web-data-extraction, web-scraper, web-scraping, web-search, webscraping

**What it does:** Firecrawl turns any URL into clean Markdown or structured data for AI agents, with a local binary, a cloud API, and an MCP server built in.

**Why now:** The repo picked up roughly 2,759 stars this week as agent builders increasingly hit walls trying to ingest raw HTML.

**Build with it:** Point an MCP-compatible agent at the local server and call `scrape` or `search` on live URLs, using the keyless tier to validate before committing to an API key.

## 3. ccch1mneyyy/dsh-Go

https://github.com/ccch1mneyyy/dsh-Go · ★ 57747 (+17240 this week) · ai-agent, android, android-app, coding-agent, deepseek, deepseek-harness, dsh, dsh-plugin, dsh-tui, flutter, llm

**What it does:** DSH Go is a Flutter-based mobile client for DeepSeek Harness that runs AI coding agents natively on Android, iOS, and HarmonyOS, with remote control over a desktop machine.

**Why now:** The repo sits at 57,747 stars with 17,240 added this week and ranked first on Trendshift's all-language daily chart.

**Build with it:** Install the Android APK from GitHub Releases, point it at your existing DSH plugin setup, and use the mobile interface to trigger and confirm agent tasks from your phone.

## 4. wrong-nebula/sculta

https://github.com/wrong-nebula/sculta · ★ 28973 (+15786 this week) · 3d, 3mf, ai-agents, cad, gltf, mcp, rust, step

**What it does:** Sculta is a pure-Rust headless 3D polyhedral modeling engine built to replace headless Blender for AI agents, offering a declarative pipe language, manifold CSG booleans, zero-GPU rendering, and a built-in MCP server in a roughly 1.7 MB binary.

**Why now:** The repo gained over 15,000 stars this week, likely driven by growing builder interest in MCP-native tooling for AI coding agents.

**Build with it:** Wire Sculta's MCP server into your agent loop and call the fused `eval+out[]` tool to generate and export `.glb` models in a single turn, cutting token usage versus a headless Blender subprocess.

## 5. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 107481 (+10220 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework by HeyGen that converts HTML, CSS, JavaScript, and media into deterministic MP4 videos, with a hosted Studio app and CLI for agent-driven video creation and editing.

**Why now:** The repo gained over 10,000 stars this week alongside its Studio app launch and published agent-skill integrations for Claude Code, Codex, and Cursor.

**Build with it:** Point Claude Code at a HyperFrames skill to generate and iterate on an MP4 video directly from an HTML template using the CLI renderer.

## 6. JuliusBrussee/caveman

https://github.com/JuliusBrussee/caveman · ★ 126965 (+1470 this week) · ai, anthropic, caveman, claude, claude-code, llm, meme, prompt-engineering, skill, tokens

**What it does:** Caveman is a local proxy and prompt-engineering harness that rewrites AI coding agent output into terse, caveman-style responses, compressing tool output and agent replies to cut token usage while keeping the full original recoverable.

**Why now:** The project hit number one on both Hacker News and GitHub Trending this week, and the newly launched Caveman Code desktop app benchmarked 21% cheaper per solved task than Codex on Terminal-Bench 4 using the same underlying model.

**Build with it:** Drop the `@caveman-ai/cli` npm package into an existing Claude Code or Codex workflow, enable the "Blocks" output mode to replace verbose tool output with compact structured tokens, and verify cost reduction against your own task set.

## 7. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 102216 (+9421 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo has crossed 102,000 stars with nearly 9,500 added this week, reflecting sharp builder interest in multi-agent orchestration workflows.

**Build with it:** Install the `t3` CLI via the one-liner, sign into an existing Claude Code or Codex session, and use the phone app to approve agent commands remotely over Tailscale or T3 Connect.

## 8. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 43269 (+8879 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph audit trail.

**Why now:** The repo gained nearly 9,000 stars this week following its relaunch as a community continuation under AGPL-3.0.

**Build with it:** Point ARTEX at a local Ollama endpoint via the `.env` config, run a scoped task against a test target, and confirm that findings carry attached request/response evidence before wiring it into a bug-bounty workflow.

## 9. gary23w/f-ck_data_brokers <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/gary23w/f-ck_data_brokers · ★ 9627 (+1326 this week) · ccpa, cli, data-brokers, data-deletion, gdpr, lgpd, mcp, mcp-server, opt-out, personal-data, pipeda, privacy, privacy-tools, python

**What it does:** A single-file, zero-dependency Python script that pulls the full list of registered data brokers, generates legally grounded opt-out and deletion letters citing CCPA, GDPR, PIPEDA, or LGPD, sends them from your own mailbox, and tracks responses to flag non-compliant brokers.

**Why now:** The repo gained 1,326 stars this week, making it worth evaluating now before the space fills with noisier alternatives.

**Build with it:** Wire the script into an MCP server, a topic the repo already tags, to let an AI assistant trigger deletion requests on demand from a chat interface.

## 10. erkamyaman/sleepytoken <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/erkamyaman/sleepytoken · ★ 1891 (+1290 this week) · ai, ai-agents, automation, claude-code, cli, codex, coding-agents, gemini-cli, grok, llm, overnight, productivity, rust, tokens

**What it does:** sleepytoken is a Rust CLI that reads your notes, TODO comments, and existing agent sessions (Claude, Codex, Gemini, Grok, Cursor, Copilot), then runs your coding agents overnight to build ranked ideas into real branches and files, handing tasks off between agents as rate limits hit.

**Why now:** The repo gained 1,290 stars this week as builders look for ways to reclaim idle subscription quotas from Claude Pro, Codex, and Gemini before their windows reset.

**Build with it:** Point sleepytoken at an existing repo with TODO comments, run it before bed, and check the morning report to see which tasks were specced into `SPEC.md` and built onto a branch by your existing agent logins.
