import { writeFileSync as w } from "node:fs";
import { join } from "node:path";

function writeEntry(dir: string, text: string): void {
  w(join(dir, "entry.txt"), text);
}
// One-sentence debugging rule: a silent success is the most expensive trap —
// diff the real state before and after the call instead of re-reading the code.
const LINE =
  "If a call returns success but nothing changed, take two snapshots — one before the call, one after — and diff them: the bug is what the function silently skipped.";
writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", LINE);
