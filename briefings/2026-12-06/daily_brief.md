# AI Tastemakers — Daily Brief — 2026-12-06

_Ranking: delta_7d · 10 repos · generated 2026-12-06T22:19:58.759Z_


## 1. affaan-m/ECC

https://github.com/affaan-m/ECC · ★ 317671 (+4727 this week) · ai-agents, anthropic, claude, claude-code, developer-tools, llm, mcp, productivity

**What it does:** ECC is an agent harness that bolts skills, persistent memory, security controls, and research-first workflows onto existing coding agents like Claude Code, Codex, Cursor, and Opencode.

**Why now:** The repo picked up over 4,700 stars this week at the same moment Claude Code and MCP-based agent tooling are seeing rapid adoption, putting it among GitHub's trending repositories.

**Build with it:** Install the `ecc-universal` npm package and wire it into an existing Claude Code or Cursor project to layer persistent memory and agent security controls onto your current coding workflow.

## 2. Leonxlnx/taste-skill

https://github.com/Leonxlnx/taste-skill · ★ 126383 (+3359 this week) · agent-skills, ai-agents, anti-slop, claude-code, codex, cursor, design-system, frontend, landing-page, ui-design, web-design

**What it does:** Taste Skill is a set of agent skills for tools like Cursor, Codex, and Claude Code that inject art direction, reference images, and a browser-based visual check into the coding agent loop, pushing back against the generic-looking UIs that AI tends to produce by default.

**Why now:** The repo gained over 3,000 stars this week, tracking a sharp rise in developer frustration with visually indistinct AI-generated interfaces and an active search for practical fixes.

**Build with it:** Drop the skill files into your Cursor or Claude Code project config and point an existing landing page build at them to get reference-image-grounded design feedback instead of default AI page output.

## 3. yetone/magpie

https://github.com/yetone/magpie · ★ 46207 (+2992 this week) · ai-agents, chatgpt, claude, claude-code, codex, deepseek, gemini-cli, github-copilot, glm, kimi, linux, llm, llm-gateway, macos, windows

**What it does:** Magpie is a local gateway that pools multiple AI subscriptions, including Claude, ChatGPT, Copilot, GLM, and Kimi, into one endpoint so any coding agent can draw from any plan and fall back to the next when one runs out of quota.

**Why now:** The repo gained nearly 3,000 stars this week, likely driven by builders juggling competing subscription plans as Claude, Codex, and Gemini CLI all launched in close succession.

**Build with it:** Point Claude Code at Magpie's local gateway and configure a GLM Coding Plan key alongside your Claude Max subscription, so Claude Code automatically falls back to GLM when Claude hits its limit.

## 4. NousResearch/hermes-agent

https://github.com/NousResearch/hermes-agent · ★ 268767 (+1762 this week) · ai, ai-agent, ai-agents, anthropic, chatgpt, claude, claude-code, codex, hermes, hermes-agent, llm, nous-research, openai

**What it does:** Hermes Agent is a self-improving Python AI agent from Nous Research that builds skills from past sessions, searches prior conversation history, and runs across terminals, messaging platforms, and serverless backends including Modal and Daytona.

**Why now:** The repo crossed 268,000 stars with 1,762 added this week, a spike tied to its recent public launch and Desktop release.

**Build with it:** Point it at your own model endpoint using `hermes model` and wire it into Telegram via the built-in gateway to get a persistent, skill-accumulating agent running on a $5 VPS without touching your local machine.

## 5. wrong-nebula/forma <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/wrong-nebula/forma · ★ 11126 (+1524 this week) · 3d, 3mf, ai-agents, cad, gltf, mcp, rust, step

**What it does:** Forma is a roughly 1.7 MB pure-Rust headless 3D polyhedral modeling engine built for AI agents, replacing the 953 MB headless Blender stack with a declarative pipe language, manifold CSG boolean operations, GLB/STEP/3MF export, and a zero-GPU PNG renderer.

**Why now:** The repo gained 1,524 stars this week as builder interest in lightweight, MCP-native CAD tooling for agent workflows jumped sharply.

**Build with it:** Wire Forma's MCP server into an existing LLM agent and call the fused `eval+out[]` tool to generate and export a parametric model in a single turn, replacing any headless Blender subprocess in your pipeline.

## 6. morluto/rea

