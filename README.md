# Boost X — 4 quote posts (Dec 10, 2026)

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261209-2000/zhinian1210/makefun-boost-x-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261209-2000/zhinian1210/makefun-boost-x-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261209-2000) ($100, 50 places, ends 2026-12-11 04:00 CST).

## The posts

Four quote posts by [@jiuyou1245782](https://x.com/jiuyou1245782), each quoting a different post of [@makefunai](https://x.com/makefunai), each in its own words, carrying make.fun (or @makefunai) and the play code `makefun-buffalo-muffin-aquarium`. The same account liked each make.fun post it answers, and all posts stay public until the results are out.

1. [Quote of the Shelf-Made Tycoon post](https://x.com/jiuyou1245782/status/2130872029901639836) — quoting https://x.com/makefunai/status/2130763312912814529
2. [Quote of the Heyron post](https://x.com/jiuyou1245782/status/2130872288400855117) — quoting https://x.com/makefunai/status/2130624450911736060
3. [Quote of the Solo post](https://x.com/jiuyou1245782/status/2130872550905590064) — quoting https://x.com/makefunai/status/2130578511681470745
4. [Quote of the CountryTaxCalc post](https://x.com/jiuyou1245782/status/2130872811157963249) — quoting https://x.com/makefunai/status/2130401724963696888

The full list is in [`POSTS.json`](POSTS.json).

## The program

[`main.ts`](main.ts) (Node 22, standard library only) hands `POSTS.json` to the grader: it reads the list from the repository root, checks it is a well-formed list of post addresses, and writes it unchanged to the output directory. The posts themselves are the entry; nothing this program writes is scored.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this repository's `POSTS.json`, and the command exits 0.
