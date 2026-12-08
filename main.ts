import { mkdirSync, writeFileSync } from "node:fs";

// One-shot TypeScript prompt formula: the text a developer pastes to an AI
// coding agent to ship a clean, zero-bug TypeScript app in a single pass.
// Written as an array of double-quoted lines (the formula contains backticks
// and single quotes, but no double quotes) joined with "\n", so the output
// is byte-identical on every run and carries no trailing newline.
const LINES: string[] = [
  "You are a senior TypeScript engineer. Build [APP] ([STACK]) delivering [FEATURES] in one pass, production-ready, no TODOs.",
  "",
  "Strict types, `strict` on: no `any`, `unknown` casts, `as`, `@ts-ignore`/`@ts-expect-error`, or non-null `!`. Explicit param and return types on every function. Model state with discriminated unions and `readonly`; make illegal states unrepresentable.",
  "",
  "Errors: validate all inputs at the boundary. Return `Result<T, E>` or throw typed errors; never swallow one. Every failure path shows a user message and logs one line. No empty `catch`.",
  "",
  "Tests: failing test first for each feature and error path, then make it pass. Non-negotiable gates: `tsc --noEmit --strict` and lint exit zero, no warnings.",
  "",
  "Verify before 'shipped': run build, lint, tests; fix failures; re-run the main flow end to end. Paste exact commands and passing output as proof; never write 'done' without green output.",
  "",
  "Reuse: replace [BRACKET]s with project values; drop what doesn't apply.",
];

const formula: string = LINES.join("\n");
const codePoints: number = [...formula].length;

if (codePoints < 1 || codePoints > 1000) {
  throw new Error("formula length " + codePoints + " code points is outside 1-1000");
}
if (formula.trim().length === 0) {
  throw new Error("formula is only whitespace");
}
if (formula.endsWith("\n") || formula.includes("\r")) {
  throw new Error("formula must not end with a newline or contain carriage returns");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
