# Skill Tastemakers — Daily Brief — 2026-12-25

_Ranking: delta_7d · 10 repos · generated 2026-12-25T20:31:45.097Z_


## 1. stablyai/orca

https://github.com/stablyai/orca · ★ 213194 (+18947 this week) · ade, agent-ide, ai-agents, automation, bot, claude-code, codex, ghostty, grok-bot, hermes-agent, mobile-app, openclaw, opencode, orchestration, pi, runtime, swarm, terminal, worktrees, yc-backed

**What it does:** Orca is an open-source agent IDE that runs a fleet of bots powered by your existing Claude Code, Codex, or Grok subscriptions across desktop, mobile, and remote runtimes, with orchestration, Slack/Linear/GitHub integration, and a chat-or-terminal interface.

**Why now:** The project surfaced on Hacker News this week as an open-source alternative to Conductor plus Ghostty, drawing early community attention at v1.4.323 with active releases.

**Build with it:** Connect an existing Claude Code or Codex subscription, trigger a bot from a Slack message to open a pull request, and review the diff inside the Orca desktop app.

## 2. walidboulanouar/freefall

https://github.com/walidboulanouar/freefall · ★ 43572 (+13514 this week) · ai-agent, claude, computer-use, desktop-agent, gemini, linux, llm, macos, mcp, open-source, openai, screen-agent, skydive-alternative, swift, swiftui, voice-assistant, voice-control, windows

**What it does:** Freefall is an open-source voice and screen agent for Mac, Windows, and Linux that streams your screen and voice to any model (OpenAI, Anthropic, Gemini, OpenRouter, or local) and acts on your desktop in real time.

**Why now:** Version 0.3.1 just dropped, the project crossed 13,000 stars this week, and HN threads are actively comparing it to OpenAI Skydive.

**Build with it:** Point Freefall at a local model via OpenRouter to prototype a hands-free desktop workflow without sending screen data to a third-party API.

## 3. cheaper-inference/OmniRoute

https://github.com/cheaper-inference/OmniRoute · ★ 96388 (+1550 this week) · a2a, ai-agents, ai-gateway, anthropic, claude, claude-code, cline, codex, copilot, cursor, deepseek, free-ai, gemini, kimi, llm-gateway, mcp, openai, openai-proxy, qwen, token-saver

**What it does:** OmniRoute is a self-hosted, OpenAI-compatible gateway that routes requests across 541 AI providers, with quota-aware fallback across 78 free-tier providers covering 311 models, plus RTK and Caveman prompt compression to stretch those quotas further.

**Why now:** The project shipped v3.8.56 and picked up roughly 1,550 stars this week, at a moment when free-tier API limits are a real constraint for most indie builders.

**Build with it:** Point your existing Claude Code, Cursor, or Cline config at OmniRoute's `/v1` endpoint to get automatic fallback across free Gemini, Claude, and GPT quotas without touching anything else in your toolchain.

## 4. Leonxlnx/cinetic

https://github.com/Leonxlnx/cinetic · ★ 12834 (+9048 this week) · agent-skills, claude-code, claude-skills, launch-video, motion-design, remotion

**What it does:** Cinetic Studio is an agent skill that takes a written brief and produces a rendered motion-design film with editable source code, directing script, animation, music, and export through your coding agent.

**Why now:** The v3 release dropped this week with a new Studio skill layer, Codex CLI and Claude Code plugin installers, and a one-minute showcase film as a concrete worked example.

**Build with it:** Install the skill with `npx skills add Leonxlnx/cinetic --skill cinetic-studio`, then prompt your agent with a brief to generate a 20 to 30 second product demo film you can re-cut by editing the source TypeScript.

## 5. remotion-dev/remotion

https://github.com/remotion-dev/remotion · ★ 81509 (+1288 this week) · javascript, react, video

**What it does:** Remotion lets you build and render videos programmatically using React components, with support for agentic, interactive, and batch rendering workflows.

**Why now:** The repo gained 1,288 stars this week, and the README now prominently features agent-skill support that lets an AI agent turn a prompt directly into a rendered video.

**Build with it:** Scaffold a project with `npx create-video@latest`, wire in the Lambda renderer, and generate personalized videos at scale from a data feed.

## 6. f/prompts.chat

