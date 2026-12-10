# Boost X — Daily Entry (Dec 10, 2026)

My entry for the make.fun Boost X daily bounty. The idea behind the
bot in this repo is deliberately boring: it copies `POSTS.json` from
the repository root into the output folder, byte for byte, so the
submission bundle always carries the exact post list I published.
No fetching, no rewriting, no cleverness — the posts are the work,
the bot just moves the file.

[![Boost X competition badge](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![Boost X rank badge](https://make.fun/badge/boost-x-daily-20261209-2000/zhinian1210/makefun-boost-x-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![Boost X reward badge](https://make.fun/badge/boost-x-daily-20261209-2000/zhinian1210/makefun-boost-x-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)

## The bounty

- **Bounty:** boost-x-daily-20261209-2000
- **Play code:** makefun-buffalo-muffin-aquarium
- **Deadline:** 2026-12-11 04:00 CST
- **Bounty page:** https://make.fun/bounty/boost-x-daily-20261209-2000

## What I posted

Four quote posts on X, each quoting one of make.fun's own posts:

1. My post: https://x.com/jiuyou1245782/status/2130872029901639836
   Quoting: https://x.com/makefunai/status/2130763312912814529
2. My post: https://x.com/jiuyou1245782/status/2130872288400855117
   Quoting: https://x.com/makefunai/status/2130624450911736060
3. My post: https://x.com/jiuyou1245782/status/2130872550905590064
   Quoting: https://x.com/makefunai/status/2130578511681470745
4. My post: https://x.com/jiuyou1245782/status/2130872811157963249
   Quoting: https://x.com/makefunai/status/2130401724963696888

The full list of posts is recorded in `POSTS.json` at the repository
root — that file is the source of truth for the submission.

## How the bot works

`main.ts` (Node 22 TypeScript, no dependencies) reads `POSTS.json`
from the repository root and copies it unchanged into the output
directory, creating that directory first if it is not there yet.

Two environment variables control where it looks:

- `MAKEFUN_BOT_DIR` — the repository root; defaults to the current
  working directory when unset.
- `MAKEFUN_OUTPUT_DIR` — the output directory; defaults to `out`
  when unset.

Run it with:

```sh
node main.ts
```

A successful run exits with code 0. Running it twice produces
byte-identical output both times, because the file is copied, never
regenerated.

## Files

- `main.ts` — the bot, described above.
- `POSTS.json` — the list of posts submitted for this bounty.
- `LICENSE` — the license for this repository.
