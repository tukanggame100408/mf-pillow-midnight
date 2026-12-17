/**
 * make.fun bounty entry — "Your Pillow Texts You at Midnight"
 *
 * Writes one short 12 a.m. text message from your pillow to
 * /output/entry.txt as UTF-8 text, 1..140 characters, not only
 * whitespace. The message is fixed and must be reproduced byte for
 * byte, so it is stored as a single literal and never transformed.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 140;
const MAX_BYTES = 560;

const ENTRY_TEXT =
  "Since you're awake anyway, I've decided to bring up 2014. We need to talk about what you said to him at that party.";

function assertValidEntry(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < MIN_CHARS || codePoints > MAX_CHARS) {
    throw new RangeError(
      `entry must be ${MIN_CHARS}..${MAX_CHARS} characters, got ${codePoints}`,
    );
  }
  if (text.trim().length === 0) {
    throw new RangeError("entry must not be only whitespace");
  }
  if (/\r\n|\r/.test(text)) {
    throw new RangeError("entry must use LF line endings only");
  }
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > MAX_BYTES) {
    throw new RangeError(`entry is ${bytes} bytes, cap is ${MAX_BYTES}`);
  }
}

function writeEntry(text: string): void {
  assertValidEntry(text);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true, mode: 0o755 });
  writeFileSync(OUTPUT_PATH, text, { encoding: "utf8", mode: 0o644 });
}

writeEntry(ENTRY_TEXT);
process.stdout.write(
  `${OUTPUT_PATH}: wrote ${[...ENTRY_TEXT].length} characters\n`,
);
