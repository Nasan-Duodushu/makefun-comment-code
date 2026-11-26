// The Comment Above the Code — entry program.
// Writes the comment a developer left above fragile production code
// (1-200 chars, a single line) to /output/entry.txt.
// The joke: fixing the bug would break payroll, so the bug has tenure —
// a cost-benefit analysis where the honest answer is to leave it alone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

const WARNING = "// WARNING:";
const TRADEOFF = "fixing this line fixes the bug — and breaks payroll.";
const VERDICT = "The bug stays. It has tenure now.";

function buildComment(): string {
  return `${WARNING} ${TRADEOFF} ${VERDICT}`;
}

function assertValid(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > LIMIT) {
    throw new Error(`comment fails the 1-${LIMIT} character gate (${n})`);
  }
  if (text.includes("\n")) {
    throw new Error("comment must be a single line");
  }
  // It must read as a comment above code, not as prose about code.
  if (!text.startsWith("//")) {
    throw new Error("comment must start with //");
  }
  // The sting is the trade-off: fix the bug, break payroll.
  if (!/breaks payroll/.test(text)) {
    throw new Error("comment must name what fixing it costs");
  }
  // The landing is the bug's tenure: the last two words carry it.
  if (!/tenure now\.$/.test(text)) {
    throw new Error("comment must end on the bug having tenure");
  }
}

const line = buildComment();
assertValid(line);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
console.log(`wrote ${[...line].length} chars to ${join(dir, "entry.txt")}`);
