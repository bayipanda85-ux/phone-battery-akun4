// What Your Phone Battery Really Thinks of You Wins entry by Akun 4.
// Writes the entry text to /output/entry.txt (ENTRY_OUTPUT overrides for local tests).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "At 3%, I'm dying so you can check if your ex viewed your story \u2014 a choice you also made at 100%.";
const MAX_CHARS = 200;
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function validate(entry: string): string[] {
  const problems: string[] = [];
  if (!entry.trim()) problems.push("entry is blank");
  if (entry.length > MAX_CHARS) problems.push(`entry is ${entry.length} chars, over ${MAX_CHARS}`);
  return problems;
}

const problems = validate(ENTRY);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
