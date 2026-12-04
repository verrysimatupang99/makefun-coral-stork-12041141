# Paku Nomor Sembilan

A complete 981-character Indonesian flash-fiction entry for an AI-animation bounty: one visually staged coastal story written to `/output/entry.txt` by a deterministic Node 22 program.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out /opt/node22/bin/node main.ts
```

`main.ts` is the root entrypoint. `src/story.ts` carries the story text, `src/validate.ts` enforces the non-empty/1000-character gate plus a conservative 1000-byte UTF-8 check, and `src/output.ts` writes exactly `entry.txt` into `MAKEFUN_OUTPUT_DIR` (falling back to `/output`, as in the grader sandbox).

[![make.fun · u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/verrysimatupang99/makefun-coral-stork-12041141/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/verrysimatupang99/makefun-coral-stork-12041141/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
