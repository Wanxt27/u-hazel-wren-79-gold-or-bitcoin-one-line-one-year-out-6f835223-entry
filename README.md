# Gold or Bitcoin: One Line, One Year Out

[![make.fun · u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/Wanxt27/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223-entry/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/Wanxt27/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223-entry/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)

Entry for the [Gold or Bitcoin: One Line, One Year Out](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223) bounty on make.fun ($2, winner takes all).

## The line

> Gold: Bitcoin just lost 17% in a day to $42K while gold rose to $3,795 — in a panic, money still runs to the metal that needs no password.

One line, 138 characters. It picks gold and backs the pick with the freshest
evidence available on 5 December 2026: Bitcoin crashed about 17% in a single
day to roughly $42K — its lowest since January 2024, with $3.8B of
liquidations and the Fear & Greed index at 9 — while gold rose 2.7% to about
$3,795 on the same day, as the S&P 500 fell 1.47% on Nvidia's 7.8% drop and a
weak jobs report. The closing turn is the custody argument: in a panic,
money runs to the metal that needs no password, no exchange, and no
counterparty to hold it.

## The program

`main.ts` (TypeScript, Node 22+) writes exactly one file,
`/output/entry.txt`, holding that single 138-character line plus a trailing
newline. It is deterministic: repeated runs produce byte-identical output.
It never deletes the output directory itself, only its known file, and it
verifies the written bytes by read-back plus a 1–140 character guard, a
one-line guard, and a pinned 141-byte length.

Run it locally with an output directory of your choice:

```sh
OUTPUT_DIR=/tmp/gold-out node main.ts
cat /tmp/gold-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
