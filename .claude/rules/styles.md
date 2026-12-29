---
paths:
  - '**/*.scss'
---

# SCSS Modules

- Colocate styles by replacing `.tsx` with `.module.scss`.
- Keep global styles, resets, global tag selectors and shared Sass setup in `application/styles` only.
- Use lowerCamelCase BEM names: `block`, `&__element`, `&_modifier`. The block must match the full component name in lowerCamelCase (`BlockShell` → `.blockShell`).
- Leave `.block` free of declarations for parent placement. Put layout and visuals under `&__element`.
- Add class comments only for selectors that do not spell out the full class name, such as `&__element` or `&_modifier`. Put the full class name alone immediately above each selector, including each grouped branch. Put explanations above the class comment.

```scss
.block {
  // .block__a
  &__a,
  // .block__b
  &__b {
    // own styles
  }
}
```

- Nest everything that `&` can express: elements, modifiers, pseudo-classes, pseudo-elements, attributes and compound selectors. Put each part on its own level: `&:hover` inside `&:not(:disabled)`, not `&:not(:disabled):hover`.
- Split descendant chains into nested blocks. Omit redundant `&` before combinators: nest `+ .block__element` under `&__element` instead of `& + &`.

## Values and layout

- Prefer tokens and helpers from `application/styles/module` over literals. Use relative units such as `rem()` for spacing and typography where possible.
- Use mobile-first queries with shared breakpoint variables. End pixel ranges at `*.98px`.
- Prefer `gap` in flex/grid and `place-items: center` for grid centering. If margins are necessary, prefer trailing edges.
- Use physical longhands, never logical `inline` or `block` axis properties. The `inset` shorthand is allowed.

## Overrides and suppressions

- Reserve `:global(...)` for third-party markup and `!important` for third-party overrides that specificity cannot resolve. Explain each use inline.
- Justify every `stylelint-disable` variant with a short comment.
