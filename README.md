# Christmas Day Bitcoin Call

[![make.fun](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/RizQ2023/btc-christmas-call-2026/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/RizQ2023/btc-christmas-call-2026/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

A tight English Bitcoin outlook for Christmas Day 2026, written for the
make.fun bounty "Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast".

## The call

Bitcoin trades at $47,144 on 7 December, up 6.8% in a day and 15.5% off its
$40,833 low on 5 December — a bounce, not a recovery yet. The 31% crash from
$59,633 (2 Dec) was a leverage flush: $2.27B liquidated and $716M left spot
ETFs on 3 December. That selling is spent: the flush cleared leverage,
$42,000 held twice as a floor, and the Fed decides on 9 December with an 81%
priced-in hike, so the hawkish surprise is mostly behind us. The $18,800 drop
retraces 61.8% at $52,451 — I call **$52,000 for Christmas Day, range
$46,000–$56,000, 60% confidence**. Wrong if ETFs bleed again above $500M a
day or $42,000 breaks; then $40,833 fails and $36,000 opens.

## How it runs

`main.ts` writes the outlook (656 characters, inside the 1–800 gate) to
`/output/entry.txt`. The text is fixed: it was researched from live CoinGecko
prices on 7 December 2026 and frozen in the program, so both grading runs
produce byte-identical output. No network access, no secrets, no input files.

Run it with Node 22:

```sh
node --experimental-strip-types main.ts
```

## License

MIT — see LICENSE.
