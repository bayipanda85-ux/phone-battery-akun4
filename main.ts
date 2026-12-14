// What Your Phone Battery Really Thinks of You Wins — Akun 4 entry.
// One deadpan line, at most 25 words, from a battery at 3%.
// The twist: the battery is dying for the exact choice its owner
// also made at full charge, so the verdict lands on the owner,
// not on the phone. Written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "At 3%, I'm dying for the same reason I did at 100%: checking if your ex viewed your story.";

const GATE_MAX_CHARS = 200;
const BRIEF_MAX_WORDS = 25;
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function checkLine(text: string): string[] {
  const problems: string[] = [];
  if (!text.trim()) problems.push("line is blank");
  if (text.length > GATE_MAX_CHARS) {
    problems.push(`line is ${text.length} chars, gate allows ${GATE_MAX_CHARS}`);
  }
  const words = countWords(text);
  if (words > BRIEF_MAX_WORDS) {
    problems.push(`line is ${words} words, brief allows ${BRIEF_MAX_WORDS}`);
  }
  if (!text.includes("3%")) problems.push("line never mentions the last 3%");
  // One line means one line: a newline would break the brief's shape.
  if (text.includes("\n")) problems.push("line must not contain a newline");
  return problems;
}

const problems = checkLine(LINE);
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
console.log(
  `phone-battery: wrote ${countWords(LINE)} words, ${LINE.length} chars to ${OUTPUT_PATH}`,
);
