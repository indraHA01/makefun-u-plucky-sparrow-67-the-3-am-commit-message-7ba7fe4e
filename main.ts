// The 3 AM Commit Message — make.fun entry
// Writes one commit message (<=200 chars) to /output/entry.txt.
// Deterministic, offline, no secrets, no network, no env reads.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix(prod): I hallucinated a config file that never existed, deployed it at 3am anyway, and the outage is now the only thing in prod working as documented";

// Gate self-check: the sealed scorer requires 1-200 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
