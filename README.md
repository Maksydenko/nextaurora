# NextAurora

NextAurora is a Next.js 16 starter and component showcase built with React 19, TypeScript, and SCSS modules.

[Live demo](https://nextaurora.vercel.app/)

## Run locally

Install Node.js 24.x and [Bun](https://bun.sh/), then run these commands from the repository root.

```bash
bun install
bun run dev
```

Open [localhost:3000](http://localhost:3000). English is the default language. Visit [/uk](http://localhost:3000/uk) for Ukrainian.

### Google Maps (optional)

To use Google Maps, enable the Maps JavaScript API in [Google Cloud](https://console.cloud.google.com/google/maps-apis), set `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in `.env.local` at the repository root, and restart the dev server.

The key is visible in the browser. Restrict it to the Maps JavaScript API and the websites where you run the app.

## Development commands

| Command             | Purpose                                                     |
| ------------------- | ----------------------------------------------------------- |
| `bun run validate`  | Run formatting, linting, type checks, and tests in sequence |
| `bun run format`    | Check formatting with Oxfmt                                 |
| `bun run lint`      | Run ESLint with caching unless `CI` is set                  |
| `bun run stylelint` | Check SCSS with Stylelint                                   |
| `bun run typecheck` | Check TypeScript types                                      |
| `bun run test`      | Run Jest tests                                              |
| `bun run build`     | Create a production build                                   |
| `bun run start`     | Serve the production build locally                          |

In Zed, install the Oxc extension to use the [project settings](.zed/settings.json). For other editors, check the [Oxfmt setup guide](https://oxc.rs/docs/guide/usage/formatter/editors) for a compatible extension or formatter configuration. You can also run `bun run format:fix` from the terminal.

`bun install` enables the [pre-commit hook](.husky/pre-commit), which runs `bun validate`. To fix formatting, run `bun run format:fix` and stage the changes again.

## Technologies

![TypeScript](https://skillicons.dev/icons?i=ts)
![JavaScript](https://skillicons.dev/icons?i=js)
![HTML](https://skillicons.dev/icons?i=html)
![CSS](https://skillicons.dev/icons?i=css)
![Next.js](https://skillicons.dev/icons?i=nextjs)
![React](https://skillicons.dev/icons?i=react)
![Sass](https://skillicons.dev/icons?i=sass)
![Jest](https://skillicons.dev/icons?i=jest)
![Git](https://skillicons.dev/icons?i=git)
![GitHub](https://skillicons.dev/icons?i=github)
![Bun](https://skillicons.dev/icons?i=bun)
![Vercel](https://skillicons.dev/icons?i=vercel)
