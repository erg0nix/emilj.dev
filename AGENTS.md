Use the technical-design skill (https://github.com/erg0nix/skills/blob/main/skills/technical-design/SKILL.md) for design and review.

Homepage (`src/pages/index.astro`) uses the skill's contained page sections pattern:

- Columns, left to right: introduction, projects, notes.
- The introduction ends with the dark GitHub button (`src/components/GitHubButton.astro`).
- The projects column uses the pixel background section pattern: a seasonal scene (`src/components/PixelField.astro`, scenes in `src/components/pixel-seasons.ts`). Preview a season with `?season=spring`.

Content is Markdown:

- Notes: `src/content/notes/<slug>.md` with `title`, `date`, and `summary`.
- Projects: `src/content/projects/<name>.md` with `description`, `detail`, `icon`, `order`, and an optional `github` link.
- Lists show real content only. Remove any test items before committing.
- Keep the writing plain and concrete. Do not mention the employer.