https://github.com/f/prompts.chat · ★ 181508 (+1188 this week) · ai, artificial-intelligence, awesome-list, chatgpt, chatgpt-prompts, claude, gemini, gpt, gpt-4, llm, machine-learning, nextjs, open-source, openai, prompt-engineering, prompts, prompts-chat, typescript

**What it does:** prompts.chat is an open-source library of curated AI prompts in CSV and Markdown formats, browsable via a Next.js web app and downloadable as a Hugging Face dataset, compatible with ChatGPT, Claude, Gemini, and other LLMs.

**Why now:** The repo gained 1,188 stars this week as teams standardize prompt workflows across multiple LLM providers and look for ready-made starting points.

**Build with it:** Pull `prompts.csv` directly into your app or fine-tuning pipeline using the [Hugging Face dataset](https://huggingface.co/datasets/fka/prompts.chat) to seed a role-based prompt selector without writing prompts from scratch.

## 7. pingdotgg/t3code

https://github.com/pingdotgg/t3code · ★ 112061 (+7292 this week) · agent-orchestration, agents, ai, chatgpt, claude, claude-code, code, vibe-coding

**What it does:** T3 Code is an open-source control plane, a single interface for running Claude Code, Codex, and other ACP-compatible coding agents on your machine, exposed across desktop, web, iOS, and Android.

**Why now:** The repo gained over 7,000 stars this week as Claude Code and Codex mature into daily developer workflows and builders look for ways to orchestrate multiple agents from one place.

**Build with it:** Install the `t3` CLI via the one-liner, sign into an existing Claude Code or Codex session, and use the phone app to approve agent commands remotely over Tailscale without changing your local agent setup.

## 8. morluto/rea

https://github.com/morluto/rea · ★ 510732 (+6882 this week) · agent-skills, ai, android, claude-code, cli, cpp, dsh-plugin, html, java, javascript, linux, mcp, nodejs, python, rea, react, rust, security, touhou, typescript

**What it does:** REA is an MCP-compatible toolkit that lets a coding agent inspect compiled binaries, app behavior, and network traffic using tools like Hopper, Ghidra, and IDA, then return structured evidence such as disassembled functions and module relationships.

**Why now:** The repo crossed 510,000 stars with nearly 7,000 added this week, signaling a sharp surge in builder attention around agent-driven reverse engineering workflows.

**Build with it:** Run `npx rea-agents setup`, connect it to your MCP-compatible agent, then point it at a local binary to get annotated disassembly your agent can reference while writing reimplementations.

## 9. mlflow/mlflow <span class="new-repo-badge" style="display:inline-block;margin-left:0.5rem;padding:0.125rem 0.5rem;border-radius:9999px;border:1px solid #a7f3d0;background:#ecfdf5;color:#047857;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.06em;line-height:1.2;text-transform:uppercase;vertical-align:middle;white-space:nowrap;">New</span>

https://github.com/mlflow/mlflow · ★ 30256 (+963 this week) · agentops, agents, ai, ai-governance, apache-spark, evaluation, langchain, llm-evaluation, llm-observability, llmops, machine-learning, mlflow, mlops, model-management, observability, open-source, openai, prompt-engineering, self-hosted, tracing

**What it does:** MLflow is an open-source platform for tracing, evaluating, and monitoring AI agents, LLMs, and ML models, with built-in prompt management, an AI Gateway, and self-hosting via Docker or Kubernetes.

**Why now:** The repo gained roughly 963 stars this week, tracking a broader push to move agent prototypes toward production-grade observability.

**Build with it:** Point `mlflow.set_tracking_uri` at a local MLflow server, call `mlflow.openai.autolog()`, and get full trace capture for any OpenAI Responses API call with no further code changes.

## 10. Leonxlnx/unlazy

https://github.com/Leonxlnx/unlazy · ★ 4763 (+963 this week) · ai-agents, claude, claude-code, llm, productivity, prompt-engineering, skill

**What it does:** unlazy is a Node.js skill for Claude Code and Codex CLI that enforces completion discipline by requiring a pre-written acceptance ledger of runnable gate checks, then verifying the agent's returned work against those gates before marking anything done.

**Why now:** The repo gained nearly 1,000 stars this week as builders look for practical tooling to counter the model laziness and premature task-completion problems documented in 2025 to 2026 research.

**Build with it:** Copy `templates/gates-leaf.md` to `GATES.md` for your next Claude Code task, define your acceptance checks there, and run `node scripts/gate-check.mjs --approve GATES.md` to execute and fingerprint each gate against the agent's output.
