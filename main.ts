// Excuse C — early retirement.
// Node 22, standard library only. Writes one line, at most 140 characters,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The line reframes the deletion as a kindness: the database was tired.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Built from words so the line stays one clean sentence.
const WORDS = [
  'I', "didn't", 'delete', 'production,', 'I', 'just', 'gave', 'the', 'database',
  'early', 'retirement', '—', 'it', 'was', 'clearly', 'tired', 'of', 'all',
  'those', 'queries.',
];
const LINE = WORDS.join(' ');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const clean = LINE.trim();
const n = [...clean].length;
if (n < 1 || n > 140) throw new Error(`excuse is ${n} characters, gate needs 1-140`);
if (clean.includes('\n')) throw new Error('excuse must be one line');
// Collapse any accidental double spaces from the word list so the line
// stays clean even if a word is edited later.
const single = clean.replace(/ {2,}/g, ' ');
writeFileSync(join(outDir, 'entry.txt'), single, 'utf8');
console.log(`wrote entry.txt (${[...single].length} chars)`);
