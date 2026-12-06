// Bitcoin Closing Price on 7 December — make.fun entry.
//
// Writes one exact Bitcoin price call plus one sentence of reasoning to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). The call is a fixed,
// deliberate number anchored to the market as of 2026-12-06 ~13:32 JST:
// BTC was trading near $44,345 (CoinGecko), with a 24h range of
// $41,034-$45,275 after a 25% weekly selloff. The program makes no
// network calls and uses no clock or randomness, so every run writes
// byte-identical output.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: Binance BTC/USDT daily close on 7 December 2026, in USD.
const PRICE_USD = 44980;

// One sentence of reasoning naming the level, catalyst and flow behind it.
const REASON =
  "Bitcoin holds above the $41,034 low buyers defended and grinds back " +
  "toward $45,000 as the 25% weekly selloff stabilizes.";

const text = `$${PRICE_USD.toLocaleString("en-US")}. ${REASON}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), text, { encoding: "utf8", mode: 0o644 });
