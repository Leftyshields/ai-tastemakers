# Skill Tastemakers — Daily Brief — 2026-12-20

_Ranking: delta_7d · 10 repos · generated 2026-12-20T19:16:19.709Z_


## 1. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 35777 (+24484 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for macOS, Windows, and Linux that streams your screen, listens to your voice, and controls the desktop using any model backend, including OpenAI, Anthropic, Gemini, OpenRouter, or a local model.

**Why now:** Version 0.3.0 shipped this week and the project crossed 24,000 stars in seven days, driven by Hacker News discussion framing it as a direct alternative to OpenAI Skydive.

**Build with it:** Clone the repo, run `make app` to build the Python brain and Freefall.app in one step, then swap in a local model endpoint to test voice-driven desktop automation without sending data to a third-party API.

## 2. tt-a1i/archify

https://github.com/tt-a1i/archify · ★ 112685 (+3500 this week) · agent-skills, ai-agents, architecture-diagram, claude-code, claude-skills, code-analysis, codex, coding-agents, deepseek-harness, developer-tools, diagrams, diagrams-as-code, dsh-plugin, flowchart, llm, mermaid, opencode, software-architecture, system-design, visualization

**What it does:** Archify is a JavaScript agent skill for Claude Code, Codex, Cursor, and similar tools that converts ideas, docs, or codebases into validated standalone HTML diagrams across 10 diagram types, with export to .excalidraw and .pptx.

**Why now:** v3.4.0 just shipped, and the repo picked up 3,500 stars this week alongside growing GitHub discussion activity.

**Build with it:** Drop Archify into a Claude Code session, point it at a local codebase, and get an interactive architecture diagram you can share offline as a single HTML file.

## 3. stablyai/orca

https://github.com/stablyai/orca · ★ 198571 (+20208 this week) · ade, agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of bots powered by your own Claude Code, Codex, or Grok subscriptions, with orchestration, multi-agent workspaces, and a mobile app for reviewing work on the go.

**Why now:** The project surfaced on Hacker News this week as an open-source alternative to Conductor plus Ghostty, and v1.4.316 just shipped, making it a live target for early integration work.

**Build with it:** Connect Orca to your Slack workspace using the built-in bot integration, point it at an existing Claude Code subscription, and have it autonomously file pull requests against a real repo when triggered by a Slack message.

## 4. heydamir/unslop

https://github.com/heydamir/unslop · ★ 32220 (+2598 this week) · —

**What it does:** unslop is a Claude Code, Codex, and Google Antigravity skill that audits AI-generated UI for telltale slop signals, including purple gradients, emoji labels, and uneven spacing, then rewrites the screen pass by pass across spacing, color, copy, type, and layout.

**Why now:** The repo gained roughly 2,600 stars this week, tracking a sharp builder reaction to AI-generated interfaces looking identical and a tipping point where "unslopping" is becoming a named workflow step.

**Build with it:** Install it as a Claude Code plugin with `claude plugin install unslop --marketplace heydamir/unslop`, then run `/unslop` on any dashboard or landing page to get a design audit and iterative fixes without leaving your coding session.

## 5. JuneYaooo/rea-video

https://github.com/JuneYaooo/rea-video · ★ 20624 (+2002 this week) · agent-skills, ai-video, aigc-detection, claude-code, codex, ffmpeg, prompt-engineering, remotion, reverse-engineering, short-video, shot-detection, subtitles, video-analysis, video-breakdown, video-editing, video-generation, videomd, vlm

**What it does:** rea-video is a CLI and agent plugin that reverse-engineers any video shot by shot, detecting whether each shot was filmed, AI-generated, or code-rendered, and outputs a structured VIDEO.md breakdown with remake instructions.

**Why now:** The repo gained 2,002 stars this week, landing at the top of Trendshift's daily rankings as short-video AI remakes become a common production workflow.

**Build with it:** Install it as a Claude Code plugin via `claude plugin install rea-video@rea-video`, then point it at a competitor's video to get a per-shot production breakdown you can feed directly into a generation prompt.

