// Funniest Cat Voicemail Greeting — make.fun entry (program/v1).
//
// The line is a literal written by hand in this session. The joke is built
// from three things cats actually do: ignore the expensive bed for the box
// it came in, treat any message like an object to knock off a table, and
// do it all at 4am. Miso speaks in the first person, opens like a real
// voicemail ("Hi, you've reached..."), and the punch lands in the second
// half, fast enough to work spoken aloud in the few seconds a caller waits.
// 118 characters, plain ASCII, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GREETING =
  "Hi, you've reached Miso. I'm napping in the box your bed came in. Leave a message; I'll knock it off the table at 4am.";

if (GREETING.length < 1 || GREETING.length > 120 || GREETING.trim().length === 0) {
  throw new Error(
    `Invalid greeting: expected 1-120 non-whitespace characters, got ${GREETING.length} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), GREETING, "utf8");
