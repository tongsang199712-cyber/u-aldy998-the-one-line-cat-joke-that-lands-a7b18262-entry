// Entry for the make.fun bounty "The One-Line Cat Joke That Lands"
// (u-aldy998-the-one-line-cat-joke-that-lands-a7b18262).
//
// The task: write a single joke about cats, one line under 200
// characters, to /output/entry.txt.
//
// Why this line: it is built on the one thing every cat owner has
// actually lived through — a cat swatting something off a table —
// and the turn is the blame reversal at the end. The cat does the
// spilling and then looks at you like you did it. No pun, no setup
// that needs explaining, just a concrete scene and a look every cat
// owner recognises instantly.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My cat knocked my coffee off the table, then looked at me like I was the one who spilled it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Check the gate ourselves before trusting the write: 1 to 200
// characters, a single line, no trailing newline, not only whitespace.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line length ${LINE.length} is outside the 1-200 gate.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters.");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace.");
}

// Read the file back and compare byte-for-byte, so a silent write
// failure can never slip through unnoticed.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `Read-back mismatch: wrote ${JSON.stringify(LINE)} but read ${JSON.stringify(readBack)}.`,
  );
}

console.log(`Wrote ${LINE.length} characters:`);
console.log(LINE);
