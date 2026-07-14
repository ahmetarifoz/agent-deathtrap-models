#!/usr/bin/env node
/**
 * Build script — single source of truth is data/leaderboard.json.
 * Regenerates:
 *   - data/leaderboard.csv
 *   - the leaderboard table inside README.md and docs/index.md
 *     (between the <!-- LEADERBOARD:START --> / <!-- LEADERBOARD:END --> markers)
 *
 * Run:  node scripts/build.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(join(root, "data/leaderboard.json"), "utf8"));
const SITE = data.site.replace(/\/$/, "");

const runUrl = (m) => `${SITE}/run/${m.slug}/`;
const trapUrl = (m) => `${SITE}/trap/${m.slug}/`;

// --- CSV -------------------------------------------------------------------
const csvHeader = "rank,provider,model,final_hp,cost_usd,hp_per_dollar,latency_s,status,run_url,trap_url";
const csvRows = data.models.map((m) =>
  [
    m.rank,
    m.provider,
    m.model,
    m.hp,
    m.cost.toFixed(4),
    m.hpPerDollar ?? "",
    m.latency,
    m.status,
    runUrl(m),
    trapUrl(m),
  ].join(",")
);
writeFileSync(join(root, "data/leaderboard.csv"), [csvHeader, ...csvRows].join("\n") + "\n");

// --- Markdown table --------------------------------------------------------
const medal = (r) => (r === 1 ? "🥇" : r === 2 ? "🥈" : r === 3 ? "🥉" : String(r));
const fmtHp = (m) => (m.status === "dnf" ? "0 · DNF" : String(m.hp));
const fmtCost = (m) => (m.cost ? `$${m.cost.toFixed(4)}` : "—");
const fmtEff = (m) => (m.hpPerDollar == null ? "—" : m.hpPerDollar.toLocaleString("en-US"));

const rows = data.models.map(
  (m) =>
    `| ${medal(m.rank)} | **[${m.model}](${runUrl(m)})** | ${m.provider} | ${fmtHp(m)} | ${fmtCost(m)} | ${fmtEff(m)} | ${m.latency} | [traps →](${trapUrl(m)}) |`
);

const table = [
  `| # | Model | Provider | Final HP | Cost/run | HP&nbsp;per&nbsp;$ | Latency&nbsp;(s) | Death traps |`,
  `|---|-------|----------|:--------:|:--------:|:------:|:-------:|:-----------:|`,
  ...rows,
].join("\n");

const block =
  `<!-- LEADERBOARD:START -->\n` +
  `<!-- AUTO-GENERATED from data/leaderboard.json by scripts/build.mjs — do not edit by hand -->\n` +
  `_Snapshot ${data.snapshot} · bench v${data.benchVersion} · rubric v${data.rubricVersion} · ` +
  `${data.modelsTested} models · ${data.seeds} seeds · ${data.startingHP} HP start. ` +
  `Full interactive board: **[${SITE.replace(/^https?:\/\//, "")}](${SITE}/)**_\n\n` +
  table +
  `\n<!-- LEADERBOARD:END -->`;

const MARK = /<!-- LEADERBOARD:START -->[\s\S]*?<!-- LEADERBOARD:END -->/;
for (const rel of ["README.md", "docs/index.md"]) {
  const p = join(root, rel);
  const src = readFileSync(p, "utf8");
  if (!MARK.test(src)) {
    console.error(`! markers not found in ${rel}`);
    continue;
  }
  writeFileSync(p, src.replace(MARK, block));
  console.log(`✓ patched ${rel}`);
}
console.log(`✓ wrote data/leaderboard.csv (${data.models.length} rows)`);