## 6. kangarooking/cangjie-skill <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/kangarooking/cangjie-skill · ★ 13873 (+1928 this week) · agent-workflows, ai-skills, automation, book-to-skill, knowledge-distillation, prompt-engineering, skill-generator, templates

**What it does:** Cangjie Skill extracts structured, callable AI Skills from books, long-form videos, and podcasts using the RIA-TV++ methodology, compiling them into router-style Skill packs deployable on OpenClaw, Claude Code, or DeepSeek Harness.

**Why now:** The v2.5.0 refresh dated 2026-09-13 tightened output validation to catch missing procedural steps and numeric values, making distilled Skills more reliable for agentic use.

**Build with it:** Point `scripts/cangjie.py` at a source transcript or PDF, compile a `single`-mode Skill, and install the output directory into Claude Code to invoke the extracted methodology as a callable agent command.

## 7. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 110936 (+10293 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** HyperFrames is an open-source TypeScript framework by HeyGen that converts HTML, CSS, JavaScript, and media into deterministic MP4 videos, with a companion Studio app and agent-skill integrations for Claude Code, Codex, and Cursor.

**Why now:** The repo crossed 10,000 stars this week, reflecting sharp builder interest in HTML-to-video rendering as a first-class agentic workflow primitive.

**Build with it:** Point Claude Code at the HyperFrames skill, write an HTML template with GSAP animations, and render it to MP4 via the CLI to validate the full HTML-to-video pipeline locally.

## 8. Ryze-AI-Adgent/open-seo-mcp-claude-skills <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills · ★ 13058 (+1280 this week) · ai-seo, ai-visibility, backlinks, claude, claude-code, claude-skills, dataforseo, generative-engine-optimization, geo, geo-mcp, keyword-research, llm-seo, mcp, mcp-server, open-source-seo, rank-tracking, seo, seo-audit, seo-mcp, seo-mcp-server

**What it does:** MIT-licensed Claude skills for running SEO audits, keyword research, rank tracking, backlink analysis, and AI referral review, optionally backed by a hosted Ryze MCP connector that pulls live Search Console and GA4 data.

**Why now:** The repo gained 1,280 stars this week, tracking a spike in builder interest around MCP-connected SEO tooling as Claude plugin workflows mature.

**Build with it:** Install the plugin via `claude plugin marketplace add Ryze-AI-Adgent/ryze-open-seo-mcp-claude-skills`, then prompt Claude with "run an SEO audit on mysite.com" to validate the core audit skill against your own Search Console exports.

## 9. MengTo/Skills <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/MengTo/Skills · ★ 11594 (+1263 this week) · —

**What it does:** A collection of copy-paste SKILL.md files covering 3D effects, game mechanics, and web UI techniques, each designed to be dropped directly into Codex, Claude Code, or Cursor as agent instructions.

**Why now:** The repo gained over 1,200 stars this week, tracking growing adoption of agentic coding workflows in Cursor and Claude Code.

**Build with it:** Hand the [Rain on Controls](agent-skills/web-design/rain-on-controls/SKILL.md) file to Claude Code with a target page and get glass-button rain effects without writing Three.js from scratch.

## 10. sickn33/agentic-awesome-skills <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/sickn33/agentic-awesome-skills · ★ 52646 (+1228 this week) · agent-skills, agentic-skills, ai-agent-skills, ai-agents, ai-coding, ai-workflows, antigravity, antigravity-skills, claude-code, claude-code-skills, codex-cli, codex-skills, cursor, cursor-skills, developer-tools, gemini-cli, gemini-skills, kiro, mcp, skill-library

**What it does:** Agentic Awesome Skills is a library of 3,882 reusable AI agent skills for Claude Code, Codex, Cursor, and Gemini CLI, with an AAS Core layer that adds local catalog discovery, agent-owned skill selection, and plan preview via CLI, MCP, and plugins.

**Why now:** The repo hit GitHub Trending Global Peak #3 and Python Peak #2 on December 20, 2026, pulling in 1,228 stars this week alone.

**Build with it:** Install a targeted subset of skills directly via GitHub CLI using the `--install-selected-skills` path and wire them into an existing Claude Code or Gemini CLI workflow.
