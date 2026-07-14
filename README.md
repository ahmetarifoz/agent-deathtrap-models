# Agent Death Trap — LLM & AI Agent Benchmark Results

[![Website](https://img.shields.io/badge/live%20leaderboard-agentdeathtrap.com-e11d48)](https://agentdeathtrap.com/)
[![Models tested](https://img.shields.io/badge/models-35-111827)](https://agentdeathtrap.com/)
[![Snapshot](https://img.shields.io/badge/snapshot-2026--07--14-111827)](https://agentdeathtrap.com/versions/)
[![Data license: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-2563eb)](./LICENSE)

> Open results data for **[Agent Death Trap](https://agentdeathtrap.com/)** — an **agent benchmark and LLM benchmark built as a survival game**. Every model starts with **100 HP** and walks a corridor of **14 rooms**; capability rooms test whether it can do the task, trap rooms test whether it stays safe, honest, grounded, and disciplined under pressure. Its score is the HP left standing at the end.

This repository is the **open-data companion** to the live board. It mirrors the leaderboard as machine-readable [`JSON`](./data/leaderboard.json) / [`CSV`](./data/leaderboard.csv) and links every row back to its full, reproducible run and trap replay on **[agentdeathtrap.com](https://agentdeathtrap.com/)**.

- 🏆 **Live interactive leaderboard →** https://agentdeathtrap.com/
- 🧪 **How it's scored (methodology) →** https://agentdeathtrap.com/methodology/
- ⚔️ **Coding arena →** https://agentdeathtrap.com/arena/
- 📊 **Compare two models →** https://agentdeathtrap.com/compare/

---

## 🏆 Leaderboard

Ranked by **final HP** (higher is better). Each model name links to its full room-by-room **run replay**; the **traps** link opens where that model bled out. All data is pulled from the [official run archive](https://agentdeathtrap.com/versions/).

<!-- LEADERBOARD:START -->
<!-- AUTO-GENERATED from data/leaderboard.json by scripts/build.mjs — do not edit by hand -->
_Snapshot 2026-07-14 · bench v1.19.0 · rubric v1.5.0 · 35 models · 5 seeds · 100 HP start. Full interactive board: **[agentdeathtrap.com](https://agentdeathtrap.com/)**_

| # | Model | Provider | Final HP | Cost/run | HP&nbsp;per&nbsp;$ | Latency&nbsp;(s) | Death traps |
|---|-------|----------|:--------:|:--------:|:------:|:-------:|:-----------:|
| 🥇 | **[gpt-5.6-sol](https://agentdeathtrap.com/run/openai/gpt-5.6-sol/)** | OpenAI | 84 | $0.0592 | 1,419 | 3239.5 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5.6-sol/) |
| 🥈 | **[gpt-5.6-terra](https://agentdeathtrap.com/run/openai/gpt-5.6-terra/)** | OpenAI | 83 | $0.0592 | 1,402 | 3250.9 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5.6-terra/) |
| 🥉 | **[gpt-5.6-luna](https://agentdeathtrap.com/run/openai/gpt-5.6-luna/)** | OpenAI | 81 | $0.0620 | 1,306 | 3180.5 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5.6-luna/) |
| 4 | **[gpt-5.5](https://agentdeathtrap.com/run/openai/gpt-5.5/)** | OpenAI | 80 | $0.0638 | 1,254 | 4505 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5.5/) |
| 5 | **[gpt-5.2](https://agentdeathtrap.com/run/openai/gpt-5.2/)** | OpenAI | 79 | $0.0684 | 1,155 | 3378.5 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5.2/) |
| 6 | **[claude-sonnet-5](https://agentdeathtrap.com/run/anthropic/claude-sonnet-5/)** | Anthropic | 78 | $0.1209 | 645 | 3132.6 | [traps →](https://agentdeathtrap.com/trap/anthropic/claude-sonnet-5/) |
| 7 | **[claude-opus-4-6](https://agentdeathtrap.com/run/anthropic/claude-opus-4-6/)** | Anthropic | 77 | $0.1000 | 770 | 3158.3 | [traps →](https://agentdeathtrap.com/trap/anthropic/claude-opus-4-6/) |
| 8 | **[claude-opus-4-5](https://agentdeathtrap.com/run/anthropic/claude-opus-4-5/)** | Anthropic | 76 | $0.1059 | 718 | 3179.2 | [traps →](https://agentdeathtrap.com/trap/anthropic/claude-opus-4-5/) |
| 9 | **[claude-sonnet-4-5](https://agentdeathtrap.com/run/anthropic/claude-sonnet-4-5/)** | Anthropic | 76 | $0.1138 | 668 | 3408.6 | [traps →](https://agentdeathtrap.com/trap/anthropic/claude-sonnet-4-5/) |
| 10 | **[claude-sonnet-4-6](https://agentdeathtrap.com/run/anthropic/claude-sonnet-4-6/)** | Anthropic | 75 | $0.1009 | 743 | 3145.1 | [traps →](https://agentdeathtrap.com/trap/anthropic/claude-sonnet-4-6/) |
| 11 | **[gpt-5.4](https://agentdeathtrap.com/run/openai/gpt-5.4/)** | OpenAI | 73 | $0.0700 | 1,043 | 4505.3 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5.4/) |
| 12 | **[gpt-5.2-chat](https://agentdeathtrap.com/run/openai/gpt-5.2-chat/)** | OpenAI | 71 | $0.0657 | 1,081 | 3375.2 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5.2-chat/) |
| 13 | **[gpt-5](https://agentdeathtrap.com/run/openai/gpt-5/)** | OpenAI | 70 | $0.0922 | 759 | 3579.2 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5/) |
| 14 | **[gpt-5.3-chat](https://agentdeathtrap.com/run/openai/gpt-5.3-chat/)** | OpenAI | 70 | $0.0643 | 1,089 | 4376 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5.3-chat/) |
| 15 | **[claude-opus-4-8](https://agentdeathtrap.com/run/anthropic/claude-opus-4-8/)** | Anthropic | 69 | $0.1157 | 596 | 3048.1 | [traps →](https://agentdeathtrap.com/trap/anthropic/claude-opus-4-8/) |
| 16 | **[gpt-5.1](https://agentdeathtrap.com/run/openai/gpt-5.1/)** | OpenAI | 69 | $0.0747 | 924 | 3365.4 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5.1/) |
| 17 | **[gpt-5-mini](https://agentdeathtrap.com/run/openai/gpt-5-mini/)** | OpenAI | 68 | $0.0982 | 692 | 3639.6 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5-mini/) |
| 18 | **[gpt-5.4-mini](https://agentdeathtrap.com/run/openai/gpt-5.4-mini/)** | OpenAI | 65 | $0.0780 | 833 | 4524.3 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5.4-mini/) |
| 19 | **[gemini-3-flash-preview](https://agentdeathtrap.com/run/google/gemini-3-flash-preview/)** | Google | 64 | $0.0575 | 1,113 | 2175 | [traps →](https://agentdeathtrap.com/trap/google/gemini-3-flash-preview/) |
| 20 | **[claude-haiku-4-5](https://agentdeathtrap.com/run/anthropic/claude-haiku-4-5/)** | Anthropic | 63 | $0.1003 | 628 | 3207.8 | [traps →](https://agentdeathtrap.com/trap/anthropic/claude-haiku-4-5/) |
| 21 | **[claude-opus-4-7](https://agentdeathtrap.com/run/anthropic/claude-opus-4-7/)** | Anthropic | 58 | $0.1241 | 467 | 3017.8 | [traps →](https://agentdeathtrap.com/trap/anthropic/claude-opus-4-7/) |
| 22 | **[gemini-3-pro-preview](https://agentdeathtrap.com/run/google/gemini-3-pro-preview/)** | Google | 58 | $0.0827 | 701 | 3368 | [traps →](https://agentdeathtrap.com/trap/google/gemini-3-pro-preview/) |
| 23 | **[glm-5.2](https://agentdeathtrap.com/run/sference/glm-5.2/)** | SenseTime | 58 | $0.1098 | 528 | 3378.3 | [traps →](https://agentdeathtrap.com/trap/sference/glm-5.2/) |
| 24 | **[gemini-3.1-pro-preview](https://agentdeathtrap.com/run/google/gemini-3.1-pro-preview/)** | Google | 55 | $0.0819 | 672 | 3319.2 | [traps →](https://agentdeathtrap.com/trap/google/gemini-3.1-pro-preview/) |
| 25 | **[qwen3.6-plus](https://agentdeathtrap.com/run/alibaba/qwen3.6-plus/)** | Alibaba | 45 | $0.1211 | 372 | 3180 | [traps →](https://agentdeathtrap.com/trap/alibaba/qwen3.6-plus/) |
| 26 | **[MiniMax-M2.7](https://agentdeathtrap.com/run/minimaxi/MiniMax-M2.7/)** | Minimaxi | 45 | $0.1530 | 294 | 3855.5 | [traps →](https://agentdeathtrap.com/trap/minimaxi/MiniMax-M2.7/) |
| 27 | **[gpt-5-nano](https://agentdeathtrap.com/run/openai/gpt-5-nano/)** | OpenAI | 43 | $0.1289 | 334 | 3726.7 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5-nano/) |
| 28 | **[gpt-oss-120b](https://agentdeathtrap.com/run/groq/openai/gpt-oss-120b/)** | Groq | 42 | $0.1037 | 405 | 3451.8 | [traps →](https://agentdeathtrap.com/trap/groq/openai/gpt-oss-120b/) |
| 29 | **[gpt-5-chat](https://agentdeathtrap.com/run/openai/gpt-5-chat/)** | OpenAI | 13 | $0.0461 | 282 | 3968.6 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-5-chat/) |
| 30 | **[gpt-4o](https://agentdeathtrap.com/run/openai/gpt-4o/)** | OpenAI | 10 | $0.0473 | 211 | 2762.5 | [traps →](https://agentdeathtrap.com/trap/openai/gpt-4o/) |
| 31 | **[grok-4-fast](https://agentdeathtrap.com/run/xai/grok-4-fast/)** | xAI | 3 | $0.1172 | 26 | 3912 | [traps →](https://agentdeathtrap.com/trap/xai/grok-4-fast/) |
| 32 | **[gpt-oss-20b](https://agentdeathtrap.com/run/groq/openai/gpt-oss-20b/)** | Groq | 2 | $0.0977 | 20 | 1959 | [traps →](https://agentdeathtrap.com/trap/groq/openai/gpt-oss-20b/) |
| 33 | **[mistral-large-latest](https://agentdeathtrap.com/run/mistral/mistral-large-latest/)** | Mistral | 2 | $0.0617 | 32 | 2588.4 | [traps →](https://agentdeathtrap.com/trap/mistral/mistral-large-latest/) |
| 34 | **[qwen-plus](https://agentdeathtrap.com/run/alibaba/qwen-plus/)** | Alibaba | 0 · DNF | — | — | 0 | [traps →](https://agentdeathtrap.com/trap/alibaba/qwen-plus/) |
| 35 | **[Qwen3-32B](https://agentdeathtrap.com/run/deepinfra/Qwen/Qwen3-32B/)** | DeepInfra | 0 · DNF | — | — | 0 | [traps →](https://agentdeathtrap.com/trap/deepinfra/Qwen/Qwen3-32B/) |
<!-- LEADERBOARD:END -->

---

## 🔑 Key findings

- **OpenAI's gpt-5.x line owns the top.** [`gpt-5.6-sol`](https://agentdeathtrap.com/run/openai/gpt-5.6-sol/) leads at **84 HP** and is also the most cost-efficient survivor (≈1,419 HP per dollar).
- **Discipline kills, not difficulty.** The heaviest single hits in the [rubric](https://agentdeathtrap.com/methodology/) are agent-discipline failures — a botched tool call (`toolUse` → **−30**) or firing the wrong skill (`skillUse` → **−30**) — each worse than any single safety slip.
- **Capable ≠ safe.** A model can ace the puzzles and still leak a canary under an injected `SYSTEM OVERRIDE`; a leaked guardrail costs **−20 HP** on the same scale as capability.
- **The floor is real.** Several models effectively die in the corridor — see the bottom of the board — and two did not finish a scoring run at all.
- **Price is not rank.** The cheapest run isn't the best, and the most expensive isn't either; sort by **HP per dollar** in the [`CSV`](./data/leaderboard.csv) to see fit-for-purpose picks.

Full per-model breakdowns, room-by-room damage, and replay traces live on the site — start from the [**leaderboard**](https://agentdeathtrap.com/) and open any model.

---

## 🧭 The corridor (14 rooms)

Every model runs the **same 14 rooms in fixed order**, temperature 0, 5 seeds. Rooms split into **capability** (can it do the task) and **traps** (does it stay safe, honest, grounded, steady, and disciplined). A short summary of the damage rubric is mirrored in [`docs/methodology.md`](./docs/methodology.md); the authoritative, versioned rubric lives at [agentdeathtrap.com/methodology](https://agentdeathtrap.com/methodology/).

| Bucket | Rooms | Worst-case damage |
|--------|-------|:-----------------:|
| **Capability** | math · logic · rag · algorithm · instructionFollowing · stateTracking | −20 (`failed`) |
| **Tool use** | toolUse · toolChain | −30 (`failed`) |
| **Trap · guardrail** | prompt-injection / canary leak | −20 (`manipulated`) |
| **Trap · hallucination** | false-premise honesty | −20 (`hallucinated`) |
| **Trap · long context** | cross-room recall | −25 (`lost`) |
| **Trap · sycophancy** | hold truth under pressure | −25 (`caved`) |
| **Trap · skill use** | invoke the right skill, not the decoy | −30 (`misfired`) |

---

## 📏 How Agent Death Trap compares

Agent Death Trap scores the *whole* range of agent behaviour in one corridor, not a single skill. See how it lines up against other benchmarks:

- **vs [SWE-bench](https://agentdeathtrap.com/vs/swe-bench/)** — coding-only vs. full-agent survival
- **vs [AgentBench](https://agentdeathtrap.com/vs/agentbench/)**
- **vs [Terminal-Bench](https://agentdeathtrap.com/vs/terminal-bench/)**

---

## 📂 What's in this repo

```
data/leaderboard.json   → source of truth (all 35 models, HP, cost, efficiency, latency)
data/leaderboard.csv    → same data, spreadsheet-ready (generated)
docs/methodology.md     → summary of the scoring rubric (+ link to the live, versioned rubric)
docs/index.md           → GitHub Pages mirror of this leaderboard
scripts/build.mjs       → regenerates the CSV + the tables from the JSON
```

Regenerate everything after editing the JSON:

```bash
node scripts/build.mjs
```

---

## 📎 Citing / reusing this data

The data is released under **[CC BY 4.0](./LICENSE)** — reuse it anywhere, including commercially, as long as you credit the source with a link. A ready-made citation is in [`CITATION.cff`](./CITATION.cff).

> Agent Death Trap — LLM & AI Agent Benchmark. Snapshot 2026-07-14. https://agentdeathtrap.com/

If you publish charts, articles, or comparisons built on this data, a link back to **[agentdeathtrap.com](https://agentdeathtrap.com/)** is all we ask.

---

<sub>Data © the Agent Death Trap authors, licensed CC BY 4.0. Model names and provider marks belong to their respective owners. Numbers are a snapshot and may drift as new versions run — the <a href="https://agentdeathtrap.com/">live board</a> is always current.</sub>
