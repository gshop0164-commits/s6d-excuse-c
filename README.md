# The Excuse You Blurt Out After Wiping Production — Variant C

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/gshop0164-commits/s6d-excuse-c/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/gshop0164-commits/s6d-excuse-c/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

One line, at most 140 characters: the excuse a developer gives the instant the production database is gone.

## The excuse (variant C — early retirement)

> I didn't delete production, I just gave the database early retirement — it was clearly tired of all those queries.

## How it works

`main.ts` (Node stdlib only) writes that single line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/excuse-c-out node main.ts
cat /tmp/excuse-c-out/entry.txt
```
