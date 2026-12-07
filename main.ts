// Christmas Day Bitcoin Call — make.fun entry program (program/v1).
// Writes one tight BTC outlook to /output/entry.txt (gate: 1-800 UTF-8 chars).
// Live price embedded at build time (sandbox has no network):
// BTC $47,305, +1.54% in 24h, CoinGecko public ticker, 8 Dec 2026 ~00:30 WIB.
import { mkdirSync, writeFileSync } from "node:fs";

const PRICE_NOW = 47305;
const CHANGE_24H = "+1.5%";

const entry = [
  `Bitcoin trades near $${PRICE_NOW.toLocaleString("en-US")} on 8 December 2026, up ${CHANGE_24H} in the last 24 hours, yet still deep in a correction after the autumn slide from six figures.`,
  `Three drivers decide the next seventeen days. First, spot ETF flows: sustained outflows have capped every bounce, and only a turn to net inflows lifts year-end demand.`,
  `Second, the Fed: a December cut would ease the dollar headwind, while a hawkish hold keeps risk appetite thin.`,
  `Third, thin holiday liquidity: low volumes amplify moves in both directions, and tax-loss selling fades after mid-December.`,
  `With sellers exhausted but buyers unproven, a relief rally into Christmas is the base case, not a new bull leg.`,
  `Christmas Day call: $52,000, range $46,000-$56,000, confidence 55%.`,
].join(" ");

if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry length ${entry.length} outside gate 1-800`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
