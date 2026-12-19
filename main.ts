// Cat's Out-of-Office
// make.fun bounty: u-geanvitor1-cat-s-out-of-office-aa7fccc5
//
// An auto-reply from a cat, in three beats. First, the formal
// out-of-office formula, worded exactly like a human colleague's:
// "until further notice" promises a return date that will never
// be announced. Second, the one deliverable actually left behind
// — a hairball, placed not just anywhere but on the exact report
// the reader needs, because a cat's timing is never an accident.
// Third, the reframe that turns the mess into paperwork: it is
// not a hairball, it is a signature. The cat has signed off, in
// every sense, and considers the matter closed.
//
// Deterministic: no input, no network, no randomness, no clock.
// Node 22+, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Out of office until further notice. I have left a hairball on the report you need. Consider it a signature.";

// The gate from the brief: /output/entry.txt holding UTF-8 text
// of 1 to 200 characters on a single line. Fail loudly rather
// than write an invalid entry.
const MAX_CHARS = 200;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line, no line breaks");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must have no leading or trailing whitespace");
}
if (!LINE.endsWith(".")) {
  throw new Error("entry line must end with a period");
}
if (/https?:\/\/|0x[0-9a-fA-F]{8,}/.test(LINE)) {
  throw new Error("entry line must not contain links or wallet addresses");
}
// Guard the shape of the joke, not just its size: the corporate
// auto-reply opening first, the hairball on the needed report in
// the middle, and the signature reframe closing it. Three beats,
// three sentences — the signature must be the last thing read,
// like a sign-off at the bottom of the email.
if (!LINE.startsWith("Out of office until further notice.")) {
  throw new Error("entry line must open with the formal out-of-office formula");
}
if (!LINE.includes(" I have left a hairball on the report you need. ")) {
  throw new Error("entry line must keep the hairball on the needed report in the middle");
}
if (!LINE.endsWith("Consider it a signature.")) {
  throw new Error("entry line must close by reframing the hairball as a signature");
}
// Exactly three sentences: a fourth would explain the joke, and
// a cat never explains. Count the sentence-ending periods (the
// line holds no abbreviations, so every period ends a beat).
const sentenceEnds = LINE.split(".").length - 1;
if (sentenceEnds !== 3) {
  throw new Error(`entry line must hold exactly three sentences, got ${sentenceEnds}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read it back: the file on disk must be exactly the line above,
// byte for byte, with no trailing newline sneaking in.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error("self-check failed: entry.txt does not match the entry line");
}
console.log(`wrote entry.txt (${LINE.length} characters)`);
