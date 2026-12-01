---
lead: "Checked Dec 1, 2026. Of 31 open source AI projects first featured in the AI Tastemakers digest in June 2026, 29 are still shipping and 2 are quiet. One of the quiet two was busy in November, then archived."
---

# Dead or Alive: December 2026

_**Checked Dec 1, 2026.** This check went back to the open source AI projects first featured in the digest in June 2026. It asked if they are still being built. Of 31 projects, 29 are still shipping and 2 are quiet. The Lab does not call any project dead._

New to AI Tastemakers? It is a free site that ranks trending open source AI projects every day and has Claude write a short brief on each. The [Lab](https://leftyshields.github.io/ai-tastemakers/lab/) is where changes to the site and checks like this one run in public. Every result gets posted, including the ones where nothing changed.

## The idea

Each brief on AI Tastemakers points builders at something to try. A few months later, a fair follow-up is whether anyone is still working on it. A project that ships every week is a different bet than one that stopped in August.

The series is called Dead or Alive. The labels are calmer: still shipping or quiet. This check measures work on a project. It does not rate the tool. A quiet project can still work fine, and a busy one can still be the wrong fit.

## The change

The check started from every project that first appeared in the digest in June 2026 and showed up in at least 5 digests. A digest is one daily edition of AI Tastemakers. That list had 32 entries.

One project appeared twice in June, under its old name and its new one. Counted once, the list holds 31 unique projects. The table uses each project's current GitHub name. Three projects have moved since June:

- headroomlabs-ai/headroom, formerly chopratejas/headroom. Both names were on the June list.
- career-ops-hq/career-ops, formerly santifer/career-ops.
- OpenMontageInc/OpenMontage, formerly calesthio/OpenMontage.

For each project, the check read public GitHub activity from Nov 1 to Dec 1, 2026. Three terms matter:

- A commit is one saved change to the project's code.
- A release is a packaged version that people can download or install.
- An archived project has been set to read only by its owner, so it takes no new changes.

## How to tell if it worked

Each project gets one of two labels, based only on that window.

| Label | What it means |
|---|---|
| Still shipping | At least one commit or release from Nov 1 to Dec 1, 2026, and not archived |
| Quiet | No commit or release in that window, or archived |

The commit counts stop at a cap. In the table, 100 means 100 or more, and 30+ means more than 30. Neither one is an exact count. A last push is the most recent date new changes reached the project on GitHub.

## What happened

29 of 31 projects are still shipping. 2 are quiet.

The two quiet projects got there in different ways:

- esengine/DeepSeek-Reasonix was busy in the window. It had commits and releases, with v2.61.0 on Nov 12. Then it was archived on GitHub. Its last push was Nov 12.
- mukul975/Anthropic-Cybersecurity-Skills has had no pushes since Aug 31, 2026. Its last release, v1.3.0, came out Jun 22, 2026. It first appeared in the digest on Jun 9, 2026.

Three projects are still shipping, but only just. Each had 3 commits and no releases in the window:

- elder-plinius/CL4R1T4S, last push Nov 9. It has never listed a release.
- microsoft/markitdown, last push Nov 7. Its last release was v0.1.9 on Oct 21.
- DietrichGebert/ponytail, last push Nov 22. Its last release was v5.3.3 on Oct 29. It also has the most digests in this set, 128.

JuliusBrussee/caveman is still shipping too, with v5.1.0 on Nov 30. A separate Lab test borrowed Caveman's habit of trimming wordy text and tried it on the digest's own prompt. That test was about the digest, not about Caveman. Its [writeup](https://leftyshields.github.io/ai-tastemakers/lab/posts/EXP-20260913-caveman-compress-skills.html) is on the way.

### All 31 projects

All dates are in 2026. Digests counts how many daily editions featured the project. Commit counts of 100 and 30+ are caps, not exact counts.

| Project (current name) | First digest | Digests | Commits, Nov 1 to Dec 1 | Releases, Nov 1 to Dec 1 | Latest release | Last push | Label | Note |
|---|---|---|---|---|---|---|---|---|
| Imbad0202/academic-research-skills | Jun 7 | 11 | 88 | 5 | Nov 26 | Dec 1 | still shipping |  |
| Leonxlnx/taste-skill | Jun 7 | 41 | 33 | 2 | Nov 7 | Nov 26 | still shipping |  |
| Panniantong/Agent-Reach | Jun 7 | 78 | 78 | 1 | Nov 1 | Nov 24 | still shipping |  |
| headroomlabs-ai/headroom | Jun 7 | 15 + 12 | 30+ | 4 | Nov 22 | Dec 1 | still shipping | listed in June as chopratejas/headroom (15) and headroomlabs-ai/headroom (12), counted once |
| esengine/DeepSeek-Reasonix | Jun 7 | 11 | 100 | 10 | Nov 12 | Nov 12 | quiet | archived on GitHub |
| mvanhorn/last30days-skill | Jun 7 | 17 | 100 | 10 | Nov 28 | Dec 1 | still shipping |  |
| rohitg00/ai-engineering-from-scratch | Jun 7 | 23 | 100 | 6 | Nov 30 | Nov 30 | still shipping |  |
| career-ops-hq/career-ops | Jun 7 | 11 | 100 | 6 | Dec 1 | Dec 1 | still shipping | moved from santifer/career-ops |
| JuliusBrussee/caveman | Jun 8 | 25 | 100 | 10 | Nov 30 | Nov 30 | still shipping |  |
| heygen-com/hyperframes | Jun 8 | 16 | 100 | 10 | Nov 30 | Dec 1 | still shipping |  |
| ruvnet/RuView | Jun 8 | 14 | 67 | 10 | Nov 25 | Dec 1 | still shipping |  |
| D4Vinci/Scrapling | Jun 9 | 7 | 80 | 2 | Nov 29 | Dec 1 | still shipping |  |
| datawhalechina/hello-agents | Jun 9 | 7 | 10 | 0 | Jul 17 | Nov 13 | still shipping |  |
| hugohe3/ppt-master | Jun 9 | 13 | 89 | 3 | Nov 30 | Dec 1 | still shipping |  |
| ZhuLinsen/daily_stock_analysis | Jun 11 | 12 | 100 | 2 | Nov 16 | Dec 1 | still shipping |  |
| elder-plinius/CL4R1T4S | Jun 12 | 12 | 3 | 0 | none | Nov 9 | still shipping | light activity |
| NousResearch/hermes-agent | Jun 14 | 65 | 100 | 10 | Dec 1 | Dec 1 | still shipping |  |
| affaan-m/ECC | Jun 14 | 49 | 100 | 0 | Oct 1 | Nov 30 | still shipping |  |
| farion1231/cc-switch | Jun 14 | 22 | 100 | 10 | Dec 1 | Dec 1 | still shipping |  |
| firecrawl/firecrawl | Jun 14 | 44 | 100 | 0 | Jun 19 | Dec 1 | still shipping |  |
| microsoft/markitdown | Jun 14 | 22 | 3 | 0 | Oct 21 | Nov 7 | still shipping | light activity |
| DietrichGebert/ponytail | Jun 13 | 128 | 3 | 0 | Oct 29 | Nov 22 | still shipping | light activity |
| DeusData/codebase-memory-mcp | Jun 12 | 26 | 100 | 0 | Oct 16 | Nov 29 | still shipping |  |
| tw93/Pake | Jun 20 | 8 | 30+ | 0 | none | Dec 1 | still shipping |  |
| palmier-io/palmier-pro | Jun 21 | 8 | 6 | 8 | Dec 1 | Dec 1 | still shipping |  |
| asgeirtj/system_prompts_leaks | Jun 22 | 14 | 87 | 0 | none | Nov 29 | still shipping |  |
| mukul975/Anthropic-Cybersecurity-Skills | Jun 9 | 5 | 0 | 0 | Jun 22 | Aug 31 | quiet |  |
| OpenMontageInc/OpenMontage | Jun 24 | 36 | 30+ | 0 | none | Nov 16 | still shipping | moved from calesthio/OpenMontage |
| JCodesMore/ai-website-cloner-template | Jun 25 | 6 | 9 | 1 | Nov 26 | Dec 1 | still shipping |  |
| xbtlin/ai-berkshire | Jun 28 | 9 | 30+ | 0 | Apr 7 | Nov 27 | still shipping |  |
| nextlevelbuilder/ui-ux-pro-max-skill | Jun 29 | 19 | 30+ | 0 | Aug 13 | Dec 1 | still shipping |  |

If a project from an old brief is on your list, the table shows whether it is still getting work. For the 2 quiet ones, check the project's GitHub page before you build on it.

### More

- All Lab tests and checks: [Tastemakers Lab](https://leftyshields.github.io/ai-tastemakers/lab/)
- Today's picks: [AI Tastemakers](https://leftyshields.github.io/ai-tastemakers/)