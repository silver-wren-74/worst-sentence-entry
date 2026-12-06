// The Worst Sentence in a Code Review — make.fun entry (silver-wren-74)
// Writes one line, the single worst sentence someone could hear in a code review.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dave, your PR deletes the only test covering refunds and adds a TODO from 2019 — I'm approving it, you're explaining it to Finance at 9am Monday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
