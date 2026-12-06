import { mkdirSync, writeFileSync } from "node:fs";

// The Friday Ship Lie-Off — entry 1.
// One line, at most 140 characters: the most convincing lie a developer
// tells themselves right before shipping on a Friday.
// Revised after re-scoring: dropped "he's ... has" so the three beats
// (rested / brilliant / no memory) arrive faster and the punch lands tighter.
const line: string =
  "Ship it. If it breaks, Monday-me handles it — rested, brilliant, and with absolutely no memory of this deploy.";

// Guard: the entry must be a single line of 1-140 characters.
// Count Unicode code points, not UTF-16 code units, so the count matches
// how a reader counts characters.
const charCount: number = [...line].length;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}
if (charCount < 1 || charCount > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${charCount}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${charCount} characters to /output/entry.txt`);
