import { mkdirSync, writeFileSync } from "node:fs";

// One-line Python entry: balanced-bracket checker.
// A fold over the string keeps a stack; a closing bracket pops only when
// top-of-stack + char is a matching pair, tested by substring membership
// in '()[]{}'. Evaluates to True for the nested sample '([{}])'.
// Gate self-check: the entry must be 1-500 chars, a single non-blank line.
const entry =
  "__import__('functools').reduce(lambda s,c:s[:-1] if s and s[-1]+c in '()[]{}' else s+[c],'([{}])',[])==[]";

if (entry.length < 1 || entry.length > 500 || !entry.trim() || entry.includes("\n")) {
  throw new Error("entry fails the gate: must be 1-500 chars, one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
