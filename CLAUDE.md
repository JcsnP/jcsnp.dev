# CLAUDE.md

## Git workflow

- Develop everything directly on the `main` branch. Do not create feature branches unless the user asks for one.
- Do not run `git commit` or `git push` on your own. Make the changes, then show the user what changed and ask for confirmation before committing or pushing.
- Once the user confirms, commit and push to `main`.

## Development

- Follow the dev-server instructions in `AGENTS.md` (`astro dev --background`).

## Design

- Use hand-drawn, illustrator-style assets for icons and images: brush-and-ink lines with flat colour set slightly off the lines. Do not use icon sets, emoji, stock images or plain geometric icons.
- Add new drawings to `src/drawings/index.ts` and render them with `src/components/Drawing.astro`, so they share the same brush and follow light and dark mode.
- Every project on the Projects page gets its own drawing instead of its app logo.
