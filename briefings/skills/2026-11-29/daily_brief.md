# Skill Tastemakers — Daily Brief — 2026-11-29

_Ranking: delta_7d · 10 repos · generated 2026-11-29T22:09:15.114Z_


## 1. anthropics/skills

https://github.com/anthropics/skills · ★ 202299 (+3354 this week) · agent-skills

**What it does:** anthropics/skills is a public collection of self-contained folders, each with a `SKILL.md` file, that Claude loads dynamically to handle specialized tasks including document creation, MCP server generation, and enterprise workflows.

**Why now:** A PromptArmor post this week showed that Anthropic's skill scanner can be defeated by backdoored skills, making this a good moment to study how the official reference skills are structured before writing your own.

**Build with it:** Run `/plugin marketplace add anthropics/skills` in Claude Code, install the `document-skills` plugin, and test PDF form-field extraction against your own files as a baseline for authoring custom `SKILL.md` files.

## 2. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 83839 (+12436 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane, a single interface across desktop, web, iOS, and Android, that runs Claude Code, Codex, and other coding agents on your machine through one shared thread UI.

**Why now:** The project crossed 12,000 stars this week and surfaced on Hacker News, marking a clear spike in builder attention around multi-agent orchestration.

**Build with it:** Install the `t3` CLI via the one-liner curl script, connect your existing Claude Code or Codex login, and use the ACP provider interface to pipe a custom agent into the shared thread.

## 3. alibaba/open-code-review

https://github.com/alibaba/open-code-review · ★ 57224 (+1854 this week) · agent, agent-skills, code-review, code-review-assistant, harness, repository-level-context

**What it does:** OpenCodeReview is a CLI tool that reads Git diffs, runs them through a configurable LLM agent with tool-use capabilities, and posts structured review comments at line-level precision against a built-in ruleset covering null pointer errors, thread-safety, XSS, and SQL injection.

**Why now:** A Hacker News thread this week pulled 284 points and 73 comments, with builders specifically interested in its hybrid deterministic-plus-agent architecture.

**Build with it:** Point the CLI at any OpenAI-compatible endpoint via the config file, hook it into a pre-merge Git step, and get automated line-level review comments without touching your existing PR workflow.

## 4. stablyai/orca

https://github.com/stablyai/orca · ★ 145008 (+12131 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is a desktop, mobile, and remote IDE for running fleets of AI agents, including Claude Code, Codex, and Grok, across parallel workspaces, with Slack, Linear, and GitHub integrations that can open PRs and surface blockers without manual intervention.

**Why now:** The repo crossed 12,000 stars this week, reflecting sharp builder interest in autonomous agent orchestration.

**Build with it:** Connect the Slack bot to an existing repo, assign it a bug ticket, and let it run Claude Code in an isolated worktree until it surfaces a pull request for your review.

## 5. zhouxiaoka/autoclip <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/zhouxiaoka/autoclip · ★ 18602 (+1691 this week) · ai-agent, ai-video-editor, claude-code, content-repurposing, desktop-app, douyin, instagram-reels, local-first, mcp, mcp-server, open-source, opusclip-alternative, podcast, subtitles, tiktok, video-clipping, video-editing-software, whisper, xiaohongshu, youtube-shorts

**What it does:** AutoClip is a local-first desktop app that takes a video, link, or live stream and automatically cuts it into short-form clips with captions, covers, and titles formatted for TikTok, Reels, and YouTube Shorts.

**Why now:** The repo gained 1,691 stars this week alongside the v1.6 release, which added live-replay clipping for game streams.

**Build with it:** Use the built-in MCP server to connect AutoClip to a Claude-based agent that triggers clip generation from a watched folder or URL queue, skipping the manual UI entirely.

## 6. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 28479 (+10940 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle, a drop-in install that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, enterprise identity attack chains, and engagement scaffolding.

**Why now:** The repo gained nearly 11,000 stars this week, a clear signal of rising builder interest in AI-augmented offensive security workflows.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then use the `hunt` scaffolder to spin up a scoped engagement folder and let the auto-triggered `hunt-*` skills guide you from recon through reporting.

## 7. harry0703/MoneyPrinterTurbo

https://github.com/harry0703/MoneyPrinterTurbo · ★ 146548 (+1463 this week) · ai-video-generator, content-creation, ffmpeg, instagram-reels, llm, python, short-video, subtitles, text-to-speech, tiktok, video-automation, video-workflow, workflow-automation, youtube-shorts

**What it does:** MoneyPrinterTurbo takes a topic or keyword and runs an automated pipeline to generate a video script, match stock footage, add subtitles, and produce a finished short video with background music.

**Why now:** The repo gained over 1,400 stars this week and recently added Kimi K3.1 Pro as a sponsored LLM backend, making it a practical test bed for comparing new models inside a real content pipeline.

**Build with it:** Point the tool at your own LLM API endpoint via the config, swap in Kimi K3.1 Pro or DeepSeek, and feed the REST API output into a TikTok or YouTube Shorts posting workflow.

## 8. Vincentwei1021/video-shotcraft

https://github.com/Vincentwei1021/video-shotcraft · ★ 23513 (+1415 this week) · agent-skills, ai-agents, ai-video, claude-code, claude-code-skills, claude-skills, codex, motion-design, motion-graphics, product-video, promo-video, remotion, video-generation, video-production

**What it does:** video-shotcraft is a Claude Code and Codex agent skill that screenshots your real product pages, picks from 124 shot recipe cards, animates everything in Remotion with beat sync and sound design, and renders a finished MP4.

**Why now:** The shot library received a full refresh in 2026-10, cutting 216 demos down to 150 curated shots with new Gallery previews, so this week is a good time to pull the updated cards.

**Build with it:** Point the agent at an existing landing page, let it run the storyboard-to-render pipeline, and open the output in Motion Workbench to trim shots directly in the browser editor.

## 9. morluto/rea

https://github.com/morluto/rea · ★ 483258 (+9314 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is a Model Context Protocol (MCP) server, a standard for connecting AI agents to external tools, that gives agents the ability to inspect native binaries, JavaScript and Electron apps, .NET assemblies, and websites without access to source code.

**Why now:** The repo gained over 9,000 stars this week, pointing to real builder interest in agent-driven reverse engineering.

**Build with it:** Run `npx rea-agents setup` to wire REA into any MCP-compatible agent such as Claude Code, then have it explain how a closed-source feature works down to the binary level.

## 10. career-ops-hq/career-ops

https://github.com/career-ops-hq/career-ops · ★ 85527 (+1335 this week) · agent-skills, ai-agent, ai-job-search, ats, career, career-ops, claude-code, claude-code-plugin, claude-plugin, cover-letter, cv, gemini-cli-extension, good-first-issue, interview-preparation, job-application, job-hunting, job-search, latex, open-source, resume

**What it does:** career-ops is a local AI agent that scores job listings against your CV, tailors your resume and cover letter for ATS keyword filters, and tracks applications, stopping short of auto-submitting so you stay in control.

**Why now:** The repo is gaining 1,335 stars this week and ships as both a Claude Code plugin and a Gemini CLI extension, landing it squarely in the current wave of AI CLI tooling adoption.

**Build with it:** Install it as a Claude Code plugin, point it at a job board URL, and get a scored, ATS-ready application package without leaving your editor.
