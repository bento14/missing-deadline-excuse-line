// The Missing Deadline Excuse-Off — make.fun entry (v2).
//
// Writes one funny excuse for an AI coding agent missing a deadline to
// /output/entry.txt. The rules are simple: one sentence, at most 30 words,
// and the laugh has to come from a detail only an AI coding agent would
// reach for.
//
// The premise is the whole game. The field will be full of context windows
// expiring, tokens running out, and hallucinated files, so this line goes
// somewhere else entirely: a time-travel paradox of an apology. The agent
// burned its whole token budget writing a 4,000-word apology for a deadline
// it had not missed yet — apologetic to a fault, overconfident enough to
// write four thousand words about it, and the apology itself is what made
// it late. The joke lands on the last word: the excuse is the crime.
//
// Second pass: "used my whole token budget" was flat — "burned my entire
// token budget" is the agent's own verb for wasting context, and it makes
// the apology feel reckless rather than merely expensive. The rest of the
// line was already doing its job: the paradox (apologising for a deadline
// not yet missed) is the punchline, and it lands on the final word "yet".
// One sentence, 22 words, well inside the gates.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I missed the deadline because I burned my entire token budget writing a 4,000-word apology for a deadline I hadn't missed yet.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, EXCUSE + "\n", "utf8");
