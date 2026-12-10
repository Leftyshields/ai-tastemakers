# Skill Tastemakers — Daily Brief — 2026-12-09

_Ranking: delta_7d · 10 repos · generated 2026-12-10T05:40:07.590Z_


## 1. cloudflare/security-audit-skill

https://github.com/cloudflare/security-audit-skill · ★ 83787 (+54543 this week) · —

**What it does:** A coding-agent skill that audits a full codebase for security defects, reviews per-branch changes in CI, and runs a six-phase multi-agent workflow that independently verifies each finding.

**Why now:** The repo hit the Hacker News front page this week with 213 points, surfacing it as the seed project behind Cloudflare's fleet-wide vulnerability discovery harness.

**Build with it:** Copy the `skills/security-audit` directory to `~/.claude/skills/`, then prompt Claude Code with "security audit this codebase" to get a report covering attack paths, impact, and a fix for each finding.

## 2. nextlevelbuilder/ui-ux-pro-max-skill

https://github.com/nextlevelbuilder/ui-ux-pro-max-skill · ★ 161808 (+4497 this week) · ai-skills, antigravity, claude, claude-code, codex, command-line, copilot, cursor-ai, html5, kiro, landing-page, mobile-ui, qoder, react, tailwindcss, trae, ui-design, uikit, windsurf-ai

**What it does:** A Python-based agent skill that injects 194 reasoning rules and 80 searchable UI styles into coding agents (Cursor, Copilot, Claude Code, Windsurf, and others) to push generated components toward professional UI/UX quality across React, HTML5, Tailwind, and mobile frameworks.

**Why now:** The repo picked up roughly 4,500 stars this week, a spike that suggests it is actively surfacing in community discussions and reaching builders who have not seen it yet.

**Build with it:** Install the `ui-ux-pro-max-cli` npm package and wire it into your existing Cursor or Claude Code workflow to give your agent access to the full style library when generating components.

## 3. hindsightai/hindsight <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/hindsightai/hindsight · ★ 68644 (+4126 this week) · agentic-ai, agents, ai-memory, memory

**What it does:** A Python-based agent memory system that learns from interactions over time using retain, recall, and reflect operations, outperforming RAG and knowledge-graph approaches on the LongMemEval benchmark.

**Why now:** The company behind the project rebranded from Vectorize to Hindsight AI this week and moved the repo to github.com/hindsightai, signaling a tighter product focus on agent memory specifically.

**Build with it:** Wrap an existing LLM call with Hindsight's LLM Wrapper integration (two lines of Python) to add persistent, learning memory to any agent without standing up extra infrastructure.

## 4. mukul975/Anthropic-Cybersecurity-Skills

https://github.com/mukul975/Anthropic-Cybersecurity-Skills · ★ 37344 (+3776 this week) · ai-agents, claude-code, cloud-security, cybersecurity, devsecops, ethical-hacking, incident-response, infosec, llm, malware-analysis, mcp, mitre-attack, nist-csf, osint, penetration-testing, red-team, security, security-automation, threat-hunting, threat-intelligence

**What it does:** A library of 818 structured cybersecurity skills across 34 domains, each following the agentskills.io standard and mapped to MITRE ATT&CK, NIST CSF 2.0, MITRE ATLAS, D3FEND, NIST AI RMF, and MITRE F3, so AI agents can reason over expert-level security guidance.

**Why now:** The repo gained 3,776 stars this week, a sharp jump that tracks growing builder interest in agent-native security tooling.

**Build with it:** Point Claude Code or Cursor at the skill library as a context source, then run a threat-hunting or incident-response workflow to get framework-mapped guidance directly in the agent's replies.

## 5. heygen-com/hyperframes

https://github.com/heygen-com/hyperframes · ★ 98064 (+3594 this week) · agent-skills, ai, ai-agents, ai-video, ai-video-editor, animation, claude-code, ffmpeg, gsap, html, html-to-video, mcp, motion-graphics, puppeteer, remotion-alternative, rendering, typescript, video-editing, video-editor, video-generation

**What it does:** An open-source TypeScript framework by HeyGen that converts HTML, CSS, JavaScript, and media into deterministic MP4 videos, with an optional Studio app and agent-skill integrations for Claude Code, Codex, and Cursor.

