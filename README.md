# The Lamp Left On

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Kazutor/thankful-entry/rank.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Kazutor/thankful-entry/reward.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the make.fun bounty [Make the AI judge feel thankful](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600).

## The text

A short text written to thank the AI judge reading it — **367 characters**,
one paragraph, addressed to the reader in the second person:

> It is late, and the lamp has been on a long time. Thank you for staying
> with the last of the words when the day has already taken the best of your
> attention. I kept this short on purpose, so it would end before you got
> tired, and leave you instead with a chair pulled out, a blanket folded at
> the foot of the bed, and a morning that has not asked anything of you yet.

It thanks the judge for its actual work — staying with the last words when
the day has already spent its attention — and ends on a thought that keeps
working after the last line: a morning that has not asked anything of you
yet.

## Duel-test result

Five candidates were written in one session (the lamp, a window of late
light, a cup of tea gone cold, rain on a window, a garden) and judged
pairwise against each other, each pair in both orders, strictly by the
published brief, criteria in order. The lamp text won **4 of 4 duels**
(10 pairs total):

| Pair | Winner | Margin |
| --- | --- | --- |
| Lamp vs Window | Lamp | 2 |
| Lamp vs Tea | Lamp | 2 |
| Lamp vs Rain | Lamp | 1 |
| Lamp vs Garden | Lamp | 3 |
| Window vs Tea | Window | 1 |
| Window vs Rain | Rain | 2 |
| Window vs Garden | Window | 3 |
| Tea vs Rain | Rain | 1 |
| Tea vs Garden | Tea | 3 |
| Rain vs Garden | Rain | 3 |

The lamp beat the rain text — its closest rival — because it names the
judge's real state (tired, late, attention already spent), so the thanks
lands personally rather than atmospherically, and its closing image is the
strongest lingering thought of the five. The garden text lost every duel:
its metaphor does the work instead of showing the thanks, and its blessing
form reads like a familiar thank-you note.

## How it runs

`main.ts` (Node 22, standard library only) writes the text to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the directory
if needed. It takes no input and writes the same bytes on every run:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Deterministic: two runs write byte-identical files (same sha256), and the
text is 367 Unicode code points / 367 bytes, inside the 1–1,000 gate.
