# Repository Guidelines

Gaming Central is a personal library of game guides, built with Astro Starlight. Content matters most; keep tooling minimal.

## Project Structure

- `astro.config.mjs` — site config. Each game is a **topic** in the `starlight-sidebar-topics` plugin config, with its own sidebar items.
- `src/content/docs/index.mdx` — library home (a `LinkCard` per game). Excluded from all topics.
- `src/content/docs/<game-slug>/` — one folder per game. `index.mdx` is the game's overview.
- `src/data/` — structured game data (e.g. `pokemon-unbound.ts`), shared data (`pokemon-types.ts`).
- `src/components/` — MDX components. Generic ones at the root (`Check.astro`, `Progress.astro`); game- or franchise-specific ones in a subfolder (`pokemon/`).
- `src/styles/custom.css` — the only stylesheet. Use Starlight's `--sl-color-*` variables so both themes work.

## Adding or changing a guide

1. Create `src/content/docs/<game-slug>/index.mdx`.
2. Add a topic to `starlightSidebarTopics([...])` in `astro.config.mjs` with the game's sidebar items.
3. Add a `LinkCard` to `src/content/docs/index.mdx`.

Structure each game around how it is played. There is no fixed page set: Pokémon Unbound uses Overview / Progression / Team / Matchups; other games may need very different pages. Prefer fewer, scannable pages (tables, checklists, short paragraphs) over many thin ones, and keep each fact in one place.

## Components

- `<Check id="unique-id">Text with **markdown**</Check>` — checkbox saved in localStorage under `gc:<game-slug>:<id>`. Ids must stay stable once published (renaming one resets that tick) and be unique within the game.
- `<Progress />` — progress bar and reset button for all `<Check>`s on the page.
- `pokemon/Type.astro` (`<Type t="Ice" />`), `TeamTable`, `Moveset`, `Matchups` — Pokémon helpers driven by data files.
- Starlight built-ins: `Aside`, `Tabs`/`TabItem`, `CardGrid`, `LinkCard`, `Badge`, `Steps` from `@astrojs/starlight/components`.

## Build, Test, and Development

Requires Node.js 20+. From the project root:

- `npm install`
- `npm run dev` → open http://localhost:4321/gaming-central/
- `npm run build` → must finish without errors; then `npm run preview` to check the built site.

There is no test suite. Verify changes by building and viewing the changed pages, including at a phone width (~390px).

## Links and deployment

The site is served from a sub-path (`base: "/gaming-central"` in `astro.config.mjs`). Write internal links as root-relative paths without the base, e.g. `[Matchups](/pokemon-unbound/matchups/)` or `<LinkCard href="/pokemon-unbound/" />`; `src/plugins/rehype-base-links.mjs` adds the base at build time. In components, wrap paths from data files with `withBase()` from `src/utils/with-base.ts`.

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.

## Content accuracy

Only write facts that come from research or the user. If something is unverified (level caps, exact locations), say so or leave it out rather than guessing.

## Commits and Pull Requests

Use short, imperative subjects, such as `Add Splatoon Raiders guide`. In a pull request, explain the change and how you verified it, and include a screenshot for visible changes.
