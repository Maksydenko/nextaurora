---
paths:
  - 'CLAUDE.md'
  - '.claude/rules/**/*.md'
  - '.claude/skills/**/SKILL.md'
---

# Rule examples

Use abstract placeholders that survive product changes. Prefer words over symbols alone to describe relationships.

## Names

- Call the sample component, class, or BEM block **`block`**. Use **`__element`** for the inner element. When an example needs several elements, name them **`__a`**, **`__b`**, and so on. When an example must show a wrapper, use a name from **Generic wrapper element names** in the TSX conventions instead of **`__element`**.
- Make the letter case visible in every placeholder whose case matters. Use at least two words. If there is no natural second word, add `name` in the matching case. One word is enough when the rules list the allowed values, as with `role`.
- Call sample slices, routes, components, bindings, and hooks by role: **`sliceName`**, **`route-name`**, **`Name`**, **`itemValue`**, **`useName`**.
- In file structure and export examples, use `NameRole.tsx` for components exporting `NameRole` and `moduleName.role.ts` for non-component modules. Use concrete roles only when specifying the roles themselves.
- In TSX and SCSS style examples, use `Suffix` (`BlockSuffix.tsx` imports `./BlockSuffix.module.scss`). The suffix stays part of the BEM block name (`BlockSuffix` → `s.blockSuffix` or `.blockSuffix`), not a modifier.
- Leave real product names out of examples. Use the placeholders above for any block that exists or could exist in this repo.

## Shape

```scss
.block {
  // .block__element
  &__element {
  }
}
```

```tsx
<div className={clsx(s.block, className)}>
  <div className={s.block__element}>{children}</div>
</div>
```
