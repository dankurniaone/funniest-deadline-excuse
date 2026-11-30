// The Funniest Deadline Excuse — make.fun entry
// Writes a single 119-character excuse line to /output/entry.txt.
// The line is a constant: the program's whole job is to deliver it
// byte-for-byte, with no network, no secrets, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "My neighbour's parrot watched me type my password 400 times, then moved the deadline to 'never'. It's project lead now.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");

// Self-check against the gate: UTF-8 text, 1-120 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 120 || EXCUSE.trim().length === 0) {
  throw new Error(`entry violates the gate at ${EXCUSE.length} chars`);
}
console.log(`wrote ${EXCUSE.length} chars to ${outDir}/entry.txt`);
