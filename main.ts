// A "Describe Your Cat in One Line" entry (Node 22, standard library only): it writes one fixed line
// describing Marmalade, an orange tabby with a 4 a.m. staff meeting and a stolen chair, to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The entry line itself is fixed text: 153 characters, one line, no trailing
// newline. Nothing is random and nothing is read from the environment, so
// every run writes exactly the same bytes.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), 'At 4 a.m. my orange tabby Marmalade holds his staff meeting on my chest, then takes the chair I was about to sit in and snores like he pays the mortgage.');
