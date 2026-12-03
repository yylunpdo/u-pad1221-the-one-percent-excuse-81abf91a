// The One Percent Excuse — make.fun entry (program/v1, node22).
// Writes exactly one line: the excuse a laptop gives as it dies at
// one percent battery. Gate: /output/entry.txt, UTF-8, 1-200 chars,
// not only whitespace.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "I held one percent for three hours just to die mid-sentence. You're welcome.";

// Gate limits from the kit: 1-200 UTF-8 characters, not only whitespace,
// exactly one line.
const MAX_ENTRY_CHARS = 200;

if (
  ENTRY_TEXT.length < 1 ||
  ENTRY_TEXT.length > MAX_ENTRY_CHARS ||
  ENTRY_TEXT.trim().length === 0 ||
  ENTRY_TEXT.includes("\n") ||
  ENTRY_TEXT.includes("\r")
) {
  throw new Error(
    `entry must be a single line of 1-${MAX_ENTRY_CHARS} non-whitespace characters`,
  );
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
// Clear only the contents of the output directory; never remove /output
// itself, because the grader mounts it.
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
}

writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY_TEXT, "utf8");
