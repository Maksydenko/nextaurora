# Project defaults

- Use Next.js App Router, React, TypeScript and SCSS Modules.
- Use Bun for package management and project scripts.
- Reuse existing code and dependencies before adding packages.
- Follow FSD in `src`: `application` (FSD app), `views` (FSD pages), `widgets`, `features`, `entities`, `shared`, in descending import order. The first two are renamed because Next.js reserves `app` and `pages` for its routers.
- Add only needed layers.
- Keep `src/app` route entries thin. Screen UI belongs in `views`.
