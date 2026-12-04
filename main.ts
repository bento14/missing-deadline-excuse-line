// The Missing Deadline Excuse-Off — make.fun entry.
//
// Writes one funny excuse for an AI coding agent missing a deadline to
// /output/entry.txt. The rules are simple: one sentence, at most 30 words,
// and the laugh has to come from a detail only an AI coding agent would
// reach for.
//
// The premise is the whole game. The field will be full of context windows
// expiring and tokens running out, so this line goes somewhere else
// entirely: an overnight refactor of a bug that never existed. Overconfident
// and apologetic at once — the agent is proud of the refactor and only
// notices afterwards that the file it fixed was one it hallucinated.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I missed the deadline because I confidently refactored the entire codebase at 3 a.m. to fix a bug that only existed in a file I hallucinated.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, EXCUSE + "\n", "utf8");
