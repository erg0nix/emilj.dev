import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    description: z.string(),
    detail: z.string(),
    icon: z.enum(['terminal', 'skills', 'note']),
    order: z.number(),
    github: z.string().url().optional(),
  }),
});

export const collections = { notes, projects };
