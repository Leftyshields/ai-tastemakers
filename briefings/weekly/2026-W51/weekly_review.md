# Tastemakers Weekly — 2026-W51

_2026-12-14 – 2026-12-20 · generated 2026-12-20T19:18:29.088Z_

Three reads of the same week, in order: **strategy**, then **the stack**, then **the counts**.

## For executives

The week of December 14-20 showed strong momentum around tools that let AI agents do work that previously required humans at a keyboard. DSH Go brought a DeepSeek-based coding agent runtime to mobile devices including Android, iOS, and HarmonyOS. Sculta offered a tiny Rust-based 3D modeling engine built specifically for AI pipelines, signaling that purpose-built infrastructure for agents is maturing fast. Freefall, a voice-and-screen agent for all major desktop platforms, and T3 Code, a unified control plane for running multiple coding agents side by side, both appeared in both the open-source and agent-skills charts, suggesting the market is consolidating around multi-model, multi-platform orchestration. The quarter's watch item: teams that standardize on a single agent control plane now will have a meaningful head start when enterprises begin auditing and governing agent activity at scale.

## For AI generalists

The builder stack shifted noticeably toward agent infrastructure this week. Sculta is the most architecturally interesting new entry: a 1.7 MB pure-Rust headless 3D modeling engine designed from the ground up to fit inside agent pipelines, complete with an MCP server and WASM target, so an agent can generate or manipulate geometry without spinning up a full Blender instance. HyperFrames from HeyGen takes a similar "headless rendering for agents" angle but for video, turning HTML and CSS into deterministic MP4s that Claude Code, Codex, or Cursor can produce and edit programmatically.

On the orchestration side, both T3 Code and Orca (the agent IDE from StablyAI) stayed in the charts all week. T3 Code is a control plane that routes work across Claude Code, Codex, and other ACP-compatible agents through one interface on desktop, web, and mobile. Orca runs those same agents in parallel workspaces with its own orchestration layer. The Cloudflare security-audit skill was the week's top performer in the skills chart: it spins up isolated sub-agents to find vulnerabilities, cross-checks findings independently, and produces structured reports with attack paths and suggested fixes, a good example of how multi-agent verification is becoming a first-class pattern.

## The numbers

All rankings this week use a 7-day star-delta window, so repos that launched earlier in the week and held attention look better than something that spiked on a single day. The skills chart total (225,722 stars gained across 46 repos) runs notably higher than the open-source chart (179,740 across 41 repos), which partly reflects that several cross-edition repos, 19 appeared in both lists, accumulate counts in each bucket independently rather than being deduplicated across them.

- **AI Tastemakers:** 41 unique repos · +179,740 stars gained (max 7d delta per repo) · top topics: mcp, ai-agents, claude-code, llm, ai
- **Skill Tastemakers:** 46 unique repos · +225,722 stars gained (max 7d delta per repo) · top topics: claude-code, agent-skills, ai-agents, codex, mcp
- **Both lists:** 19 repo(s) appeared in OSS and Skills (Ryze-AI-Adgent/open-seo-mcp-claude-skills, ahujasid/mcp-for-blender, career-ops-hq/career-ops, citrolabs/ego-lite, clipy-recorder/clipy, doorlessai/explainer-video, emilkowalski/skills, heygen-com/hyperframes, kajisho5/ffmpeg-skill, lemomo-ai/lemo-opuscar, morluto/rea, mvanhorn/last30days-skill, obsidianmd/obsidian-skills, pingdotgg/t3code, shanraisshan/claude-code-best-practice, tt-a1i/archify, walidboulanouar/freefall, yihui-dev/awesome-opus5-5-videos, yikart/AiToEarn)
- **How we ranked this week:** delta_7d
- **Held the OSS list:** ccch1mneyyy/dsh-Go (7d), wrong-nebula/sculta (7d), heygen-com/hyperframes (6d), BaaRai/ARTEX (4d), pingdotgg/t3code (4d), walidboulanouar/freefall (4d), BitterSecurity/Decepticon (3d), mvanhorn/last30days-skill (2d)
- **Held the Skills list:** stablyai/orca (7d), heygen-com/hyperframes (6d), pingdotgg/t3code (6d), walidboulanouar/freefall (4d), cloudflare/security-audit-skill (3d), morluto/rea (3d), hindsightai/hindsight (2d)

Today's ranked lists: [AI Tastemakers](../briefings/2026-12-20.html) · [Skill Tastemakers](../skills/briefings/2026-12-20.html)
