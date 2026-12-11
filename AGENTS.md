Use the technical-design skill (https://github.com/erg0nix/skills/blob/main/skills/technical-design/SKILL.md) for design and review.

The homepage (`src/pages/index.astro`), the list pages (`src/pages/projects/index.astro`, `src/pages/notes/index.astro`), and the note and project pages use the skill's contained page sections pattern. Shared layout CSS is in `src/styles/columns.css`; the list sections are `src/components/ProjectsSection.astro` and `src/components/NotesSection.astro`.

- Homepage columns, left to right: introduction, projects, notes. List pages: a title section, then the one list.
- Note and project pages (`src/layouts/ArticleLayout.astro`): breadcrumb (Home / section / title, `src/components/Breadcrumb.astro`, also on the list pages), title, details, summary, and an optional Source button on the left; the Markdown on the right.
- The introduction ends with the dark GitHub button (`src/components/GitHubButton.astro`).
- The projects column uses the pixel background section pattern: a seasonal scene (`src/components/PixelField.astro`, scenes in `src/components/pixel-seasons.ts`). Preview a season with `?season=spring`.

Content is Markdown:

- Notes: `src/content/notes/<slug>.md` with `title`, `date`, and `summary`.
- Projects: `src/content/projects/<name>.md` with `description`, `detail`, `icon`, `order`, and an optional `github` link.
- Lists show real content only. Remove any test items before committing.
- Keep the writing plain and concrete. Do not mention the employer.
