---
paths:
  - 'src/**/*.{ts,tsx}'
---

# Source structure

- `application`: global styles, providers, shells, document and layout glue, translations.
- Keep i18n routing and config in a small dedicated module without domain logic.
- `views`: put screens in `ui` and screen-specific logic and data in `model`.

## Slices and segments

- Group `application` and `shared` directly by technical responsibility.
- Group `views`, `widgets`, `features` and `entities` by business slice.
- Within each slice, use only the segments needed: `ui`, `model`, `lib`, `api`, `config`.
- Never import between slices of the same layer.
- Expose each slice through `index.ts`.
- Import another slice only through its public API: `@/<layerName>/<sliceName>` or `@/views/<groupName>/<sliceName>` for grouped pages. Never import its internals.
- Use `@/` paths for every import from another slice or layer, including `application` and `shared`.
- Inside a slice, use relative paths and never import from its own `index.ts`.

## Page slices and groups

- Each page is an independent slice with its own segments and `index.ts`, either directly under `views/` or inside a group of related pages.
- A group contains only page slice directories. Do not add code, segments or an `index.ts` to the group itself.
- Never import between pages, even within a group. Move shared code to the appropriate lower layer: `widgets`, `features`, `entities` or `shared`.
- Group pages by purpose, independently of URL structure. Define routes in `src/app`.

## UI

- Use PascalCase for all component files (`Name.tsx`). Keep Next.js reserved filenames in `src/app`.
- Add a component role only when it clarifies the component's purpose. Most components need none.
- Write component roles only as PascalCase suffixes, never after a period. In `application`, use `documents/NameDocument.tsx`, `providers/NameProvider.tsx` and `shells/NameShell.tsx`.
- When colocating styles or parts, name the folder after the full component name, including any role (`NameRole/`).
- When a folder holds two or more components with the same role, group them in a subfolder named after the role in plural lowerCamelCase (`roles/`) with its own `index.ts`. If `parts/` exists there, put the subfolder inside it. Do not create `parts/` just for this.
- Keep subcomponents in sibling `parts/` and re-export all from `parts/index.ts`.
- Keep each styled part and its styles in its own PascalCase folder. Use sibling parts or lift them to `ui` instead of nesting `parts/`.

## Non-component TypeScript files

- Use lowerCamelCase for non-component folders and all role-suffixed file stems.
- In segments such as `model`, `lib` and `config`, group files by kind with an `index.ts` per folder, even for one file.
- Use `<moduleName>.<role>.ts` or `<moduleName>.<role>.tsx` with a singular role. Folder and role pairs:
  - `enums: enum`, `types: type`, `constants: const`, `configs: config`, `schemas: schema`
  - `mocks: mock`, `data: data`, `utils: util`, `services: service`, `stores: store`
  - `atoms: atom`, `contexts: context`
- Place custom hooks in `<segmentName>/hooks/` as `useName.ts` or `useName.tsx`.
- Unit tests: `*.test.ts`.
