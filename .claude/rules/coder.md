# Coder delegation

This rule applies to the parent agent only. If you are the `coder` subagent, implement the task yourself and do not delegate.

## When to delegate

Plan the change in the parent session first. Delegate the edits to `coder` when the plan is settled and the work spans several files or would produce a lot of intermediate output.

Edit directly when the change is small and local, or when debugging needs quick iterations. If a direct edit grows beyond that, settle the plan and delegate the rest.

Split large work, such as a migration or a redesign of several modules, into stages that can each be reviewed and validated on their own. Delegate one stage at a time, and start the next only after the current one passes review and `bun run validate`. If a stage cannot pass on its own, merge it with the next one.

## How to delegate

`coder` does not see this conversation, so each delegation must include:

- the goal and the plan;
- relevant file paths;
- constraints and what must not change;
- checks to run and what counts as done.

Do not override the model or effort level when calling `coder`.

Run one `coder` at a time. Run several in parallel only when each has its own git worktree, because subagents share one checkout by default. Do not edit files in that checkout while `coder` is running.

## After coder returns

1. Review the diff against the plan. Do not rely on the report alone.
2. Check that each fix `coder` made addresses the cause, not the symptom, and is the simplest one that fits the project. Passing checks do not prove this.
3. Run `bun run validate` before calling the work done.
4. If something is wrong, including a poor fix, use `SendMessage` to resume the same `coder` by its agent ID with a specific fix and the error output. Start a new run only when the plan itself changed.
5. If `coder` reports a conflict with the plan, correct the plan or ask the user. This does not count as a failed attempt.
6. After two failed attempts, stop and tell the user what is blocking.

If `coder` is unavailable for work that should be delegated, tell the user instead of silently implementing the code yourself.

Report what changed, which checks ran, and what did not work.
