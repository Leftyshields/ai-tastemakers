# Skill Tastemakers — Daily Brief — 2026-12-12

_Ranking: delta_7d · 10 repos · generated 2026-12-12T08:11:06.146Z_


## 1. cloudflare/security-audit-skill

https://github.com/cloudflare/security-audit-skill · ★ 85607 (+56363 this week) · —

**What it does:** A coding-agent skill that runs multi-phase security audits on a codebase, with each finding independently verified by a second agent and reported with attack path, impact, and a suggested fix.

**Why now:** Cloudflare open-sourced it this week to a 213-point Hacker News thread, and the project seeded their internal fleet-wide vulnerability harness, described in an accompanying blog post.

**Build with it:** Install the skill into Claude Code or OpenCode by copying the `skills/security-audit` directory into `~/.claude/skills/` or `~/.config/opencode/skills/`, then ask the agent to `security audit this codebase` against your own repo.

## 2. ScrapeCreators/social-media-research-skills <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/ScrapeCreators/social-media-research-skills · ★ 9340 (+6618 this week) · agent-skills, ai-agents, claude-code, claude-skills, competitor-analysis, content-marketing, cursor, influencer-marketing, market-research, social-media, social-media-research, workflow-automation

**What it does:** A set of installable AI agent skills that run complete social media research workflows, covering outlier post finding, comment mining, competitor teardowns, ad library analysis, and trend discovery across TikTok, Instagram, YouTube, Reddit, X, LinkedIn, and more.

**Why now:** The repo gained over 6,600 stars this week, a signal that builder interest in agentic research tooling is spiking fast.

**Build with it:** Run `npx skills add ScrapeCreators/social-media-research-skills` inside a Claude Code or Cursor project, set your `SCRAPECREATORS_API_KEY`, and prompt the `comment-mining` skill against a competitor's viral post to get a voice-of-customer report with exact audience language.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 176445 (+20962 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of coding bots (Claude Code, Codex, Grok, and others) across parallel workspaces, with orchestration, chat or terminal modes, and mobile access via your own subscriptions.

**Why now:** The project surfaced on Hacker News this week as an open-source alternative to Conductor and Ghostty, pulling in over 20,000 new stars in a single week.

**Build with it:** Connect an existing Claude Code or Codex subscription, then trigger a bot from Slack using the Orca Bots integration to get automated pull requests without leaving your chat tool.

## 4. ayghri/i-have-adhd

https://github.com/ayghri/i-have-adhd · ★ 66139 (+1994 this week) · adhd, claude-, claude-code-plugin, claude-skills, developer-tools, productivity

**What it does:** A Claude Code plugin that rewires your coding assistant's response format to lead with the action, number steps, and cut all preamble and filler closers.

**Why now:** The repo gained roughly 2,000 stars this week, spreading quickly among developers fed up with verbose LLM outputs.

**Build with it:** Fork `skills/i-have-adhd/SKILL.md`, edit the 10 rules to match your team's conventions, then install your fork via `claude plugin marketplace add <your-username>/i-have-adhd` to enforce a house style across all Claude Code sessions.

## 5. koala73/worldmonitor <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/koala73/worldmonitor · ★ 93123 (+1649 this week) · agent, ai, dashboard, gemini-cli-extension, geopolitics, mcp, mcp-server, monitoring, news, opensource, osint, palantir, situation

**What it does:** World Monitor is an open-source TypeScript dashboard that aggregates real-time geopolitical news, conflict tracking, shipping chokepoints, commodity markets, and country risk into a unified situational awareness interface with a REST API and MCP server (a standard for wiring tools into AI agents).

**Why now:** The repo gained over 1,600 stars this week as builder interest in live intelligence tooling picked up sharply.

**Build with it:** Run `npx worldmonitor` to get a terminal dashboard, then wire the MCP server into a Claude or Gemini CLI workflow to query live geopolitical events as structured tool calls.

## 6. OpenMontageInc/OpenMontage

https://github.com/OpenMontageInc/OpenMontage · ★ 87091 (+1626 this week) · agent, agentic-ai, ai, claude, copilot, cursor, elevenlabs, ffmpeg, flux, image-generation, open-source, openai, python, remotion, stable-diffusion, text-to-speech, text-to-video, video-generation, video-production

**What it does:** OpenMontage is an agentic video production system that takes a plain-language prompt and autonomously handles scripting, asset generation, stock footage retrieval, timeline editing, and final render across 12 pipelines and 100-plus tools.

**Why now:** The repo hit number one on GitHub Trending this week alongside active early-access discussions and demo outputs showing full motion-clip workflows using Veo and Remotion.

**Build with it:** Point your Cursor or Claude coding assistant at the quick-start config, run one of the named pipelines such as the stock-footage pipeline, and validate that the agent can produce a rendered video from a single text prompt without any manual editing steps.

## 7. github/spec-kit

https://github.com/github/spec-kit · ★ 155249 (+1495 this week) · ai, copilot, development, engineering, prd, spec, spec-driven

**What it does:** Spec Kit is an open source toolkit that gives AI coding agents structured processes, templates, and documented outcomes for spec-driven development, bug fixing, and idea assessment.

**Why now:** The repo is at 155,000-plus stars with 1,495 added this week, reflecting a surge in adoption around agent-driven development workflows.

**Build with it:** Install the bug-fixing extension, point your coding agent at a broken behavior, and use the bundled templates to record a scoped fix and verification outcome.

## 8. JuliusBrussee/caveman

https://github.com/JuliusBrussee/caveman · ★ 126268 (+1458 this week) · ai, anthropic, caveman, claude, claude-code, llm, meme, prompt-engineering, skill, tokens

**What it does:** Caveman is a local proxy and prompt-engineering layer for coding agents (Claude Code, Codex, and 30-plus others) that compresses agent output into terse responses to cut token usage without changing the underlying model or code quality.

**Why now:** The repo hit number one on Hacker News and number one on GitHub Trending, and the newly launched Caveman Code desktop app (free, Mac) posted benchmark results showing 21% lower cost per solved task than Codex on Terminal-Bench 4 using the same model.

**Build with it:** Drop the `@caveman-ai/cli` npm package into an existing Claude Code workflow and enable the Blocks setting to shrink tool output like test-run logs from 397 tokens to 76 without touching your prompts.

## 9. ZhuLinsen/daily_stock_analysis

https://github.com/ZhuLinsen/daily_stock_analysis · ★ 77195 (+1279 this week) · a-stock, ai-agent, aigc, llm, quant, quantitative-finance, quantitative-trading

**What it does:** An LLM-powered Python system that pulls multi-market stock data (A-share, HK, US, JP, KR, TW, AU) daily, runs AI analysis, and pushes a scored decision dashboard to WeChat Work, Feishu, Telegram, Discord, Slack, or email.

**Why now:** The repo gained over 1,200 stars this week as builders look for ways to automate personal finance research with minimal infrastructure.

**Build with it:** Fork the repo, configure your watchlist and an OpenAI-compatible API key in the GitHub Actions workflow, and get daily AI stock reports pushed to a Telegram channel at zero compute cost.

## 10. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 97396 (+8409 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other ACP-compatible coding agents on your machine and exposes them through a single interface across desktop, web, iOS, and Android.

**Why now:** The repo gained over 8,400 stars this week as developers pushed for multi-agent orchestration that runs on personal hardware rather than vendor infrastructure.

**Build with it:** Install the `t3` CLI via the one-liner curl script, connect an existing Claude Code or Codex login, and use the Git worktree-per-thread feature to run isolated agent experiments with one-button diff review and PR creation.
