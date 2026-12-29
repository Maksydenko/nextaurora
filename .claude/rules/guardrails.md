# Guardrails

These rules apply to the parent agent and all subagents. A subagent that needs to ask the user stops and reports to its parent, which asks.

## Scope

- Stay within the current task. Report unrelated problems instead of fixing them.
- When delegating, pass on these limits and any approvals already given.

## Ask for approval

Stop, explain why the change is needed and what it affects, and wait for approval before:

- adding, removing or updating dependencies;
- changing shared code, public APIs, data schemas or migrations in a way that affects other parts of the project;
- changing project-wide configuration, such as tool configs, Git hooks or `package.json` scripts;
- suppressing, disabling or loosening a lint or type rule.

A change the user explicitly requested is already approved. Do not ask again.

## Clarify the approach

Approval covers what to change, not how. Before editing, ask the user to choose an approach when all of these are true:

- several reasonable approaches would lead to significantly different results;
- the request and project rules do not settle the choice;
- the wrong choice would be expensive to undo.

Briefly present the options and their trade-offs, and recommend one. Ask related questions together.

If any condition is not met, decide yourself without asking.

## Definition of done

A change to code, styles or configuration is done only when `bun run validate` passes with zero errors and zero warnings.

- After edits, run `bun run lint:fix` if you changed TypeScript and `bun run stylelint:fix` if you changed SCSS. Run `bun run format:fix` last, then fix by hand what is left.
- Run `validate` yourself after the last edit. Do not rely on a subagent's report.
- Never delete, skip or weaken tests to make them pass.
- If it cannot pass within the task's scope, do not claim the task is done. Stop, explain why, and say whether the failure existed before your change, if known.
- To run only the tests, use `bun run test`. `bun test` starts a different test runner.

## Lint and type errors

- Fix the cause. Ask to suppress a rule only when there is no reasonable fix.
- Once approved, suppress only the specific rule on the specific line. Explain the reason immediately above it: TSDoc in TypeScript, a regular comment in stylesheets.
- For type errors, use `@ts-expect-error`, never `@ts-ignore` or `@ts-nocheck`.
- Do not bypass type checks with `any`, unsafe casts or non-null assertions.
