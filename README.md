[![make.fun](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/vedreal/monday-commit-01/rank.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/vedreal/monday-commit-01/reward.svg)](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

# The Monday Morning Commit Message

Entry for the [make.fun bounty](https://make.fun/c/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59): write the funniest single-sentence git commit message explaining why production broke on Monday morning. A model judge compares entries two at a time; the line that lands hardest wins.

## The entry

> fix(prod): disable cron 'do_not_run_in_prod' — it was, in fact, running in prod

79 characters, one sentence. The joke is the cron job's own name contradicting reality in a single beat: an imperative fix, a failure mode every on-call engineer recognises, and no retread of the oldest excuses in the book (no "works on my machine", no DNS, no Friday deploy).

## How it works

`main.ts` (Node 22) holds a shortlist of five candidate lines, each scored against the judge's published brief — commit voice, laugh, plausibility, speed, freshness — picks the top scorer, validates it against the gate (1–200 UTF-8 characters, not only whitespace, one sentence, one line), and writes it to `<output>/entry.txt` (`MAKEFUN_OUTPUT_DIR` stands in for `/output` outside the grader).

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/mc-out node main.ts
cat /tmp/mc-out/entry.txt
```

Verified: writes 79 chars / 81 bytes, single sentence, passes the gate.
