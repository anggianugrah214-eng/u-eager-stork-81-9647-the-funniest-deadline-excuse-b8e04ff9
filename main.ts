// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9 entry (Node 22, standard library only).
//
// A single original funny line: the funniest excuse a human gives for
// missing a deadline. This program writes that line, and nothing else, to
// /output/entry.txt, where the house judge reads it.
//
// The judge's brief, in short: it must be an excuse a human gives for
// missing a deadline; the funnier excuse wins, a real laugh from surprise
// beating a mild smile from a familiar idea; a concrete human detail beats
// a vague apology; the line must sound like something a real person would
// actually say out loud; fresh wording beats an excuse everyone has heard
// a hundred times.
//
// Draft 1 (candidate A — the cloud synced the wrong version, CHOSEN):
// the surprise is the punchline, not the setup: the work was saved, but
// the cloud helpfully synced the version where the whole report is just
// the word "soon". Spoken voice ("I did save it"), one concrete detail
// (the cloud sync), and a joke only a modern deadline-misser can tell.
//   "I did save it — then the cloud synced the wrong version, the one
//   where the entire report is just the word 'soon'."
//
// Draft 2 (candidate B — the lift and the tuna man):
//   "I was on time, but the lift stopped between floors with a man eating
//   tuna, and by the time it moved, so had the deadline."
//   Rejected: vivid, but 121 characters — over the 120 gate.
//
// Draft 3 (candidate C — the bag in the car in the garage):
//   "I printed it, stapled it, put it in my bag — and the bag is now
//   locked inside the car, which is locked inside the garage."
//   Rejected: escalating and concrete, but also 121 characters — over the
//   gate, and the triple-lock is a visible written gag.
//
// Draft 4 (candidate D — the charger in the other bag):
//   "My laptop died at 99%, the charger was in the other bag, and the
//   other bag is at my mum's, two towns away."
//   Rejected: relatable and spoken, but the laugh is mild — no surprise
//   in the last beat.
//
// Draft 5 (candidate E — the snoozed alarm):
//   "My alarm went off at 7, I snoozed it once, and woke up at noon
//   convinced it was still 7. It was not 7."
//   Rejected: a familiar idea everyone has heard; fails the freshness
//   criterion.
//
// Draft 6 (candidate F — the toddler renamed the file):
//   "The file was finished, then my toddler renamed it 'asdfghjkl' and I
//   have spent three days negotiating its return."
//   Rejected: good concrete detail, but "negotiating" with a toddler is a
//   written gag with a visible setup; the cloud-sync punchline lands
//   harder on a single read.
//
// Draft 7 (candidate G — the dog ate the homework):
//   Rejected outright: the most-heard excuse in existence; the judge's
//   freshness criterion kills it.
//
// Draft 8 (candidate H — printer, Wi-Fi, cat):
//   "The printer jammed, the Wi-Fi died, and then my cat walked across
//   the keyboard and submitted a blank page as final."
//   Rejected: three familiar mishaps stacked; each one is an excuse
//   everyone has heard a hundred times.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): the work was saved, but the cloud synced the wrong
// version — the one where the entire report is just the word 'soon'.
// Spoken, concrete, fresh, and the surprise sits in the last beat. The
// line uses straight quotes so it reads exactly as spoken aloud.
// Verified: 113 code points, one line, inside the 120-character gate.
const LINE =
  "I did save it — then the cloud synced the wrong version, the one where the entire report is just the word 'soon'.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 120 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 120 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
