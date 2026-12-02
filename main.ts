// The Most Honest Warning Label for Humans
// make.fun bounty u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
// Writes one warning label for the box of a human being (single line,
// at most 25 words, gate: 1-180 chars) to /output/entry.txt.
// Node 22 stdlib only, no network, no input. Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

// Draft candidates considered:
// A: "WARNING: Requires sleep, food and reassurance daily, but will insist it is low maintenance."
// B: "WARNING: Will rehearse a phone call for an hour, then let it go to voicemail anyway."
// C: "WARNING: Will say 'I'm fine' while clearly not fine, then get upset that nobody noticed."
// Candidate C reads most like a real warning label (WARNING: + a behaviour
// to watch for) and names the most universal truth: people say "I'm fine"
// when they are not. Revision: the first draft ended "then get upset that
// nobody noticed" — true but soft. The final ending, "then resent everyone
// for believing it", is shorter and lands harder: the human lied, was
// believed, and holds the belief against everyone. That contradiction is
// the joke, and it is painfully recognisable.
const ENTRY =
  "WARNING: Will say 'I'm fine' while clearly not fine, then resent everyone for believing it.";

// Gates (per competition.yaml): /output/entry.txt is UTF-8 text of
// 1 to 180 characters, not only whitespace; judge brief: single line of
// plain text, at most 25 words, one plain sentence.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry is ${chars} chars, must be 1-180`);
}
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (words < 1 || words > 25) {
  throw new Error(`entry is ${words} words, must be 1-25`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!ENTRY.startsWith("WARNING:")) {
  throw new Error("entry must read as a warning label");
}
if (!ENTRY.endsWith(".") || (ENTRY.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${words} words)`);
