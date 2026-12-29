---
name: commit-message
description: Use when drafting or reviewing a Git commit message for this project.
---

# Commit messages

Write the message in **English**. Use one subject line and, when needed, a body:

```
type: subject

- Body item.
- Body item.
```

## Type

Use exactly one of the [conventional commit types](https://github.com/commitizen/conventional-commit-types) listed below.

- **`feat`**: a new behavior.
- **`fix`**: a correction of broken behavior.
- **`docs`**: documentation or rule text only.
- **`style`**: formatting only. The type does not mean visual styling. A change to layout or appearance is **`feat`** or **`fix`**.
- **`refactor`**: a restructure that neither adds behavior nor fixes a bug.
- **`perf`**: a change whose purpose is speed.
- **`test`**: adding or correcting tests.
- **`build`**: the build system or external dependencies.
- **`ci`**: continuous integration configuration and scripts.
- **`chore`**: maintenance that none of the types above covers.
- **`revert`**: an undo of a previous commit. The subject says what is restored and why.

## Subject

- Start with an imperative verb, in lowercase. Do not end the subject with a period.
- Say why the change exists. Name the what only as far as the why needs it.
- Keep one concern in the subject. One change set gets one sentence.
- Do not append a second change after a semicolon.

## Body

- Optional. Add it only when the change set has several distinct parts that the subject cannot name.
- Separate it from the subject with one blank line.
- Write the body as a list of `-` items. One item describes one change.
- Start each item with a capitalized imperative verb.
- End each item with a period.
- Do not repeat the subject in an item. Say what changed, and name the reason only when it is not obvious.
- Keep an item short, one line where possible. Split a long item into two.
