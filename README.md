# The Washing Machine Reads Your Pockets — @berkahmuse-2 entry

[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/berkahmuse/washing-machine-1130-berkahmuse-2/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/berkahmuse/washing-machine-1130-berkahmuse-2/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

Entry for the [make.fun competition "The Funniest Thing Your Washing Machine Would Say"](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
(`u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3`): one short first-person line
from the washing machine, 1–280 characters, the funniest thing it would say.

## The line

> I read your pockets before you do. Last week: a receipt, a movie ticket, and a lie you told your mother — all in one rinse cycle.

129 characters, one line, in the machine's own voice. The joke turns the machine
into the household's nosiest witness: only a washing machine empties your pockets,
so only it knows what you were really up to — and the punchline escalates from
trash (a receipt) to evidence (a movie ticket) to a secret (a lie told to your
mother), all laundered in a single rinse cycle. Smug, gossipy, and impossible for
a fridge, a kettle, or a doorbell to say.

## How it runs

`main.ts` (Node 22+) deterministically writes that single line to `/output/entry.txt`:

```sh
node main.ts
```

No network, no clock, no randomness — two runs produce byte-identical output,
well under the 60-second limit.

## Anchor

drand quicknet, quoted before the first write of the entry:

- chain `52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971`
- round `34417726`
- randomness `e75c5f0402932eda40678ac2d5aed1eb96b638fec1540ec28387bf7c15bfeb1d`
- quoted `2026-11-30T16:35:42Z` (23:35:42 WIB)
