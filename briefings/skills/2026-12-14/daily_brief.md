# Skill Tastemakers — Daily Brief — 2026-12-14

_Ranking: delta_7d · 10 repos · generated 2026-12-14T08:27:13.398Z_


## 1. cloudflare/security-audit-skill

https://github.com/cloudflare/security-audit-skill · ★ 87316 (+58072 this week) · —

**What it does:** A coding-agent skill that runs multi-phase security audits on a codebase, using isolated sub-agents to find vulnerabilities, verify findings independently, and output structured reports with attack paths and fixes.

**Why now:** Cloudflare open-sourced it this week and it landed on Hacker News with 213 points, revealing it as the seed project behind Cloudflare's internal fleet-wide vulnerability harness.

**Build with it:** Install the skill into Claude Code or OpenCode by copying the `skills/security-audit` directory into `~/.claude/skills/` or `~/.config/opencode/skills/`, then ask the agent to audit your repo with `security audit this codebase`.

## 2. stablyai/orca

https://github.com/stablyai/orca · ★ 181157 (+21098 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of bots (Claude Code, Codex, Grok, and others) across parallel workspaces, with orchestration, chat or terminal modes, and mobile access via your own subscriptions.

**Why now:** A "Show HN: Open Source 'Conductor + Ghostty'" thread surfaced this week, pulling fresh builder attention to its orchestration and terminal integration.

**Build with it:** Connect an existing Claude Code or Codex subscription, trigger a bot from a Slack message to fix a bug, and review the resulting pull request inside Orca's desktop app.

## 3. anthropics/skills

https://github.com/anthropics/skills · ★ 207869 (+2752 this week) · agent-skills

**What it does:** Anthropic's official reference repository for Agent Skills, self-contained folders of instructions and scripts that Claude loads dynamically to handle specialized tasks like document creation, MCP server generation, and enterprise workflows.

**Why now:** The repo gained roughly 2,752 stars this week alongside a third-party report from PromptArmor flagging that Claude's skill scanner can be defeated by backdoored skills, making prompt-injection hygiene a live concern for anyone building on this system.

**Build with it:** Run `/plugin marketplace add anthropics/skills` in Claude Code, install the `document-skills` plugin, and test Claude's built-in PDF or XLSX skill against your own files to understand the SKILL.md instruction pattern before writing a custom one.

## 4. Vincentwei1021/video-shotcraft

https://github.com/Vincentwei1021/video-shotcraft · ★ 26965 (+1599 this week) · agent-skills, ai-agents, ai-video, claude-code, claude-code-skills, claude-skills, codex, motion-design, motion-graphics, product-video, promo-video, remotion, video-generation, video-production

**What it does:** An agent skill for Claude Code and Codex that screenshots your product pages, picks from 124 shot recipe cards, animates everything with Remotion (a code-driven video framework), and renders a beat-synced MP4 with sound design.

**Why now:** The shot library received a full refresh in 2026-10, cutting 216 demos down to 150 curated shots with new Gallery previews, so pulling updated recipes now beats waiting for the next drift cycle.

**Build with it:** Point Claude Code at your product URL, run the skill, and use the delivered Motion Workbench output to tweak per-shot Remotion components directly in the browser before final render.

## 5. career-ops-hq/career-ops

https://github.com/career-ops-hq/career-ops · ★ 88330 (+1528 this week) · agent-skills, ai-agent, ai-job-search, ats, career, career-ops, claude-code, claude-code-plugin, claude-plugin, cover-letter, cv, gemini-cli-extension, good-first-issue, interview-preparation, job-application, job-hunting, job-search, job-search-tools, open-source, resume

**What it does:** An open-source AI job search agent that scores job listings against your CV, tailors your resume and cover letter for each application, and tracks submissions locally inside Claude Code, Codex, OpenCode, or other AI CLIs.

**Why now:** The repo is gaining 1,528 stars this week and ships explicit Claude Code plugin support, putting it directly in the path of builders already running Claude Code workflows.

**Build with it:** Install it as a Claude Code plugin, point it at a job board URL, and get a scored, ATS-ready application package generated inside your existing Claude Code session.

## 6. zhouxiaoka/autoclip

https://github.com/zhouxiaoka/autoclip · ★ 24126 (+1501 this week) · ai-agent, ai-video-editor, claude-code, content-repurposing, desktop-app, douyin, instagram-reels, local-first, mcp, mcp-server, open-source, opusclip-alternative, podcast, subtitles, tiktok, video-clipping, video-editing-software, whisper, xiaohongshu, youtube-shorts

**What it does:** AutoClip is a local-first desktop app that takes a video file, URL, or live stream and automatically cuts it into short-form clips with captions, covers, and titles sized for TikTok, Reels, and YouTube Shorts, with no subscription required.

**Why now:** The repo gained over 1,500 stars this week and hit the GitHub Trending chart, reflecting growing builder interest in local AI video tooling as an alternative to paid SaaS clippers like OpusClip.

**Build with it:** Connect AutoClip's built-in MCP server to a Claude-based agent to trigger clip generation programmatically from a workflow, using the MCP config surface the README documents.

## 7. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 99757 (+8664 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,600 stars this week, a sharp signal of builder interest in running multi-agent orchestration on personal hardware rather than vendor-hosted infrastructure.

**Build with it:** Install the `t3` CLI via the one-liner curl script, connect an existing Claude Code or Codex login, and use the Git worktree-per-thread feature to run isolated agent sessions with diff review and one-button PR creation.

## 8. hindsightai/hindsight

https://github.com/hindsightai/hindsight · ★ 72785 (+7545 this week) · agentic-ai, agents, ai-memory, memory

**What it does:** Hindsight is a Python agent memory system that extracts observations from conversations, builds persistent mental models per user, and recalls relevant context at query time, achieving state-of-the-art scores on the LongMemEval benchmark.

**Why now:** The repo gained 7,545 stars this week alongside the company's public rebrand from Vectorize to Hindsight AI, making this a high-visibility window to evaluate the project before the ecosystem settles around a standard.

**Build with it:** Wrap an existing OpenAI or compatible LLM call with Hindsight's two-line LLM Wrapper integration to add persistent, learning memory to any agent without changing the rest of your stack.

## 9. morluto/rea

https://github.com/morluto/rea · ★ 498808 (+7434 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that connects AI coding agents to tools for inspecting native binaries, JavaScript and Electron apps, .NET assemblies, and websites without source code, then explains findings with evidence.

**Why now:** The repo added 7,434 stars this week against a base of nearly 500k, a sharp spike in developer interest around agent-driven reverse engineering workflows.

**Build with it:** Install the `rea-agents` npm package and wire it into a Claude Code or MCP-compatible agent to let it autonomously investigate closed-source app features and generate reimplementations for your own codebase.

## 10. harry0703/MoneyPrinterTurbo

https://github.com/harry0703/MoneyPrinterTurbo · ★ 149104 (+1106 this week) · ai-video-generator, content-creation, ffmpeg, instagram-reels, llm, python, short-video, subtitles, text-to-speech, tiktok, video-automation, video-workflow, workflow-automation, youtube-shorts

**What it does:** MoneyPrinterTurbo takes a topic or keyword and runs an automated Python pipeline to generate a video script, match stock footage, add subtitles, and produce a finished short video via FFmpeg.

**Why now:** The repo gained over 1,100 stars this week, reflecting a surge in builder interest around automated short-form video workflows for TikTok and YouTube Shorts.

**Build with it:** Point the tool at a niche topic, wire in your LLM API key through the config, and use the REST API endpoint to generate batches of short videos programmatically.
