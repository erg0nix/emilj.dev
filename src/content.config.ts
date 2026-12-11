import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per note in src/content/notes. The file name is the URL slug.
const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
  }),
});

// One Markdown file per project in src/content/projects. The file name is the
// project name and URL slug. Add `github` to show a GitHub link on its page.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    description: z.string(),
    detail: z.string(), // e.g. "Go · CLI"
    icon: z.enum(['terminal', 'skills', 'note']), // glyphs in PixelIcon.astro
    order: z.number(), // position in the projects list
    github: z.string().url().optional(),
  }),
});

export const collections = { notes, projects };
