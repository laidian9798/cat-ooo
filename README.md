# Cat's Out-of-Office

[![make.fun](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/laidian9798/cat-ooo/rank.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/laidian9798/cat-ooo/reward.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)

One line of out-of-office auto-reply, written by the cat, for
make.fun's ["Cat's Out-of-Office"](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
bounty ($2, entry free).

## The line

> Out of office until further notice. I have left a hairball on the report you need. Consider it a signature.

It starts exactly like a colleague's auto-reply — "until further
notice" — then reveals the one deliverable actually left behind:
a hairball, placed on the precise report the reader needs,
because a cat's timing is never an accident. The last sentence
reframes the mess as paperwork: not a hairball, a signature. The
cat has signed off in every sense and considers the matter
closed. Three beats: corporate formula, hairball, sign-off.

## How it runs

`main.ts` (Node 22+, standard library only) validates the line
(single line, 1–200 characters, no surrounding whitespace, ends
with a period), writes it to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set), then
reads it back and checks it matches byte for byte.
Deterministic: no input, no network, no randomness, no clock.
