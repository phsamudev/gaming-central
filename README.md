# Gaming Central

Personal game guides to keep open before and during play.

**Live site: https://phsamudev.github.io/gaming-central/** — rebuilt automatically on every push to `main`.

Built with [Astro Starlight](https://starlight.astro.build): guides are Markdown/MDX files, with search, light/dark theme, and mobile navigation built in.

## Run it

Requires Node.js 20 or newer.

```sh
npm install
npm run dev        # http://localhost:4321/gaming-central/, reloads as you edit
```

For a production build: `npm run build`, then `npm run preview` to serve `dist/`.

Checklist progress is saved in your browser's localStorage per site address, so ticks on the live site, on localhost, and on each device are kept separately.

## Guides

- **Pokémon Unbound** — `src/content/docs/pokemon-unbound/` (team data in `src/data/pokemon-unbound.ts`)

Start a new guide with the `setup-guide` skill. See `AGENTS.md` for conventions.
