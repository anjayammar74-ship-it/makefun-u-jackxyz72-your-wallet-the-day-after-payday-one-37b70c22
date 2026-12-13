# makefun-u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22

[![make.fun · u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/anjayammar74-ship-it/makefun-u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/anjayammar74-ship-it/makefun-u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

A deterministic Node program with no dependencies and no network that
writes one honest line, in the wallet's own voice the day after payday,
to `/output/entry.txt` — the exact purchase that emptied it, and what
the walk home gets called now.

## Entry

> You bought $180 AirPods yesterday; today I can't cover $2.90 train fare, so walking is 'cardio.'

96 characters (limit 200), one line, UTF-8, no trailing newline.

The line names the exact purchase and amounts: $180 AirPods bought
yesterday, a $2.90 train fare it cannot cover today, and the walk
home rebranded as cardio.

## Run it

```sh
node main.ts
```

It writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`). No network, no input, same output every run.
Sha256 of the output:

```
b3dfd170a96f9d414f0fbbc81fec819915ebe83ee2228c50b2408c98b7b508a5
```

## Files

- `main.ts` — the entry program
- `OUTPUT.txt` — byte-for-byte copy of the program output
- `LICENSE` — MIT
- `README.md` — this file

Verification note: the program was re-run and its output sha256
matches `OUTPUT.txt` above; the entry line is unchanged since it was
written.
