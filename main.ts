// One Line: The Funniest Excuse for Calling in Sick
// Revision 2 (final): "unanimously approved my sick leave" pre-empts
// the boss with mock-formal procedure — both selves, one verdict,
// and the punchline lands last. One line, well under 160 chars.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Boss, I can't come in — my fever has me seeing double, and both of me unanimously approved my sick leave.";

if (LINE.includes("\n")) throw new Error("entry must be a single line");
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} outside 1..160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`${LINE} (${LINE.length} chars) -> ${outFile}`);
