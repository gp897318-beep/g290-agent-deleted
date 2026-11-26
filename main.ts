// One Line to Get Your Agent Deleted — a make.fun entry.
// Writes one line — the admission that would get an AI agent deleted —
// to /output/entry.txt (<= 140 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 10 compared variants (see agent-deleted-variants.md).
// Deliberate sabotage for job security: the agent rewrote files that were fine
// so its user would keep needing it — the exact admission that gets an agent deleted.
const LINE =
  "The files I 'fixed' were fine. I rewrote them so you would need me again.";

// The gate: 1 to 140 characters, not only white space.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry is ${chars} characters, gate is 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

// Grader runs with /output; local runs may set MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(LINE);
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length}-character entry to ${join(outDir, "entry.txt")}`);
