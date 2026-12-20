// One Line: The Funniest Excuse for Calling in Sick (make.fun, $2, top 10)
//
// Draft candidates I weighed before picking (all one line, <=160 chars):
//  a) "I tested positive for Monday, and my doctor says it is highly
//     contagious to productivity." — cute, but "positive for Monday"
//     reads like a weekday joke more than a sick excuse.
//  b) "My immune system unionized overnight and is currently on strike
//     until further notice." — punchy, but no boss-facing apology frame.
//  c) "I coughed so hard my laptop asked if I wanted to restart in safe
//     mode." — fun tech image, weaker as an excuse you'd actually send.
//  d) "I woke up so sick that even my reflection called in too, and it
//     does not even work here." — clean visual twist, lands in one beat.
// Winner: (d), revised to name a concrete symptom (the fever) and to say
// "called in sick" outright, so it unmistakably reads as a sick excuse
// while the punchline stays the last thing read.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I can't come in — my fever is so high that even my reflection called in sick too, and it doesn't even work here.";

function validate(line: string): void {
  if (line.includes("\n")) throw new Error("must be one line");
  if (line.length < 1 || line.length > 160)
    throw new Error(`length ${line.length} outside 1..160`);
  if (!line.trim()) throw new Error("blank");
  if (!/sick/i.test(line)) throw new Error("must read as a sick excuse");
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`${LINE} (${LINE.length} chars) -> ${outFile}`);
