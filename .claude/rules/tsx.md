---
paths:
  - '**/*.tsx'
---

# React components

- Prefer arrow functions for components.
- Define at most one component per file, exported or not, regardless of role. Move additional UI to parts or separate modules.
- Prefer Server Components. Keep `'use client'` at the smallest practical interactive boundary.

## Props

- Name the component's props `${ComponentName}Props`.
- Destructure all named props in the signature.
- Collect forwarded props with `...rest`.

## Markup

- Always specify `type` on native buttons.
- Use stable keys for lists. Avoid array indexes as keys.
- Use the full component name in lowerCamelCase for the host class (`BlockShell` → `s.blockShell`).
- Accept `className?: string` for parent placement. Merge it only on the host with `clsx(s.block, className)`.
- Reserve the host for parent placement. Apply the component's own layout and visual styles to a suitable existing child. If none exists, add an inner wrapper. Skip the wrapper when the component needs no styles of its own.
- Prefer module classes and composition over inline styles.
- Prefer `condition && <Node />` for an empty fallback. Use a boolean or explicit comparison on the left.

## Generic wrapper element names

Prefer role-specific names. Otherwise use the first available name in this order: `body`, `content`, `box`.

```tsx
<div className={clsx(s.block, className)}>
  <div className={s.block__body}>{children}</div>
</div>
```

## Deferred UI

- Use `next/dynamic` with `import()` for heavy or action-gated UI with a real bundle or SSR benefit. Map named exports to default when needed.
- Use `{ ssr: false }` only for modules that cannot run on the server. Add `loading` or `Suspense` when useful.
