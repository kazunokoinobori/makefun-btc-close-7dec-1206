// Bitcoin Closing Price on 7 December — make.fun entry (program/v1).
//
// What it does: writes exactly one text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output) — one exact Bitcoin price in USD for the Binance
// BTC/USDT daily close on 7 December 2026, plus one sentence of concrete
// reasoning naming the level, catalyst and flow behind that number.
// Nothing else is written: no range, no second guess, no essay.
//
// How the number was chosen (anchored to the live market at build time,
// 2026-12-06 ~13:32 JST): BTC was trading near $44,345 (CoinGecko),
// inside a 24h range of $41,034-$45,275, after a 25% weekly selloff.
// The call, $44,980, sits just under the $45,000 round level: a small
// (+1.4%) grind back up as buyers defend the $41,034 intraday low and
// the selloff stabilizes — a deliberate, to-the-dollar number, not a
// round figure and not a wild move.
//
// Determinism: the program makes no network calls and uses no clock or
// randomness, so every run writes byte-identical output. It writes the
// file mode 0644 explicitly (a plain write would inherit the umask) so
// the grader can read it as another user.
import { chmodSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: Binance BTC/USDT daily close on 7 December 2026, in USD.
const PRICE_USD = 44980;

// One sentence of reasoning naming the level, catalyst and flow behind it.
const REASON =
  "Bitcoin holds above the $41,034 low buyers defended and grinds back " +
  "toward $45,000 as the 25% weekly selloff stabilizes.";

const text = `$${PRICE_USD.toLocaleString("en-US")}. ${REASON}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
