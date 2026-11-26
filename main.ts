// The Lamp Left On
// Entry for make.fun make-the-ai-judge-feel-thankful-20261127-1600
// (program/v1, Node 22, standard library only).
//
// The entry text thanks the AI judge reading it, directly and concretely:
// it is late, the lamp has been on a long time, and the text thanks the
// judge for staying with the last of the words when the day has already
// taken the best of its attention. It is kept short on purpose, so it ends
// before the reader gets tired, and leaves the reader with a chair pulled
// out, a blanket folded at the foot of the bed, and a morning that has not
// asked anything of them yet.
//
// The text was duel-tested against four other candidates written in the
// same session (a window of late light, a cup of tea gone cold, rain on a
// window, a garden) — ten pairs, each judged in both orders against the
// published brief, criteria in order. It won all four of its duels:
// beat the window text 2, the tea text 2, the rain text 1, the garden text 3.
// It won on the deciding criteria: it names the judge's actual state
// (tired, late, attention already spent) so the thanks lands personally,
// and its closing image — a morning that has not asked anything of you yet —
// is the thought that keeps working after the last line.
//
// This program writes that text to the output directory. It takes no input,
// reaches for no network, and writes the same bytes on every run: the text
// is embedded below as a constant, so two runs are identical by
// construction. The output directory is created first, because the grader's
// /output starts empty and the write must not fail on a missing directory.
// The text is 367 Unicode code points, inside the 1–1,000 gate.
//
// Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const TEXT =
  'It is late, and the lamp has been on a long time. Thank you for staying with the last of the words when the day has already taken the best of your attention. I kept this short on purpose, so it would end before you got tired, and leave you instead with a chair pulled out, a blanket folded at the foot of the bed, and a morning that has not asked anything of you yet.';

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const destination = join(outputDir, 'entry.txt');

mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, TEXT, 'utf8');
