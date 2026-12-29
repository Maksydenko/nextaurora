# Project rules for Codex

Use rules from `.claude/rules/`. Read a required rule only if its contents are missing from context.

- Always apply `core.md` and `guardrails.md`.
- When planning or implementing changes, the parent agent must follow `coder.md` and delegate to `coder` in a fresh context when its criteria are met.
- Apply all matching rules before reviewing, creating or editing files.

| Repository-relative path | Rules                        |
| ------------------------ | ---------------------------- |
| `**/*.{ts,tsx}`          | `documentation.md`           |
| `src/**/*.{ts,tsx}`      | `architecture.md`, `code.md` |
| `src/app/**/*.{ts,tsx}`  | `nextjs.md`                  |
| `**/*.tsx`               | `tsx.md`                     |
| `**/*.scss`              | `styles.md`                  |
| `.claude/**/*.md`        | `examples.md`                |

Keep the rule index in `AGENTS.md` in sync with `.claude/rules/`, except `coder.md`.
