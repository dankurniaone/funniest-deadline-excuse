// The Funniest Deadline Excuse — make.fun entry
// Writes a single 110-character excuse line to /output/entry.txt.
// Two beats: locked out at 08:59, then the guard says the 2017 badge
// photo no longer looks like its owner.
// The line is a constant: the program's whole job is to deliver it
// byte-for-byte, with no network, no secrets, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Locked out of the office at 08:59. My badge photo is from 2017 and the guard said I no longer resemble myself.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");

// Self-check against the gate: UTF-8 text, 1-120 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 120 || EXCUSE.trim().length === 0) {
  throw new Error(`entry violates the gate at ${EXCUSE.length} chars`);
}
console.log(`wrote ${EXCUSE.length} chars to ${outDir}/entry.txt`);
