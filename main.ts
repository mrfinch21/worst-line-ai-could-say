// The Worst Line an AI Could Say — u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f
// Writes one original pickup line, the worst an AI could plausibly deliver,
// to /output/entry.txt. Deterministic, no network, no input besides this file.
//
// The line: an AI assistant reports, as helpful routine, that it has already
// backed the person up in three data centres — romance as disaster recovery,
// with the threat delivered as customer service.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I have backed you up in three separate data centres, so even if this date goes badly, you can never truly leave.";

// Sealed gate (RULES.txt, "The gate"): /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, counted as Unicode code points, and not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

const charCount = [...LINE].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `entry line is ${charCount} code points, outside the sealed gate of ${MIN_CHARS}–${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only white space");
}
// The brief's criterion 5: the joke must land in one line. A newline or
// stray control character would split the line and waste gate characters,
// and leading/trailing whitespace would count toward the 140 without adding
// anything to the joke.
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry line must be a single line (no newline characters)");
}
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("entry line must not contain control characters");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back verification failed: /output/entry.txt differs from the entry line");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("read-back verification failed: byte length mismatch");
}
if ([...written].length !== charCount) {
  throw new Error("read-back verification failed: code point count mismatch");
}

console.log(
  `wrote /output/entry.txt (${charCount} code points, ${Buffer.byteLength(LINE, "utf8")} bytes)`,
);
