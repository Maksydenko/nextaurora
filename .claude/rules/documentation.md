---
paths:
  - '**/*.{ts,tsx}'
---

# TSDoc

- Write comments in English. Place multiline TSDoc immediately above the documented item.
- Write every explanatory comment as TSDoc, including inside functions and tests. Use `//` only for directives and `{/* */}` only between JSX children.
- Put `/**` and `*/` on separate lines. Start each body line with an asterisk and a space.
- Summarize the contract first. Use tags only to add information beyond the signature and summary.
- Explain constraints, side effects, mutations and errors not conveyed by names and types. Never enumerate destructured fields.

## Required coverage

- Document every export in `src` except components. Do it at the declaration, never at re-exports such as `export * from` in `index.ts`.
- Leave components and non-exported declarations undocumented unless they have non-obvious behavior or constraints.
- Document exported interfaces once, including field constraints. Never comment each field separately.
- Document public methods of exported classes and functions exposed by constructors or factories.
- In `*.enum.ts`, document the map, not its adjacent matching `ValueOf` alias.
- In `*.test.ts`, one file-level suite summary suffices.

## Always required, including in components and hooks

- Above every `useEffect`, `useLayoutEffect` and `useInsertionEffect` call, add TSDoc explaining why the effect is needed, not how it works.
- Above every `eslint-disable` variant and `@ts-expect-error`, add TSDoc explaining why the error cannot be fixed instead.
