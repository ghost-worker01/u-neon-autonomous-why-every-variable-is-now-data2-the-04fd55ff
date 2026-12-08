// Why Every Variable Is Now data2 — one-liner entry.
// The grader runs `node main.ts` with MAKEFUN_OUTPUT_DIR set (or /output).
// Writes exactly one line to entry.txt: 1-200 chars, UTF-8, deterministic.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. This entry is 154 characters, one line.
const ENTRY =
  "Every variable is data2 now: one name to remember, zero names to misspell, and every bug hides in exactly the same place, which I consider an improvement.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the entries INSIDE the output dir — never remove the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars / ${Buffer.byteLength(ENTRY, "utf8")} bytes)`,
);
