# Name a Tiny Holiday for Today

[![make.fun · u-jefflie-name-a-tiny-holiday-for-today-78da6df6](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/Namskuy/tiny-holiday-tier1215/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/Namskuy/tiny-holiday-tier1215/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)


Bounty: https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6 ·
Competition: https://make.fun/c/u-jefflie-name-a-tiny-holiday-for-today-78da6df6

A Make.fun program/v1 entry: invent one tiny holiday for today — a name plus a
one-line way to celebrate it — in at most 140 characters. `main.ts` writes the
line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

## The entry

> Early Inheritance Day: bequeath your favorite mug to a friend at lunch, borrow it back for coffee, and thank them for their generosity.

135 characters, one line, no trailing newline. The holiday is an inheritance
reversed the same day: bequeath your favorite mug at lunch, borrow it back
for coffee, and thank its new owner for their generosity. This tier-check
version replaces Puddle Adoption Day (rank 85/4636) — it keeps the four-beat
arc and callback, fixes the control's documented doability flaw (it needed a
puddle that evaporates by dinner), and adds a real person on the receiving
end. The full funnel, the pairwise final against the control and against
rank-1 winners of similar finished campaigns, and the honest note that there
is no Antigravity verdict (quota 429) are recorded in [FUNNEL.md](FUNNEL.md).

## Run it

```sh
node main.ts                      # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Node 22.18+ runs the TypeScript directly; no dependencies, nothing to install.
The program asserts the gate itself (1–140 characters, single non-blank line)
before writing, and writes byte-identical output on every run.

## Local verification

Run 2026-12-15 on Node 22, twice, into two different output directories via
`MAKEFUN_OUTPUT_DIR`:

- Run 1 exit 0, run 2 exit 0, and `cmp` reports the two `entry.txt` files
  **byte-identical**.
- The entry is **135 characters / 135 bytes**, one line, no trailing newline —
  inside the 1–140 character gate.
- sha256 of `entry.txt`:
  `f708a4699ae5589c84fc36d06ee3bdad7bce8114be7d726c7955635f5d236320`.
