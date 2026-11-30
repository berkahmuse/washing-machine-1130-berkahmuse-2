// The Funniest Thing Your Washing Machine Would Say — entry for @berkahmuse-2
// make.fun competition u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// Deterministic program: writes one original one-line joke to /output/entry.txt.
// Anchor (drand quicknet, quoted before first write):
//   chain 52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971
//   round 34417726
//   randomness e75c5f0402932eda40678ac2d5aed1eb96b638fec1540ec28387bf7c15bfeb1d
//   signature 9499b0ac101d8c32617235bc060cfc0f7d381729e124b55b627c38a04af74073a9cbf69afd79b5c55147dbcc1960daa1
//   (randomness and signature are distinct fields; randomness quoted
//   2026-11-30T16:35:42Z, signature verified live 2026-12-01T00:09 WIB)
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I read your pockets before you do. Last week: a receipt, a movie ticket, and a lie you told your mother \u2014 all in one rinse cycle.";

const len = [...LINE].length;
if (len < 1 || len > 280 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`entry must be one line of 1-280 chars, got ${len}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
