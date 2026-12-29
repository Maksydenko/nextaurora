---
paths:
  - 'src/app/**/*.{ts,tsx}'
---

# App Router

- Use kebab-case for URL segments.
- Route segments do not dictate the directory structure of `views`.
- In `page.tsx`, handle locale, metadata and framework setup, then render the screen imported by name from `@/views/<sliceName>` or `@/views/<groupName>/<sliceName>`.
- Type page props with `PageProps` from `@/shared/model`.

## Layout module order

In `layout.tsx`, use this order after imports and omit unused entries:

1. Segment config: `dynamic`, `dynamicParams`, `revalidate`, `fetchCache`, `runtime`, `preferredRegion`, `maxDuration`, then other options.
2. `generateStaticParams`, `generateMetadata`, then other route generators.
3. `metadata`, `viewport` and related exports typed from `next`.
4. Layout props, layout component, then `export default`.
