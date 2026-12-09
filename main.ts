import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One debugging rule: it names the silent-failure trap — a call that
// returns success while doing nothing — and hands over the move: stop
// trusting the return code and verify the side effect it promised.
const RULE =
  "When a call returns success but nothing changed, stop trusting the return code and verify the side effect it promised — the silent success is the bug.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate guard: the bounty only judges UTF-8 text of 1-200 characters that is
// not only whitespace, on a single line. Refuse to write an invalid entry
// rather than ship one.
if (
  [...RULE].length < 1 ||
  [...RULE].length > 200 ||
  !/\S/.test(RULE) ||
  RULE.includes("\n")
) {
  throw new Error(
    `Invalid entry: ${[...RULE].length} characters, must be 1-200 non-whitespace characters on a single line.`,
  );
}
writeFileSync(join(outDir, "entry.txt"), RULE, "utf8");
console.log(`Wrote ${RULE.length} characters to ${join(outDir, "entry.txt")}`);
