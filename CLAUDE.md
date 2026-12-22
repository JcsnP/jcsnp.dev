# CLAUDE.md

## Git workflow

- Develop everything directly on the `main` branch. Do not create feature branches unless the user asks for one.
- Do not run `git commit` or `git push` on your own. Make the changes, then show the user what changed and ask for confirmation before committing or pushing.
- Once the user confirms, commit and push to `main`.

## Development

- Follow the dev-server instructions in `AGENTS.md` (`astro dev --background`).
