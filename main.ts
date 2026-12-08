// The Office One-Liner Open — entry program.
// Writes one office joke to /output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: squarely about office life, a twist the setup earns,
// in the voice of a real coworker overheard by the coffee machine.
const JOKE =
  "The office coffee machine's been broken for a month, so now we just stand around it and complain — honestly, it's the most productive meeting we have.";

// Entry point: write the joke to <output dir>/entry.txt.
// The grader mounts /output; OUTPUT_DIR lets a local run target a scratch dir.
function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const text = JOKE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside the 1-280 gate`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
}

main();
