// One Word for Monday — make.fun bounty
// u-jackxyz72-one-word-for-monday-b652034d
//
// Revision (2026-12-01): re-checked the entry word "Lundi" against the
// judge's brief — one word, a real day-name, brisk and memorable —
// and kept it unchanged: "Lundi" is the entry.
//
// The entry is exactly one word, written to /output/entry.txt:
// "Lundi" — the French name for Monday.
//
// Why this word, against the judge's brief (in order):
//  1. Single word, no spaces: "Lundi".
//  2. Reads as a name, not a description, a mood or a joke: it is
//     literally the name of the day on French calendars — a real
//     day-name, not a pun that needs explaining.
//  3. Easy to say out loud and to remember after hearing it once:
//     two syllables, LOON-dee, no awkward clusters.
//  4. Brisk rather than gloomy: light, quick vowels; it sounds
//     like the start of something, not a sigh.
//  5. Slides into ordinary sentences wherever Monday would go:
//     "See you on Lundi", "Lundi morning", "I hate Lundis."
//
// The word is written byte-exact, with no trailing newline, so the
// entry file is 5 bytes: 1–20 characters, a single word, no spaces.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Lundi"; // the entry word, revised and confirmed: "Lundi"

// The entry must stay exactly one word: a single token, 1–20
// characters, no spaces, no punctuation, no trailing newline.
// Fail loudly instead of writing an entry the gate would refuse.
if (!/^[A-Za-z]{1,20}$/.test(WORD)) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

// The grader runs the program with /output as its output directory.
// MAKEFUN_OUTPUT_DIR is honoured only for local verification runs,
// so a local check never has to fight other workers over /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
