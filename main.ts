// The Monday Morning Commit Message — make.fun entry
// Writes a single sentence, in the voice of a git commit message, explaining
// why production broke on Monday morning, to <output>/entry.txt.
//
// The judge compares entries two at a time and weighs, in order:
//   1. reads as a git commit message explaining the Monday-morning break
//   2. earns a real laugh (surprise, sharp reversal, well-aimed exaggeration)
//   3. stays plausible — something an engineer would actually type
//   4. reaches the joke quickly, readable in one glance
//   5. feels new, not a retelling of the oldest excuse in the book
//
// Shortlist, scored against that brief. The winner is the cron job whose own
// name is the joke: an imperative fix, a contradiction in one beat, and a
// failure mode every on-call engineer recognises instantly.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

type Candidate = { text: string; voice: number; laugh: number; plausible: number; quick: number; fresh: number; note: string };

const CANDIDATES: Candidate[] = [
  {
    text: "fix(prod): disable cron 'do_not_run_in_prod' — it was, in fact, running in prod",
    voice: 5, laugh: 5, plausible: 5, quick: 5, fresh: 5,
    note: "WINNER. Imperative commit voice; the job's name contradicts reality in one beat; a misnamed cron is exactly how prod breaks on a Monday; 78 chars, one glance.",
  },
  {
    text: "fix: revert 'quick fix before the weekend' — it was neither quick nor a fix",
    voice: 5, laugh: 4, plausible: 4, quick: 5, fresh: 2,
    note: "Sharp reversal, but the Friday-deploy trope is the oldest excuse in the book; loses on freshness.",
  },
  {
    text: "fix(prod): remove the 47-line bash script named final_final_v2_REAL.sh that has been deploying prod since 2021",
    voice: 4, laugh: 4, plausible: 5, quick: 2, fresh: 4,
    note: "Very plausible and funny, but 113 chars and slow to parse; loses on one-glance readability.",
  },
  {
    text: "fix(prod): this commit is the incident report — the on-call engineer is still asleep",
    voice: 4, laugh: 4, plausible: 4, quick: 5, fresh: 4,
    note: "Meta and funny, but it never says WHY prod broke; loses on criterion 1.",
  },
  {
    text: "fix: prod broke because the database password expired at midnight and the new one is in a Slack thread from 2022",
    voice: 3, laugh: 3, plausible: 5, quick: 2, fresh: 3,
    note: "Plausible, but password/cert expiry is a known trope, 110 chars, and it narrates instead of committing.",
  },
];

function score(c: Candidate): number {
  // Criteria are ordered by importance, so weight them in that order.
  return c.voice * 5 + c.laugh * 4 + c.plausible * 3 + c.quick * 2 + c.fresh * 1;
}

const ranked = [...CANDIDATES].sort((a, b) => score(b) - score(a));
const ENTRY = ranked[0].text;

// Gate (from the kit): /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. The gate counts characters, not bytes:
// the em-dash in the winning line is 3 bytes but 1 character, so the entry
// is 79 characters and 81 bytes. One sentence, no newline, no trailing space.
const MAX_CHARS = 200;

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry fails the gate: ${chars} chars`);
  if (!text.trim()) throw new Error("entry fails the gate: whitespace only");
  if (text.includes("\n")) throw new Error("entry fails the gate: not a single line");
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators > 1) throw new Error("entry fails the gate: more than one sentence");
}

validate(ENTRY);
const chars = [...ENTRY].length;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${join(OUTPUT_DIR, "entry.txt")}`);
console.log(`entry: ${ENTRY}`);
