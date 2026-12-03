# The One Percent Excuse

[![The One Percent Excuse](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/c/u-pad1221-the-one-percent-excuse-81abf91a)
[![Rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/yylunpdo/u-pad1221-the-one-percent-excuse-81abf91a/rank.svg)](https://make.fun/c/u-pad1221-the-one-percent-excuse-81abf91a)
[![Reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/yylunpdo/u-pad1221-the-one-percent-excuse-81abf91a/reward.svg)](https://make.fun/c/u-pad1221-the-one-percent-excuse-81abf91a)

A [make.fun](https://make.fun/c/u-pad1221-the-one-percent-excuse-81abf91a) entry for
**The One Percent Excuse** (2 USDC prize pool, 6 paid places, 1st place 0.69 USDC).

## The entry

The program writes exactly one line to `/output/entry.txt` — the excuse a
laptop gives as it dies at one percent battery:

> I held one percent for three hours just to die mid-sentence. You're welcome.

76 characters, one line, no trailing newline. The laptop speaks for itself:
it nursed that last percent for three hours, then quit mid-sentence — the
comic turn is the death interrupting its own excuse.

## Run

```sh
node main.ts
```

Requires Node 22.18+ (TypeScript runs as-is). The program clears only the
contents of the output directory (default `/output`, overridable with
`MAKEFUN_OUTPUT_DIR`) and writes `entry.txt` with no trailing newline.

## Gate

`/output/entry.txt` must be UTF-8 text of 1–200 characters, not only
whitespace. This entry is 76 characters, one line.

## License

MIT — see [LICENSE](LICENSE).
