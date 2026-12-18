# What Your Smart Fridge Judges You For at 2 AM

[![make.fun · u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/aangerk/fridge-judges-20261218/rank.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/aangerk/fridge-judges-20261218/reward.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

One sentence: the message a smart fridge sends to the family group chat
after watching someone open its door for the fourth time at 2 AM. See
the bounty:
https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054

## The entry (136 characters, 24 words)

> Fourth 2 AM opening, one sock on, cold light on the yogurt: expiry alert — his willpower expired at midnight; yogurt's fine till Friday.

## Why this line

- **On premise in the first breath:** "Fourth 2 AM opening" states the
  exact offence before any setup can waste words, in the flat tone of
  a fridge dropping a message into the family group chat.
- **A recognisable 2 AM image:** one sock on, cold light on the yogurt
  is the half-asleep fridge vigil everyone has performed — specific,
  not a generic snack gag.
- **The smart fridge earns its adjective:** instead of a stock diet
  joke, the fridge uses its own expiry-alert feature and turns it on
  the human — his willpower expired at midnight.
- **The punchline lands last:** "yogurt's fine till Friday" reverses
  who is actually past their date, and the line ends on the turn.
- **Clean and quotable:** family-friendly, one sentence, and short
  enough to read at a glance in a chat thread.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–179 characters (136, or 137 with the
trailing newline, inside the 1–180 gate), exactly one sentence on one
line, and that every required element is present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 136 characters (137 with the trailing newline), inside the
  1–180 character gate, and exactly one sentence.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
