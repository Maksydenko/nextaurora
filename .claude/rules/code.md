---
paths:
  - 'src/**/*.{ts,tsx}'
---

# TypeScript

Apply to new and refactored modules. Leave unrelated legacy code alone.

## Exports and naming

- Prefer short, clear names and precise types over explanatory comments. Required TSDoc still applies.
- Use named imports and exports. Use default ones only when a library, Next.js or SCSS Modules requires them.
- Never abbreviate names of variables, props, object keys or types. Exceptions: the parameter abbreviations below, API-required names and established React and Next.js terms such as `props`, `params` and `ref`.
- Include units in ambiguous numeric names (`delayMs`, `sizeBytes`, `remainingSeconds`).
- Match each component export to its full PascalCase file stem (`Name.tsx` exports `Name`, `NameRole.tsx` exports `NameRole`).
- For non-component modules, derive the primary export from the file stem without the dotted role.
- Use lowerCamelCase for non-component functions (verb plus subject), objects, atoms, schemas and mocks.
- Always prefix boolean variables with `is`, `has`, `can`, `should`, `will`, `did`, `was` or `needs` followed by a PascalCase name.
- Keep destructured fields under their original names unless a rename is unavoidable.
- Use SCREAMING_SNAKE_CASE for every module-level string, number or boolean constant, exported or private. Keep the boolean prefix and the lowerCamelCase file name (`isName.const.ts` exports `IS_NAME`). Next.js segment config exports keep their required names.

## Types and functions

- Use PascalCase for interfaces and type aliases. Never add type markers such as the `I` prefix.
- Declare return types on exported functions.

## Variant maps

- Never use TypeScript `enum`. In `*.enum.ts`, export an `as const` map named after the capitalized file stem. Related maps may share a module.
- Follow each map immediately with `export type Name = ValueOf<typeof Name>` using the project helper. Leave no blank line.

## Access and callbacks

- For objects other than React props, read single-use properties directly and destructure repeated ones.
- Access single-use array elements by index.
- Destructure repeated array elements when clearer and free of unused bindings. Otherwise use indexing or a local.
- Never destructure `ref.current`. Assign it to a named local ending in `Element` for DOM nodes.

## Parameter abbreviations

Only for function parameters (including callbacks and handlers) and catch bindings:
`accumulator: acc`, `argument: arg`, `arguments: args`, `callback: cb`, `context: ctx`, `current: curr`, `element: el`, `elements: els`, `error: err`, `event: e`, `index: i`, `options: opts`, `parameter: param`, `parameters: params`, `previous: prev`, `request: req`, `response: res`.

- Keep unlisted names in full. Preserve destructured property names and API-required names.
- Reserve `e` for events. Resolve collisions with `i` then `j` or qualified names like `parseErr`.
- In other qualified names abbreviate only `prev` and `curr`.

## Conditions

- Prefer `.length > 0` over `!!value.length`.
- Prefer lookup maps for discrete values and action dispatch. For closed key sets, prefer `satisfies Record<Key, Value>` to check exhaustiveness.
- Preserve lazy evaluation: map keys to functions when only the selected branch should run.
- Use ternaries for simple boolean choices. Avoid nested ternaries.
- Use guard clauses for early exits and `if/else` for ranges or complex predicates.
- In functions that return nothing, exit early with a bare `return` on its own line.
- Use `switch` when narrowing a discriminated union.

## Module structure

1. Imports.
2. Private helpers and module constants.
3. Primary interface or type immediately above the primary export.
4. Primary export, then rare secondary exports. Prefer separate modules.

## Dependencies and UI copy

- Never import `next/router`.
- Use `@/i18n/navigation` for locale-aware navigation and `next/navigation` for APIs the wrappers lack.
- Use `next-intl` for UI copy. Reuse matching translation keys and add new keys in every supported locale.
- Prefer static imports for first render and common paths. Use `await import()` through a stable public API only for heavy dependencies that first render does not need and that load after a user action or in a rare code branch.
- Use literal characters in UI copy, not HTML entity names.

## Code quality

- **Magic numbers**: Replace unexplained numeric and string literals in logic with named constants. Keep self-explanatory literals inline.
- **DRY**: Reuse existing logic. Extract duplication when it represents the same responsibility.
- **KISS**: Prefer the simplest readable solution. Avoid unnecessary abstractions and indirection.
- **YAGNI**: Do not introduce APIs, configuration, dependencies or abstractions without a concrete current need.
