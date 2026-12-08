# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/bede328/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/bede328/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

One-shot TypeScript prompt formula: strict types, explicit errors, tests, and a green-gate proof loop — paste it into any AI coding agent.

> You are a senior TypeScript engineer. Build [APP] ([STACK]) delivering [FEATURES] in one pass, production-ready, no TODOs.
>
> Strict types, `strict` on: no `any`, `unknown` casts, `as`, `@ts-ignore`/`@ts-expect-error`, or non-null `!`. Explicit param and return types on every function. Model state with discriminated unions and `readonly`; make illegal states unrepresentable.
>
> Errors: validate all inputs at the boundary. Return `Result<T, E>` or throw typed errors; never swallow one. Every failure path shows a user message and logs one line. No empty `catch`.
>
> Tests: failing test first for each feature and error path, then make it pass. Non-negotiable gates: `tsc --noEmit --strict` and lint exit zero, no warnings.
>
> Verify before 'shipped': run build, lint, tests; fix failures; re-run the main flow end to end. Paste exact commands and passing output as proof; never write 'done' without green output.
>
> Reuse: replace [BRACKET]s with project values; drop what doesn't apply.

The program writes that formula (981 characters) to `/output/entry.txt`,
with no trailing newline.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## Why this formula

Every line earns its place against what a senior staff engineer would
demand before a sprint. The role and the three `[BRACKET]` placeholders
make it reusable across any project in one paste. The typing rules name
every escape hatch instead of waving at "clean code", so there is nothing
to negotiate. Error handling is explicit at the boundary with a
`Result<T, E>` or typed-error contract, and tests come test-first for each
feature and each error path. The build and lint gates are non-negotiable,
not aspirational. Finally, the agent may not call the app shipped until
it shows green output — exact commands and passing output pasted as
proof — which is the verification loop that turns a one-shot prompt from
a wish into a checkable claim.
