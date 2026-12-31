# Boost X daily — 30 December 2026 entry

[![make.fun · boost-x-daily-20261230-2000](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261230-2000/MayorOfNewYork/boost-x-daily-20261230-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261230-2000/MayorOfNewYork/boost-x-daily-20261230-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)

This repository is my entry for the Make.Fun Boost X edition dated
30 December 2026 (`boost-x-daily-20261230-2000`), which opened at
03:00 on 31 December 2026 (Asia/Bangkok) and closes at 03:00 the
following morning. The badges above point at the bounty page, its
leaderboard, and this entry's reward status.

## The idea

Each Boost X edition asks entrants to quote-post four fresh
@makefunai posts on X. For this edition the quotes go out from the
@Crawvo account, and this repo is the receipt: `POSTS.json` holds the
four quote-post URLs once they are published, and `main.ts` is a
tiny, dependency-free TypeScript checker that proves the list is
well-formed before anyone trusts it.

## What the checker enforces

Running `main.ts` will:

- load `POSTS.json` (see "Where it looks" below) and parse it as
  `{ "posts": [...] }`;
- insist on exactly four entries — no more, no fewer;
- require every entry to match
  `https://x.com/Crawvo/status/<digits>` exactly, so links from any
  other account, or with tracking parameters stuck on the end, are
  turned away;
- reject repeated status IDs, since four quotes means four
  different posts;
- print the surviving links as a numbered list and exit `0`.

Anything else — a missing file, broken JSON, the wrong count, a
malformed or duplicated link — stops the run with a plain-language
error on stderr and a non-zero exit code.

## Running it

Only Node's built-in modules are used, so there is nothing to
install. From this directory:

```sh
node --experimental-strip-types main.ts
```

That reads the `POSTS.json` sitting next to `main.ts`. To test
against a scratch copy instead of the real list, point `BOT_DIR` at
a folder containing your sample `POSTS.json`, and optionally
`OUTPUT_DIR` at a folder for the summary file:

```sh
BOT_DIR=./fixtures OUTPUT_DIR=./out node --experimental-strip-types main.ts
```

A passing run prints the four links numbered 1–4; when an output
directory is in play it also drops a `report.json` there containing
the count, the extracted status IDs, and the URLs in order.

## Where it looks for POSTS.json

1. `$BOT_DIR/POSTS.json` when `BOT_DIR` is set;
2. otherwise `/bot/POSTS.json` if that mount exists (the bounty
   harness layout);
3. otherwise the `POSTS.json` beside `main.ts` in this repo.

The report goes to `$OUTPUT_DIR`, or to `/output` when that
directory already exists; with neither, the checker simply prints
its verdict and writes nothing.

## Files

- `main.ts` — the validator described above.
- `POSTS.json` — the four quote-post URLs for this edition.
- `.makefun/owner.json` — entry ownership metadata for Make.Fun.
- `LICENSE` — MIT, see below.

## License

MIT — see [LICENSE](LICENSE).
