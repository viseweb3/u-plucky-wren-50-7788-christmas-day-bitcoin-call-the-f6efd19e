// Christmas Day Bitcoin Call — entry generator for make.fun
// Writes a tight, reasoned BTC outlook (1-800 chars) to /output/entry.txt.
// Competition: u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e
// Entry as @oxcaleeev. Node 22, no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUT_PATH: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Snapshot the market picture as of 8 Dec 2026, ~00:30 WIB.
const spotPriceUsd: number = 47305;
const change24hPct: number = 1.54;

// The call: one point forecast, a range, and a stated confidence.
const callPriceUsd: number = 52000;
const rangeLowUsd: number = 46000;
const rangeHighUsd: number = 56000;
const confidencePct: number = 55;

function fmtUsd(value: number): string {
  return "$" + value.toLocaleString("en-US");
}

function buildEntry(): string {
  const lines: string[] = [
    `Bitcoin trades near ${fmtUsd(spotPriceUsd)}, up ${change24hPct}% in 24 hours, after a sharp correction from its autumn highs.`,
    "Three drivers decide where it lands by Christmas. First, spot ETF flows: steady inflows rebuild the bid, while outflows keep sellers in control.",
    "Second, the Federal Reserve's December decision: a dovish signal lifts risk assets, a hawkish hold pressures them.",
    "Third, thin holiday liquidity: light volumes can exaggerate moves in either direction, so the range stays wide.",
    `Why above spot: the balance of the three drivers tilts up — ETF demand is the steadiest bid in the market, and a dovish Fed would reprice risk higher into year-end, while the downside case needs both outflows and a hawkish surprise at once. My call: ${fmtUsd(callPriceUsd)} on Christmas Day, range ${fmtUsd(rangeLowUsd)}-${fmtUsd(rangeHighUsd)}, confidence ${confidencePct}%.`,
  ];
  return lines.join(" ");
}

const entry: string = buildEntry();

if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry must be 1-800 chars, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(join(OUT_PATH), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${OUT_PATH}`);
