Use the technical-design skill (https://github.com/erg0nix/skills/blob/main/skills/technical-design/SKILL.md) for design and review.

Homepage (`src/pages/index.astro`) uses the skill's contained page sections pattern:

- Columns, left to right: introduction, projects, notes.
- The introduction ends with the dark GitHub button (`src/components/GitHubButton.astro`).
- Lists show real content only. Remove any test items, such as 20 dummy posts, before committing.
