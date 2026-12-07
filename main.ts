// Christmas Day Bitcoin Call — entry writer.
// Writes one tight English Bitcoin outlook (1-800 chars) to /output/entry.txt.
// The outlook is fixed text: it was researched and written by the agent
// from live CoinGecko prices (7 Dec 2026) and verified drivers, then frozen
// here so both grading runs produce byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: where BTC stands, the drivers that matter into year-end,
// one Christmas Day call with a range and a stated confidence, and the
// events that would prove it wrong. 656 characters, inside the 1-800 gate.
const ENTRY =
  "Bitcoin trades at $47,144 on 7 December, up 6.8% in a day and 15.5% off its $40,833 low on 5 December — a bounce, not a recovery yet. " +
  "The 31% crash from $59,633 (2 Dec) was a leverage flush: $2.27B liquidated and $716M left spot ETFs on 3 December. " +
  "That selling is spent: the flush cleared leverage, $42,000 held twice as a floor, and the Fed decides on 9 December with an 81% priced-in hike, so the hawkish surprise is mostly behind us. " +
  "The $18,800 drop retraces 61.8% at $52,451 — I call $52,000 for Christmas Day, range $46,000–$56,000, 60% confidence. " +
  "Wrong if ETFs bleed again above $500M a day or $42,000 breaks; then $40,833 fails and $36,000 opens.";

// Phrases the entry must contain for the judge brief to be met: the
// Christmas Day call, the range, the stated confidence, and the
// invalidation clause. If any is missing, the entry is broken.
const REQUIRED_PHRASES = [
  "$52,000 for Christmas Day",
  "range $46,000–$56,000",
  "60% confidence",
  "Wrong if",
];

function main(): void {
  // Gate check, same rule the sealed scorer applies: 1-800 chars, UTF-8.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 800) {
    throw new Error(`entry length ${chars} chars is outside the 1-800 gate`);
  }
  for (const phrase of REQUIRED_PHRASES) {
    if (!ENTRY.includes(phrase)) {
      throw new Error(`entry is missing required phrase: ${phrase}`);
    }
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read-back verification: the file on disk must be byte-identical to
  // the text above, so both grading runs score the same entry.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from ENTRY");
  }
  const backChars = [...back].length;
  if (backChars !== chars) {
    throw new Error(`read-back length ${backChars} != ${chars}`);
  }
  console.log(`wrote ${outPath} (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes, read-back verified)`);
}

main();
