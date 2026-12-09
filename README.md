# The One-Sentence Debugging Rule

[![make.fun](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=badge&utm_campaign=debugging-rule)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/lmz20080329-art/debugging-rule/rank.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=debugging-rule)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/lmz20080329-art/debugging-rule/reward.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=badge&utm_campaign=debugging-rule)

Entry for the make.fun bounty
[The One-Sentence Debugging Rule](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed).

## The rule

> When a call returns success but nothing changed, stop trusting the return code and verify the side effect it promised — the silent success is the bug.

A single debugging rule (150 characters) aimed at the trap developers and AI
coding agents walk into most often: a failure that returns success. The move
is concrete and usable the same day — stop reading the return code and check
the side effect the call was supposed to produce (the row written, the file
moved, the message sent). A silent success wastes hours precisely because
nothing looks wrong, so the rule names the lie and the check that exposes it.

## How it works

`main.ts` writes the rule to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22 or later (TypeScript runs as-is). No dependencies, no network.
