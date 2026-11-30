// Cat Hotel Review: One Line, No Mercy
// Deterministic entry writer: writes one fixed review line to /output/entry.txt.
// Stdlib only, no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY =
  "One star. Concierge Dave lost my booking, stocked the minibar with 3 dog biscuits, and at 6pm evicted me from the warm laptop for turndown. I live here.";

// Gate: UTF-8 text, 1 to 159 characters, not only whitespace, single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 159) {
  throw new Error(`entry length ${chars} is outside 1-159 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The graded path is /output/entry.txt. No trailing newline: the file holds
// exactly the entry text, so its byte length equals its character length.
const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
