# Skill Tastemakers — Daily Brief — 2026-11-28

_Ranking: delta_7d · 10 repos · generated 2026-11-28T22:08:18.544Z_


## 1. HKUDS/DeepTutor

https://github.com/HKUDS/DeepTutor · ★ 64006 (+2676 this week) · ai-agents, ai-tutor, clawbot, cli-tool, deepresearch, interactive-learning, learning, multi-agent-systems, rag

**What it does:** DeepTutor is a multi-agent tutoring system that uses RAG (retrieval-augmented generation) to answer questions about PDF documents interactively, with native desktop apps for macOS and Windows.

**Why now:** The project hit Hacker News this week and picked up over 2,600 new GitHub stars, so community momentum and issue activity are both high.

**Build with it:** Point the app at a technical paper or textbook PDF and use its agent-driven Q&A loop as the backend for a domain-specific study assistant.

## 2. milind-soni/OpenMausBot

https://github.com/milind-soni/OpenMausBot · ★ 28791 (+2316 this week) · ai-agents, claude-code, codex, computer-use, docker, electron, grok, grok-bot, grok-bot-alternative, self-hosted, typescript

**What it does:** OpenMausBot is an Electron desktop app that gives each AI agent (Claude or Codex) its own chat-contact persona, cloud VM, and connected apps, so you can talk to bots like teammates and approve their actions before they run.

**Why now:** The project is trending on Hacker News this week as a self-hosted alternative to Grok Bot, Meta Muse, and Cue by Manus, riding current interest in bring-your-own-agent desktop tools.

**Build with it:** Download the signed .dmg or .exe release, wire in your Claude or Codex API key, and test multi-agent task approval flows against your own local tooling.

## 3. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 82893 (+13541 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane that runs Claude Code, Codex, and other coding agents on your machine and unifies them in a single interface accessible from desktop, web, iOS, and Android.

**Why now:** The project crossed 82,000 stars this week and surfaced on Hacker News, with builder interest spiking around multi-agent orchestration workflows.

**Build with it:** Install the `t3` CLI via the one-liner curl script, connect it to an existing Claude Code or Codex login, and use the ACP provider interface to route tasks between agents mid-thread without touching each tool's own UI.

## 4. ersinkoc/phonebox <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/ersinkoc/phonebox · ★ 8292 (+1774 this week) · android, claude-code, codex, dashboard, desk-panel, dotnet, home-assistant, linux, macos, old-phone, smart-stack, stream-deck, system-monitor, tailscale, webhooks, widgets, windows

**What it does:** PhoneBox turns an old Android phone into a wired or Wi-Fi desk panel for Windows, Linux, and macOS, with 140 widgets covering PC stats, AI coding session quotas, media controls, and Home Assistant automation, all configured through a browser-based visual editor with no root or cloud account required.

**Why now:** The repo gained 1,774 stars this week alongside its v0.6 release and a live demo showing multi-page layouts with Claude Code, Codex, and OpenCode session monitoring.

**Build with it:** Wire up the Control Deck webhook surface to trigger macros or OBS scene switches directly from the phone's touch controls using the existing [Control Deck](docs/CONTROL-DECK.md) config.

## 5. stablyai/orca

https://github.com/stablyai/orca · ★ 143678 (+11802 this week) · agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, muse, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is a desktop, mobile, and remote IDE that runs fleets of AI agents (Claude Code, Codex, Grok) across parallel git worktrees, using a coordinator-worker orchestration model with bot integrations for Slack, Linear, and GitHub.

**Why now:** The repo gained nearly 12,000 stars this week, making now a good time to evaluate it before the tooling ecosystem around it solidifies.

**Build with it:** Connect the Orca Slack bot to an existing repo, assign it a bug-fix task, and use the desktop app to review the agent's pull request without writing any orchestration glue code yourself.

## 6. XinaTian/MROffice <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/XinaTian/MROffice · ★ 5479 (+1714 this week) · ai, ai-agent, claude-code, codex, copilot, cursor, document-editor, docx, embed, excel, mcp, mcp-server, microsoft-office-alternative, office-suite, pdf-editor, powerpoint, pptx, spreadsheet, word, xlsx

**What it does:** MR Office is an open-source, browser-based office suite covering documents, spreadsheets, presentations, PDF, and code, with an AI copilot that edits real Word, Excel, and PowerPoint files and an MCP server (a standard interface for programmatic tool access) for agent integration.

**Why now:** The repo gained 1,714 stars this week, with builder interest concentrated around its MCP server and embeddable editor capabilities.

**Build with it:** Point Claude, Cursor, or Codex at the MCP server to let your AI agent create and edit real .docx, .xlsx, and .pptx files directly from chat or code.

## 7. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 27228 (+11424 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** claude-bughunter is a Claude Code skill bundle that loads 85 skills and 16 slash commands covering 681 disclosed HackerOne report patterns across 24 vulnerability classes, plus enterprise identity and infrastructure attack chains for authorized red-team and bug-bounty work.

**Why now:** The repo gained over 11,000 stars this week as security practitioners evaluate Claude Code as an offensive research assistant.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then drop a Burp MCP connection into the config to get scope-aware payload suggestions inline with live traffic interception.

## 8. morluto/rea

https://github.com/morluto/rea · ★ 482115 (+9467 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP server that connects AI agents to tools for inspecting native binaries, JavaScript and Electron apps, .NET assemblies, and websites without access to source code.

**Why now:** The repo gained nearly 9,500 stars this week as builders explore agent-driven reverse engineering workflows.

**Build with it:** Run `npx rea-agents setup` to wire REA into your existing agent (Claude Code or similar) and have it explain how a competitor feature works down to the binary level.

## 9. rohitg00/ai-engineering-from-scratch

https://github.com/rohitg00/ai-engineering-from-scratch · ★ 81011 (+1256 this week) · agents, ai, ai-agents, ai-engineering, computer-vision, course, deep-learning, dsh, from-scratch, generative-ai, llm, machine-learning, mcp, python, rea, reinforcement-learning, rust, transformers, tutorial, typescript

**What it does:** A free, MIT-licensed curriculum of 542 lessons across 20 phases that teaches AI engineering by having you implement model internals, retrieval pipelines, and agent runtimes in Python, TypeScript, Rust, Julia, and Go.

**Why now:** The repo gained over 1,250 stars this week and is trending on GitHub, so community-contributed labs and issue discussions are especially active right now.

**Build with it:** Run `npx skills add rohitg00/ai-engineering-from-scratch` to load the curriculum into your coding agent, then work through a retrieval pipeline lab using your own documents as the test corpus.

## 10. usestrix/strix

https://github.com/usestrix/strix · ★ 78144 (+1233 this week) · agents, ai-hacking, ai-penetration-testing, ai-pentesting, ai-security, artificial-intelligence, bug-bounty, code-quality, ctf-tools, cybersecurity, cybersecurity-tools, ethical-hacking, hacking, llm-security, offensive-security, penetration-testing, pentesting-tools, red-teaming, security, security-automation

**What it does:** Strix runs autonomous AI penetration testing agents that execute code dynamically, find vulnerabilities, and produce working proof-of-concept exploits alongside remediation patches.

**Why now:** The repo sits at over 78,000 stars with 1,233 added this week, and a newly announced GitHub Actions integration lets teams gate pull requests on security findings with no setup required.

**Build with it:** Add the Strix GitHub Action to your CI workflow to automatically block PRs that introduce exploitable vulnerabilities before they merge.