**Why now:** The repo gained over 3,500 stars this week alongside the launch of HyperFrames Studio, a hosted AI video editor built on the same open-source rendering core.

**Build with it:** Install the CLI and point Claude Code at your project using the published agent skill to generate and iterate on MP4 videos by writing plain HTML.

## 6. xerj-org/xerj

https://github.com/xerj-org/xerj · ★ 26746 (+3428 this week) · agent-memory, ai-agents, bm25, claude-code, cli, code-search, cursor, database, elasticsearch, full-text-search, hybrid-search, jsonl, local-first, mcp, mcp-server, model-context-protocol, rag, rust, search-engine, vector-search

**What it does:** A single Rust binary (XERJ) that indexes code, docs, logs, JSONL/CSV, and PDFs for BM25 full-text, vector, and hybrid search, with a native MCP server and an Elasticsearch-compatible API, so agents get searchable local memory without external services.

**Why now:** The project shipped rc.101 this week with XERJ Query-1 as a new capability and landed the top Rust repository of the week on Trendshift with 3,428 stars added.

**Build with it:** Point an MCP client like Claude Code or Cursor at the XERJ MCP server endpoint to give your agent persistent, searchable memory over a local corpus without any external infrastructure.

## 7. stablyai/orca

https://github.com/stablyai/orca · ★ 170268 (+19468 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** An open-source agent IDE (Orca) that runs a fleet of AI coding bots, including Claude Code, Codex, and Grok, across parallel workspaces with orchestration, chat or terminal modes, and mobile access for async review.

**Why now:** The repo gained nearly 20,000 stars this week, making this a good moment to evaluate it before the tooling and conventions around it solidify.

**Build with it:** Connect an existing Claude Code subscription in Orca's bot config, then trigger it from a Slack message to open a pull request against a real bug without leaving the chat.

## 8. awesome-selfhosted/awesome-selfhosted

https://github.com/awesome-selfhosted/awesome-selfhosted · ★ 344795 (+2321 this week) · awesome, awesome-list, cloud, free-software, hosting, privacy, self-hosted, selfhosted

**What it does:** A curated directory of free-software network services and web applications you can host on your own servers, covering categories from analytics and automation to email, CMS, and federated identity.

**Why now:** The repo gained over 2,300 stars this week, reflecting continued builder interest in cutting SaaS dependencies across infrastructure stacks.

**Build with it:** Browse the HTML version at awesome-selfhosted.net to find a self-hosted replacement for a specific SaaS tool you currently pay for, then follow the linked source repo to deploy it.

## 9. NousResearch/hermes-agent

https://github.com/NousResearch/hermes-agent · ★ 269749 (+2069 this week) · ai, ai-agent, ai-agents, anthropic, chatgpt, claude, claude-code, codex, hermes, hermes-agent, llm, nous-research, openai

**What it does:** A self-improving Python agent from Nous Research (hermes-agent) that creates and refines skills from experience, maintains cross-session memory, and runs on any model or infrastructure via a single `hermes model` switch.

**Why now:** The repo crossed 269,000 stars this week, rapid uptake at a moment when persistent, model-agnostic agents are a live builder priority.

**Build with it:** Point it at your own OpenAI-compatible endpoint using `hermes model`, then run a complex task and watch it generate reusable skills to validate the autonomous skill-creation loop firsthand.

## 10. hugohe3/ppt-master

https://github.com/hugohe3/ppt-master · ★ 83601 (+1677 this week) · ai-agent, aippt, office, powerpoint, powerpoint-generation, ppt, pptx, presentation, slide, slides

**What it does:** A Python tool that converts documents, PDFs, and topics into natively editable PPTX files with real shapes, transitions, animations, data-backed charts, and audio narration generated from speaker notes.

**Why now:** The repo gained 1,677 stars this week on Trendshift, coinciding with the project's integration of Kimi K3, a newly released open 3T-class model with a 1-million-token context window.

**Build with it:** Point PPT Master at a PDF or DOCX via its CLI, supply your own `.pptx` template to enforce brand styles, and get a fully editable deck without touching a slide editor.