https://github.com/morluto/rea · ★ 491371 (+8113 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that lets AI coding agents inspect native binaries, JavaScript/Electron apps, .NET assemblies, and websites without source code, then explain how features work and reproduce them in your project.

**Why now:** The repo is gaining over 8,000 stars this week, tracking a spike in interest around agent-driven reverse engineering workflows.

**Build with it:** Install the `rea-agents` npm package, wire it to an MCP-compatible agent like Claude Code, then prompt the agent to investigate a closed-source app feature and generate a working reimplementation.

## 7. BaaRai/ARTEX

https://github.com/BaaRai/ARTEX · ★ 33408 (+7729 this week) · ai, ai-agents, artex, autonomous-agents, bug-bounty, docker, golang, linux, llm, mcp, nextjs, penetration-testing, pentest, postgresql, rea, red-team, security, security-automation, sqlite, typescript

**What it does:** ARTEX is a self-hosted, LLM-driven penetration testing platform where a planner decomposes goals into intents, workers execute them with real tools, and every finding is tied to captured HTTP traffic through a dual-graph audit trail.

**Why now:** The repo gained 7,729 stars this week as autonomous offensive security tooling drew a surge of community attention.

**Build with it:** Point ARTEX at a staging environment, wire in a local Ollama endpoint via the `.env` config, and let the planner run a scoped recon goal to validate the asset graph and evidence-capture workflow end to end.

## 8. ethanplusai/sellbird

https://github.com/ethanplusai/sellbird · ★ 8754 (+1136 this week) · ai-agent, autonomous-agent, claude, claude-code, codex, cold-email, email-verification, grok, grok-bot, harvey, lead-generation, outreach, prospecting, python, sales-agent, sales-automation, sellbird

**What it does:** Sellbird is an open-source Python outreach platform that finds target companies, identifies decision-makers, verifies emails, writes personalized cold emails, sends them, handles replies, and holds everything behind a local approval gate before anything goes out.

**Why now:** Version 0.5 shipped agent integration via `sellbird connect`, embedding the tool directly inside Claude Code, Claude desktop, and Codex so pending campaigns surface as chat cards with one-click approval.

**Build with it:** Run `sellbird connect` inside Claude Code, then query your agent with "What needs me?" to surface pending email approvals and campaign stats without leaving the chat.

## 9. unslothai/unsloth

https://github.com/unslothai/unsloth · ★ 81634 (+1133 this week) · agent, ai, chatgpt, deepseek, fine-tuning, gemma, image-generation, llama, llm, llms, openai, python, qwen, reinforcement-learning, self-hosted, stable-diffusion, text-to-speech, tts, ui, unsloth

**What it does:** Unsloth is a desktop app for Windows, macOS, and Linux that lets you run and fine-tune LLMs, diffusion models, and audio models locally across NVIDIA, AMD, and Intel GPUs as well as CPUs, using formats including GGUF, MLX, and NVFP4.

**Why now:** The repo gained over 1,100 stars this week alongside new model support for Qwen4, MiniMax-H3, and DeepSeek-V4, making it a live snapshot of the fast-moving local-inference landscape.

**Build with it:** Point the MCP integration at your local Unsloth instance to give Claude Code or Codex a self-hosted model backend without sending code to external APIs.

## 10. elementalsouls/Claude-BugHunter

https://github.com/elementalsouls/Claude-BugHunter · ★ 35862 (+7385 this week) · ai-security, anthropic, application-security, bug-bounty, bugbounty, bugcrowd, claude, claude-code, claude-skills, ethical-hacking, hackerone, offensive-security, pentesting, red-team, security-tools, web-security

**What it does:** Claude-BugHunter is a Claude Code skill bundle, a plugin that extends Claude Code's context with security-specific knowledge, loading 85 skills and 16 slash commands covering 24 vulnerability classes, enterprise identity attack chains, and 681 curated HackerOne report patterns whenever you describe a target.

**Why now:** The repo gained 7,385 stars this week as Claude Code's plugin and skills system attracted builders looking to turn it into a programmable security workflow surface.

**Build with it:** Install via `/plugin marketplace add elementalsouls/Claude-BugHunter` inside Claude Code, then use the `hunt` engagement scaffolder to generate scoped folder structures and trigger skill-loading against a target like OWASP Juice Shop before wiring in your own Burp MCP endpoint.
