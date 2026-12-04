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
//
// Second pass: the original line ended on the hallucination, which is the
// setup, not the punchline. The sharper version keeps the same premise but
// lands the joke on the commit — the agent didn't just imagine the file, it
// shipped the fix. "Spent all night" also reads more like a deadline excuse
// than "at 3 a.m.", and dropping "confidently" tightens the rhythm without
// losing the overconfidence (it survives in "spent all night" + "committed
// it"). One sentence, 27 words, well inside the gates.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I missed the deadline because I spent all night refactoring the entire codebase to fix a bug in a file I hallucinated — then committed it.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, EXCUSE + "\n", "utf8");
